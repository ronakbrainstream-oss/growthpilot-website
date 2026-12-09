import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { CaseBand } from '@/components/section/CaseBand'
import { CtaBand } from '@/components/section/CtaBand'
import { RelatedLinks } from '@/components/section/RelatedLinks'
import { JsonLd } from '@/components/seo/JsonLd'
import { FitCheck } from '@/components/service/FitCheck'
import { DataConsent } from '@/components/solution/DataConsent'
import { DemoBand } from '@/components/solution/DemoBand'
import { Problem } from '@/components/solution/Problem'
import { Scope } from '@/components/solution/Scope'
import { SolutionHero } from '@/components/solution/SolutionHero'
import { Swimlane } from '@/components/solution/Swimlane'
import { WorksWithPlan } from '@/components/solution/WorksWithPlan'
import { industryBySlug, industryHref } from '@/content/industries'
import { callCta, demoCta, solutionBySlug, solutionHref, solutions } from '@/content/solutions'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'
import { pageKeywords } from '@/content/seo-keywords'

type Props = { params: Promise<{ slug: string }> }

// Only the five "Popular solutions" in the Industries mega menu exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = solutionBySlug((await params).slug)
  if (!s) return {}
  return pageMetadata({
    title:
      pageKeywords[solutionHref(s.slug)]?.title ??
      `${s.name} — ${s.plan.title.replace('Live', 'live')}`,
    cardTitle: `${s.name} — ${s.plan.title.replace('Live', 'live')}, fixed scope`,
    kicker: 'Solution',
    description: pageKeywords[solutionHref(s.slug)]?.description ?? s.hero.intro,
    path: solutionHref(s.slug),
  })
}

/** Solution detail — Figma template (70:9298, shown with Clinic booking assistant), one page per solution (5). */
export default async function SolutionPage({ params }: Props) {
  const s = solutionBySlug((await params).slug)
  if (!s) notFound()
  const r = s.result
  return (
    <>
      <SolutionHero solution={s} />
      <ShortAnswerSection answer={s.shortAnswer} platforms />
      <Problem data={s.problem} />
      <Swimlane data={s.flow} />
      <DemoBand data={s.demo} />
      <Scope data={s.scope} />
      <WorksWithPlan tools={s.worksWith} plan={s.plan} />
      {/* Only with a real, approved case result. */}
      {r && (
        <CaseBand
          id="result-title"
          eyebrow={r.eyebrow}
          metrics={r.metrics}
          note={r.note}
          noteTone="muted"
          tone="paper"
        >
          <figure className="flex flex-col gap-20 rounded-md bg-white p-32">
            <div className="flex gap-24">
              <span
                aria-hidden="true"
                className="type-h2 flex size-[140px] shrink-0 items-center justify-center rounded-sm bg-ink text-lime"
              >
                {r.initials}
              </span>
              <blockquote className="type-title">{r.quote}</blockquote>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-16">
              <span className="type-body-s text-muted">{r.author}</span>
              <Link
                href={r.link.href}
                className="type-ui underline underline-offset-4 hover:text-ember-text"
              >
                {r.link.label}
              </Link>
            </figcaption>
          </figure>
        </CaseBand>
      )}
      <DataConsent data={s.data} />
      <RelatedLinks links={s.related} />
      <FitCheck fit={s.fit} />
      <FaqSection title={s.faq.title} items={s.faq.items} eyebrow="FAQ" />
      <CtaBand
        id="cta-title"
        title={s.cta.title}
        intro={s.cta.intro}
        primary={demoCta}
        secondary={callCta}
      />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. No price in Offer (brand rule: no public prices). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          description: s.shortAnswer.answer,
          url: absoluteUrl(solutionHref(s.slug)),
          provider: orgRef,
          areaServed: ['IN', 'AE', 'GB'],
          audience: { '@type': 'BusinessAudience', audienceType: industryBySlug(s.industry)?.name },
          isRelatedTo: {
            '@type': 'Service',
            name: industryBySlug(s.industry)?.name,
            url: absoluteUrl(industryHref(s.industry)),
          },
        }}
      />
    </>
  )
}
