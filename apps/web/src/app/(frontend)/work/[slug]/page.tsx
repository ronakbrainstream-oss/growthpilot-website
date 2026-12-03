import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AnswerBlock } from '@/components/aeo/AnswerBlock'
import { CaseHero } from '@/components/case/CaseHero'
import { CaseBuilt, CaseProblem, CaseQuote, CaseRelated, CaseResults, CaseStack, CaseTimeline } from '@/components/case/CaseSections'
import { CtaBand } from '@/components/section/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { caseDetailBySlug, caseMeta } from '@/content/case-studies'
import { auditCta, callCta, caseHref, cases } from '@/content/work'
import { absoluteUrl } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

// Only the cases on /work exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }))
}

function find(slug: string) {
  const item = cases.find((c) => c.slug === slug)
  const detail = caseDetailBySlug(slug)
  return item && detail ? { item, detail } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).slug)
  if (!found) return {}
  return {
    title: found.detail.title.replace(/\.$/, ''),
    description: found.detail.shortAnswer.answer.length > 160 ? found.detail.intro : found.detail.shortAnswer.answer,
    alternates: { canonical: caseHref(found.item.slug) },
  }
}

/** Case study detail — Figma template (shown with Northpeak Realty), one page per case on /work (7). */
export default async function CaseStudyPage({ params }: Props) {
  const found = find((await params).slug)
  if (!found) notFound()
  const { item, detail } = found
  const related = cases.filter((c) => c.slug !== item.slug && c.industry !== item.industry).slice(0, 3)
  return (
    <>
      <CaseHero item={item} detail={detail} />
      <section aria-labelledby="short-answer" className="bg-white">
        <div className="container-site py-64">
          <AnswerBlock {...detail.shortAnswer} updated={caseMeta.updated} reviewer={caseMeta.reviewer} />
        </div>
      </section>
      <CaseResults data={detail.results} />
      <CaseProblem data={detail.problem} />
      <CaseBuilt data={detail.built} />
      <CaseTimeline data={detail.timeline} />
      <CaseQuote data={detail.quote} />
      <CaseStack data={detail.stack} />
      <CaseRelated items={related} />
      <CtaBand id="cta-title" title={detail.cta.title} intro={detail.cta.intro} primary={callCta} secondary={{ ...auditCta, label: 'Get a free funnel audit' }} />
      {/* BreadcrumbList from the hero. Article, not Review: the client quote is not a rating. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: detail.title,
          description: detail.shortAnswer.answer,
          url: absoluteUrl(caseHref(item.slug)),
          image: absoluteUrl(item.image.src),
          dateModified: caseMeta.updated.iso,
          author: { '@type': 'Organization', name: 'growthpilot.ai', url: absoluteUrl('/') },
          publisher: { '@type': 'Organization', name: 'growthpilot.ai', url: absoluteUrl('/') },
          about: item.client ? { '@type': 'Organization', name: item.client } : undefined,
        }}
      />
    </>
  )
}
