/**
 * Seeds the "Services" (36) and "Service areas" (4) collections from src/content (service-catalogue.ts,
 * service-details.ts, engine-hubs.ts, seo-keywords.ts). Safe to re-run: existing documents are left alone unless
 * SEED_FORCE=1 (npm run seed:force). Every seeded document is published and flagged "Contains dummy data".
 *
 * Two passes: services are created first, then "related services" and the area service tables are linked by id.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

import { engineHubs } from '../content/engine-hubs'
import { servicesMenu } from '../content/navigation'
import { engineHref, engines, serviceHref } from '../content/service-catalogue'
import { serviceDetails, type Img } from '../content/service-details'
import { pageKeywords } from '../content/seo-keywords'

const force = process.env.SEED_FORCE === '1' || process.argv.includes('--force')
const payload = await getPayload({ config })
const context = { disableRevalidate: true }
const image = (i: Img) => ({ src: i.src, alt: i.alt, width: i.width, height: i.height })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Data = any

async function upsert(collection: 'services' | 'engines', where: Data, label: string, data: Data) {
  const existing = await payload.find({ collection, where, limit: 1, depth: 0, draft: true })
  const doc = existing.docs[0]
  const full = { ...data, isDummy: true, _status: 'published' }
  if (!doc) {
    const created = await payload.create({ collection, data: full, context })
    payload.logger.info(`Seeded ${collection}: ${label}`)
    return { id: created.id, fresh: true }
  }
  if (force) {
    await payload.update({ collection, id: doc.id, data: full, context })
    payload.logger.info(`Overwrote ${collection}: ${label}`)
    return { id: doc.id, fresh: true }
  }
  payload.logger.info(
    `Skipped ${collection}: ${label} (already exists, use seed:force to overwrite)`,
  )
  return { id: doc.id, fresh: false }
}

// Pass 1 — services without links.
const ids = new Map<string, number>()
const written = new Set<string>()
for (const e of engines) {
  const trending = servicesMenu.columns.find((c) => c.engine === e.key)?.trending as
    readonly string[] | undefined
  for (const [i, s] of e.services.entries()) {
    const d = serviceDetails[`${e.key}/${s.slug}`]
    const kw = pageKeywords[serviceHref(e.key, s.slug)]
    const { related, heroImage, process, ...rest } = d
    const res = await upsert('services', { slug: { equals: s.slug } }, `${e.key}/${s.slug}`, {
      ...rest,
      slug: s.slug,
      engine: e.key,
      name: s.name,
      sortOrder: (i + 1) * 10,
      trending: Boolean(trending?.includes(s.slug)),
      heroImage: image(heroImage),
      process: { ...process, proof: process.proof ?? {} },
      related: { ...related, services: [] },
      seoTitle: kw?.title ?? null,
      metaDescription: kw?.description ?? null,
    })
    ids.set(s.slug, res.id as number)
    if (res.fresh) written.add(s.slug)
  }
}

// Pass 2 — related services.
for (const e of engines) {
  for (const s of e.services) {
    if (!written.has(s.slug)) continue
    const d = serviceDetails[`${e.key}/${s.slug}`]
    await payload.update({
      collection: 'services',
      id: ids.get(s.slug)!,
      context,
      data: {
        related: {
          ...d.related,
          services: d.related.services.flatMap((r) =>
            ids.has(r.slug) ? [{ service: ids.get(r.slug)!, text: r.text }] : [],
          ),
        },
      } as Data,
    })
  }
}

// Service areas, with their service tables linked to the services above.
for (const e of engines) {
  const hub = engineHubs[e.key]
  const kw = pageKeywords[engineHref(e.key)]
  const { signature, path, heroImage, services, ...rest } = hub
  const { kind, ...signatureFields } = signature
  await upsert('engines', { key: { equals: e.key } }, e.key, {
    ...rest,
    key: e.key,
    summary: e.summary,
    heroImage: image(heroImage),
    ninetyDays: path,
    signature: [{ blockType: kind, ...signatureFields }],
    services: {
      eyebrow: services.eyebrow,
      title: services.title,
      groups: services.groups.map((g) => ({
        name: g.name,
        items: g.items.flatMap(({ slug, ...item }) =>
          ids.has(slug) ? [{ service: ids.get(slug)!, ...item }] : [],
        ),
      })),
    },
    seoTitle: kw?.title ?? null,
    metaDescription: kw?.description ?? null,
  })
}

process.exit(0)
