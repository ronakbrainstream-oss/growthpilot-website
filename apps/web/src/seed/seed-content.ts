/**
 * Seeds the "Articles" and "Case studies" collections from src/content (insights.ts, work.ts, case-studies.ts).
 * Safe to re-run: a document whose slug already exists is left alone unless SEED_FORCE=1 (npm run seed:force).
 * Every seeded document is published and flagged "Contains dummy data".
 */
import { getPayload } from 'payload'
import config from '@payload-config'

import { caseDetails } from '../content/case-studies'
import { articles, featuredSlug, type Block } from '../content/insights'
import type { Img } from '../content/service-details'
import { cases } from '../content/work'
import type { Article as ArticleDoc } from '../payload-types'

const force = process.env.SEED_FORCE === '1' || process.argv.includes('--force')
const payload = await getPayload({ config })
const context = { disableRevalidate: true }

const fromDay = (iso: string) => `${iso}T12:00:00.000Z`
const image = (i: Img) => ({ src: i.src, alt: i.alt, width: i.width, height: i.height })

type BodyBlock = NonNullable<ArticleDoc['body']>[number]

const block = (b: Block): BodyBlock => {
  switch (b.type) {
    case 'h2':
      return { blockType: 'heading', anchor: b.id, text: b.text }
    case 'p':
      return { blockType: 'paragraph', text: b.text }
    case 'table':
      return {
        blockType: 'table',
        head: b.head,
        rows: b.rows.map((cells) => ({ cells })),
        note: b.note,
      }
    case 'quote':
      return { blockType: 'quote', text: b.text, source: b.source }
    case 'figure':
      return { blockType: 'figure', image: image(b.image), caption: b.caption }
    case 'note':
      return { blockType: 'note', label: b.label, items: b.items }
    case 'steps':
      return { blockType: 'steps', items: b.items }
  }
}

/** Create the document, or overwrite it with --force; otherwise leave an existing one alone. */
async function upsert(
  collection: 'articles' | 'cases',
  slug: string,
  data: Record<string, unknown>,
) {
  const existing = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  const doc = existing.docs[0]
  const full = { ...data, slug, isDummy: true, _status: 'published' as const }
  if (!doc) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await payload.create({ collection, data: full as any, context })
    payload.logger.info(`Seeded ${collection}: ${slug}`)
  } else if (force) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await payload.update({ collection, id: doc.id, data: full as any, context })
    payload.logger.info(`Overwrote ${collection}: ${slug}`)
  } else {
    payload.logger.info(
      `Skipped ${collection}: ${slug} (already exists, use seed:force to overwrite)`,
    )
  }
}

for (const a of articles) {
  await upsert('articles', a.slug, {
    featured: a.slug === featuredSlug,
    title: a.title,
    shortTitle: a.shortTitle,
    topic: a.topic,
    kind: a.kind,
    excerpt: a.excerpt,
    shortAnswer: a.shortAnswer,
    image: image(a.image),
    caption: a.caption,
    body: a.body.map(block),
    author: { ...a.author },
    publishedAt: fromDay(a.published.iso),
    updatedOn: a.updated ? fromDay(a.updated.iso) : null,
    readMinutes: a.readMinutes,
    faq: a.faq.map(({ q, a: answer }) => ({ q, a: answer })),
    sources: a.sources,
    tags: a.tags,
    solution: a.solution,
    seoTitle: a.seoTitle,
  })
}

for (const [i, c] of cases.entries()) {
  const d = caseDetails.find((x) => x.slug === c.slug)
  if (!d) {
    payload.logger.warn(`No case detail for ${c.slug} — skipped`)
    continue
  }
  await upsert('cases', c.slug, {
    sortOrder: (i + 1) * 10,
    featured: Boolean(c.featured),
    client: c.client,
    country: c.country,
    engine: c.engine,
    industry: c.industry,
    title: c.title,
    metrics: c.metrics.map(({ value, label }) => ({ value, label })),
    image: image(c.image),
    seoTitle: c.seoTitle,
    headline: d.title,
    intro: d.intro,
    caption: d.caption,
    industryLabel: d.industryLabel,
    engineTag: d.engineTag,
    engagementTag: d.engagementTag,
    facts: d.facts,
    shortAnswer: d.shortAnswer,
    results: d.results,
    problem: d.problem,
    built: d.built,
    timeline: d.timeline,
    quote: d.quote,
    stack: d.stack,
    cta: d.cta,
  })
}

process.exit(0)
