import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { AuditCta } from '@/components/industry/AuditCta'
import { Compliance } from '@/components/industry/Compliance'
import { Constraints } from '@/components/industry/Constraints'
import { IndustryHero } from '@/components/industry/IndustryHero'
import { IndustryProof } from '@/components/industry/IndustryProof'
import { IndustryServices } from '@/components/industry/IndustryServices'
import { Integrations } from '@/components/industry/Integrations'
import { Segments } from '@/components/industry/Segments'
import { Stages } from '@/components/industry/Stages'
import { JsonLd } from '@/components/seo/JsonLd'
import { industries, industryBySlug, industryDetails, industryHref } from '@/content/industries'
import { serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

// Only the ten industries in the Industries mega menu exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

function find(slug: string) {
  const industry = industryBySlug(slug)
  return industry ? { industry, detail: industryDetails[industry.slug] } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).slug)
  if (!found) return {}
  const { industry, detail } = found
  return pageMetadata({
    title: `${industry.name}: web, growth and AI`,
    cardTitle: `${industry.name}: websites, AI agents and automation`,
    kicker: 'Industry',
    description: detail.shortAnswer.answer.length > 155 ? detail.hero.intro : detail.shortAnswer.answer,
    path: industryHref(industry.slug),
  })
}

/** Industry detail — Figma template (63:5123, shown with Real estate), one page per industry (10). */
export default async function IndustryPage({ params }: Props) {
  const engines = await getCatalogue()
  const found = find((await params).slug)
  if (!found) notFound()
  const { industry, detail } = found
  return (
    <>
      <IndustryHero industry={industry} detail={detail} />
      <ShortAnswerSection answer={detail.shortAnswer} />
      <Constraints industry={industry} data={detail.constraints} />
      <Stages data={detail.stages} />
      <Segments data={detail.segments} />
      {detail.proof && <IndustryProof proof={detail.proof} />}
      <Integrations data={detail.integrations} />
      <Compliance data={detail.compliance} />
      <IndustryServices data={detail.services} />
      <FaqSection title={detail.faq.title} items={detail.faq.items} eyebrow="FAQ" tone="paper" />
      <AuditCta cta={detail.cta} />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `Growth systems for ${industry.noun}`,
          description: detail.shortAnswer.answer,
          url: absoluteUrl(industryHref(industry.slug)),
          audience: { '@type': 'BusinessAudience', audienceType: detail.segments.items.map((s) => s.name).join(', ') },
          provider: orgRef,
          areaServed: ['IN', 'AE', 'GB'],
          isRelatedTo: detail.services.links.map((l) => ({
            '@type': 'Service',
            name: engines.find((e) => e.key === l.engine)?.services.find((s) => s.slug === l.slug)?.name,
            url: absoluteUrl(serviceHref(l.engine, l.slug)),
          })),
        }}
      />
    </>
  )
}
