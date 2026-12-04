import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'

import { engineHubs as fallbackHubs, type EngineHub, type Signature } from '@/content/engine-hubs'
import { servicesMenu } from '@/content/navigation'
import {
  engines as fallbackEngines,
  type Engine,
  type EngineKey,
  type Service,
} from '@/content/service-catalogue'
import { serviceDetails as fallbackDetails, type ServiceDetail } from '@/content/service-details'
import { toImg } from '@/lib/content'
import { SERVICES_TAG } from '@/lib/revalidate'
import type { Engine as EngineDoc, Service as ServiceDoc } from '@/payload-types'

/**
 * Services and service areas from the CMS (collections "services" and "engines"), mapped to the same shapes as
 * src/content so the templates do not change. Pages are pre-rendered and only rebuilt when an editor saves
 * (tag "cms-services"), so visitors never wait for the database. While a collection has no published documents —
 * or the database cannot be reached — the code content is used.
 */

export type SeoOverride = { title?: string; description?: string }

const published: Where = { _status: { equals: 'published' } }

const payloadOrNull = async () => {
  try {
    return await getPayload({ config })
  } catch (err) {
    console.error('[cms] could not connect, using the code content for services', err)
    return null
  }
}

/** Removes Payload's row ids and nulls so a document matches the plain content types. */
const strip = <T>(value: unknown): T => {
  if (Array.isArray(value)) return value.map((v) => strip(v)) as T
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || k === 'blockName' || v === null || v === undefined) continue
      out[k] = strip(v)
    }
    return out as T
  }
  return value as T
}

const list = <T>(value: T[] | null | undefined) => value ?? []

const withTrending = (engines: Engine[]): Engine[] =>
  engines.map((e) => {
    const trending = (servicesMenu.columns.find((c) => c.engine === e.key)?.trending ??
      []) as readonly string[]
    return {
      ...e,
      services: e.services.map((s) => (trending.includes(s.slug) ? { ...s, trending: true } : s)),
    }
  })

const fallbackCatalogue = withTrending(fallbackEngines)

/**
 * The four service areas with their services in menu order (menus, hubs, sitemap). Numbers and names of the areas
 * are fixed in code; the one-line summary and the service list come from the CMS.
 */
const getCatalogueData = unstable_cache(
  async (): Promise<{ fromCms: boolean; engines: Engine[] }> => {
    const code = { fromCms: false, engines: fallbackCatalogue }
    const payload = await payloadOrNull()
    if (!payload) return code
    try {
      const [areas, services] = await Promise.all([
        payload.find({
          collection: 'engines',
          where: published,
          select: { key: true, summary: true },
          pagination: false,
          depth: 0,
        }),
        payload.find({
          collection: 'services',
          where: published,
          select: { slug: true, name: true, engine: true, sortOrder: true, trending: true },
          sort: 'sortOrder',
          pagination: false,
          depth: 0,
        }),
      ])
      if (!areas.docs.length || !services.docs.length) return code
      const engines = fallbackEngines.map((e) => ({
        key: e.key,
        num: e.num,
        name: e.name,
        summary: areas.docs.find((a) => a.key === e.key)?.summary || e.summary,
        services: services.docs
          .filter((s) => s.engine === e.key)
          .map((s): Service => ({
            name: s.name,
            slug: s.slug,
            ...(s.trending ? { trending: true } : {}),
          })),
      }))
      return { fromCms: true, engines }
    } catch (err) {
      console.error('[cms] could not read services, using the code content', err)
      return code
    }
  },
  ['cms-catalogue'],
  { tags: [SERVICES_TAG] },
)

export const getCatalogue = async () => (await getCatalogueData()).engines

/** True when the CMS holds published services and areas — otherwise every service read uses the code content. */
const usingCms = async () => (await getCatalogueData()).fromCms

const ref = (value: number | ServiceDoc) =>
  typeof value === 'object' ? { engine: value.engine, slug: value.slug } : null

const toSignature = (block: EngineDoc['signature'][number]): Signature => {
  const { blockType, ...rest } = strip<Record<string, unknown> & { blockType: Signature['kind'] }>(
    block,
  )
  return { kind: blockType, ...rest } as Signature
}

const toHub = (d: EngineDoc): EngineHub => ({
  label: d.label,
  title: d.title,
  intro: d.intro,
  heroImage: toImg(d.heroImage),
  secondaryCta: strip(d.secondaryCta),
  stats: strip(list(d.stats)),
  shortAnswer: {
    question: d.shortAnswer.question,
    answer: d.shortAnswer.answer,
    facts: strip(list(d.shortAnswer.facts)),
  },
  compare: {
    title: d.compare.title,
    intro: d.compare.intro,
    options: strip<EngineHub['compare']['options']>(list(d.compare.options)).map(dropFalse),
  },
  services: {
    eyebrow: d.services.eyebrow,
    title: d.services.title,
    groups: list(d.services.groups).map((g) => ({
      name: g.name,
      items: list(g.items).flatMap((i) => {
        const r = ref(i.service)
        if (!r) return []
        return [
          dropFalse({
            slug: r.slug,
            does: i.does,
            firstVersion: i.firstVersion,
            youGet: i.youGet,
            mostAsked: Boolean(i.mostAsked),
          }),
        ]
      }),
    })),
  },
  results: strip(list(d.results)),
  standards: strip(d.standards),
  path: strip(list(d.ninetyDays)),
  faq: { title: d.faq.title, items: strip(list(d.faq.items)) },
  cta: strip(d.cta),
  signature: toSignature(d.signature[0]),
  heroLayout: d.heroLayout,
})

/** Optional "mostAsked" / "checkpoint" flags are left out when off, like the code content. */
function dropFalse<T extends object>(o: T): T {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== false)) as T
}

export const getEngineHub = unstable_cache(
  async (key: EngineKey): Promise<{ hub: EngineHub; seo: SeoOverride } | undefined> => {
    if (!(await usingCms()))
      return fallbackHubs[key] ? { hub: fallbackHubs[key], seo: {} } : undefined
    const payload = await payloadOrNull()
    if (!payload) return { hub: fallbackHubs[key], seo: {} }
    const res = await payload.find({
      collection: 'engines',
      where: { and: [published, { key: { equals: key } }] },
      limit: 1,
      depth: 1,
      populate: { services: { slug: true, engine: true } },
    })
    const d = res.docs[0]
    if (!d) return undefined
    const hub = toHub(d)
    if (hub.signature.kind === 'workflow') hub.signature.steps = hub.signature.steps.map(dropFalse)
    return {
      hub,
      seo: { title: d.seoTitle || undefined, description: d.metaDescription || undefined },
    }
  },
  ['cms-engine-hub'],
  { tags: [SERVICES_TAG] },
)

const toDetail = (d: ServiceDoc): ServiceDetail => {
  const proof = d.process.proof
  return {
    category: d.category,
    title: d.title,
    intro: d.intro,
    heroImage: toImg(d.heroImage),
    secondaryCta: strip(d.secondaryCta),
    stats: strip(list(d.stats)),
    quickAnswer: {
      question: d.quickAnswer.question,
      answer: d.quickAnswer.answer,
      facts: strip(list(d.quickAnswer.facts)),
    },
    deliverables: {
      title: d.deliverables.title,
      intro: d.deliverables.intro,
      items: strip(list(d.deliverables.items)),
    },
    useCases: strip(d.useCases),
    process: {
      title: d.process.title,
      intro: d.process.intro,
      steps: strip(list(d.process.steps)),
      ...(proof?.title
        ? {
            proof: {
              eyebrow: proof.eyebrow ?? '',
              title: proof.title,
              callouts: strip(list(proof.callouts)),
              header: { name: proof.header?.name ?? '', status: proof.header?.status ?? '' },
              messages: strip(list(proof.messages)),
              events: list(proof.events),
            },
          }
        : {}),
    },
    results: strip(d.results),
    reviewsTitle: d.reviewsTitle,
    stack: { title: d.stack.title, intro: d.stack.intro, items: list(d.stack.items) },
    cost: { drivers: strip(list(d.cost.drivers)), note: d.cost.note },
    fit: { good: list(d.fit.good), notFit: list(d.fit.notFit) },
    faq: { title: d.faq.title, items: strip(list(d.faq.items)) },
    related: {
      title: d.related.title,
      intro: d.related.intro,
      combo: {
        title: d.related.combo.title,
        text: d.related.combo.text,
        pills: strip(list(d.related.combo.pills)),
      },
      services: list(d.related.services).flatMap((r) => {
        const target = ref(r.service)
        return target ? [{ engine: target.engine, slug: target.slug, text: r.text }] : []
      }),
      guides: strip(list(d.related.guides)),
    },
  }
}

export const getServiceDetail = unstable_cache(
  async (
    engine: EngineKey,
    slug: string,
  ): Promise<{ detail: ServiceDetail; seo: SeoOverride } | undefined> => {
    const fallback = fallbackDetails[`${engine}/${slug}`]
    if (!(await usingCms())) return fallback ? { detail: fallback, seo: {} } : undefined
    const payload = await payloadOrNull()
    if (!payload) return fallback ? { detail: fallback, seo: {} } : undefined
    const res = await payload.find({
      collection: 'services',
      where: { and: [published, { slug: { equals: slug } }, { engine: { equals: engine } }] },
      limit: 1,
      depth: 1,
      populate: { services: { slug: true, engine: true } },
    })
    const d = res.docs[0]
    if (!d) return undefined
    return {
      detail: toDetail(d),
      seo: { title: d.seoTitle || undefined, description: d.metaDescription || undefined },
    }
  },
  ['cms-service-detail'],
  { tags: [SERVICES_TAG] },
)
