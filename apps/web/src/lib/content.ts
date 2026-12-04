import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import { caseDetails, type CaseDetail } from '@/content/case-studies'
import {
  articles as fallbackArticles,
  type Article,
  type Block,
  type TopicKey,
} from '@/content/insights'
import type { Img } from '@/content/service-details'
import type { SolutionSlug } from '@/content/solutions'
import { cases as fallbackCases, type CaseIndustry, type CaseStudy } from '@/content/work'
import type { EngineKey } from '@/content/service-catalogue'
import type { Article as ArticleDoc, Case as CaseDoc, Media } from '@/payload-types'
import { ARTICLES_TAG, CASES_TAG } from '@/lib/revalidate'

/**
 * Articles and case studies from the CMS (Payload collections "articles" and "cases"), mapped to the same shapes as
 * src/content so the templates do not change. While a collection has no published documents — or the database
 * cannot be reached — the code content is used, so the site never goes blank.
 */

export type CaseEntry = { item: CaseStudy; detail: CaseDetail }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2026-11-18" → { iso: '2026-11-18', label: '18 Nov 2026' }. Dates are stored at noon UTC, so no timezone shifts a day. */
export const toDay = (value: string) => {
  const iso = value.slice(0, 10)
  const [y, m, d] = iso.split('-').map(Number)
  return { iso, label: `${d} ${MONTHS[m - 1]} ${y}` }
}

/** "2026-11-18" → stored date value (noon UTC). */
export const fromDay = (iso: string) => `${iso}T12:00:00.000Z`

export type ImageValue = {
  upload?: number | Media | null
  src: string
  alt: string
  width: number
  height: number
}

export const toImg = (v: ImageValue): Img => {
  const m = v.upload
  if (m && typeof m === 'object' && m.url && m.width && m.height)
    return { src: m.url, alt: m.alt || v.alt, width: m.width, height: m.height }
  return { src: v.src, alt: v.alt, width: v.width, height: v.height }
}

const lines = (v: string[] | null | undefined) => v ?? []

const find = async <S extends 'articles' | 'cases'>(collection: S, sort: string) => {
  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection,
      where: { _status: { equals: 'published' } },
      sort,
      depth: 1,
      limit: 500,
      pagination: false,
    })
    return res.docs
  } catch (err) {
    console.error(`[cms] could not read "${collection}", using the code content`, err)
    return []
  }
}

type BodyBlock = NonNullable<ArticleDoc['body']>[number]

const toBlock = (b: BodyBlock): Block => {
  switch (b.blockType) {
    case 'heading':
      return { type: 'h2', id: b.anchor, text: b.text }
    case 'paragraph':
      return { type: 'p', text: b.text }
    case 'table':
      return {
        type: 'table',
        head: lines(b.head),
        rows: (b.rows ?? []).map((r) => lines(r.cells)),
        ...(b.note ? { note: b.note } : {}),
      }
    case 'quote':
      return { type: 'quote', text: b.text, source: b.source }
    case 'figure':
      return { type: 'figure', image: toImg(b.image), caption: b.caption }
    case 'note':
      return { type: 'note', label: b.label, items: lines(b.items) }
    case 'steps':
      return { type: 'steps', items: lines(b.items) }
  }
}

const toArticle = (d: ArticleDoc): Article => ({
  slug: d.slug,
  topic: d.topic as TopicKey,
  kind: d.kind,
  title: d.title,
  ...(d.shortTitle ? { shortTitle: d.shortTitle } : {}),
  ...(d.seoTitle ? { seoTitle: d.seoTitle } : {}),
  excerpt: d.excerpt,
  author: {
    name: d.author.name,
    role: d.author.role,
    initials: d.author.initials,
    bio: d.author.bio,
  },
  published: toDay(d.publishedAt),
  ...(d.updatedOn ? { updated: toDay(d.updatedOn) } : {}),
  readMinutes: d.readMinutes,
  image: toImg(d.image),
  caption: d.caption,
  tags: lines(d.tags),
  shortAnswer: d.shortAnswer,
  body: (d.body ?? []).map(toBlock),
  faq: (d.faq ?? []).map(({ q, a }) => ({ q, a })),
  sources: lines(d.sources),
  solution: d.solution as SolutionSlug,
})

/** Featured article first (it leads the /insights hero), then newest first — the same order as the code content. */
const orderArticles = (list: Article[], featured: string | undefined) =>
  [...list].sort((a, b) =>
    a.slug === featured
      ? -1
      : b.slug === featured
        ? 1
        : b.published.iso.localeCompare(a.published.iso),
  )

export const getArticles = unstable_cache(
  async (): Promise<Article[]> => {
    const docs = await find('articles', '-publishedAt')
    if (!docs.length) return fallbackArticles
    return orderArticles(docs.map(toArticle), docs.find((d) => d.featured)?.slug)
  },
  ['cms-articles'],
  { tags: [ARTICLES_TAG] },
)

export const getArticle = async (slug: string) => (await getArticles()).find((a) => a.slug === slug)

const pairs = <T extends { label: string; value: string }>(list: T[] | null | undefined) =>
  (list ?? []).map(({ label, value }) => ({ label, value }))

const toCase = (d: CaseDoc): CaseEntry => ({
  item: {
    slug: d.slug,
    client: d.client || null,
    engine: d.engine as EngineKey,
    industry: d.industry as CaseIndustry,
    country: d.country,
    title: d.title,
    seoTitle: d.seoTitle,
    metrics: d.metrics
      .slice(0, 2)
      .map(({ value, label }) => ({ value, label })) as CaseStudy['metrics'],
    image: toImg(d.image),
    ...(d.featured ? { featured: true } : {}),
  },
  detail: {
    slug: d.slug,
    industryLabel: d.industryLabel,
    engineTag: d.engineTag,
    engagementTag: d.engagementTag,
    title: d.headline,
    intro: d.intro,
    caption: d.caption,
    facts: pairs(d.facts),
    shortAnswer: {
      question: d.shortAnswer.question,
      answer: d.shortAnswer.answer,
      facts: pairs(d.shortAnswer.facts),
    },
    results: {
      metrics: (d.results.metrics ?? []).map(({ value, label, before, window, source }) => ({
        value,
        label,
        before,
        window,
        source,
      })),
      didNotMove: d.results.didNotMove,
    },
    problem: {
      title: d.problem.title,
      intro: d.problem.intro,
      points: (d.problem.points ?? []).map(({ value, title, text }) => ({ value, title, text })),
    },
    built: {
      title: d.built.title,
      columns: (d.built.columns ?? []).map((c) => ({ label: c.label, items: lines(c.items) })),
      rule: d.built.rule,
    },
    timeline: {
      title: d.timeline.title,
      steps: (d.timeline.steps ?? []).map(({ when, title, text }) => ({ when, title, text })),
      changes: (d.timeline.changes ?? []).map(({ title, text }) => ({ title, text })),
    },
    quote: {
      text: d.quote.text,
      author: d.quote.author,
      initials: d.quote.initials,
      note: d.quote.note,
    },
    stack: {
      groups: (d.stack?.groups ?? []).map((g) => ({ label: g.label, items: lines(g.items) })),
      team: (d.stack?.team ?? []).map(({ role, text, time }) => ({ role, text, time })),
    },
    cta: { title: d.cta.title, intro: d.cta.intro },
  },
})

const fallbackEntries = (): CaseEntry[] =>
  fallbackCases.flatMap((item) => {
    const detail = caseDetails.find((c) => c.slug === item.slug)
    return detail ? [{ item, detail }] : []
  })

/** Case studies in /work order. */
export const getCaseEntries = unstable_cache(
  async (): Promise<CaseEntry[]> => {
    const docs = await find('cases', 'sortOrder')
    return docs.length ? docs.map(toCase) : fallbackEntries()
  },
  ['cms-cases'],
  { tags: [CASES_TAG] },
)

export const getCases = async () => (await getCaseEntries()).map((e) => e.item)
export const getCase = async (slug: string) =>
  (await getCaseEntries()).find((e) => e.item.slug === slug)
