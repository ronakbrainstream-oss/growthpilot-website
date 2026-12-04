import type { Metadata } from 'next'

import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { CtaBand } from '@/components/section/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { AllCases } from '@/components/work/AllCases'
import { FeaturedCase } from '@/components/work/FeaturedCase'
import { Measure } from '@/components/work/Measure'
import { Voices } from '@/components/work/Voices'
import { WorkHero } from '@/components/work/WorkHero'
import { auditCta, callCta, caseHref, cta, faq, shortAnswer } from '@/content/work'
import { getCases } from '@/lib/content'
import { absoluteUrl } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Work — client results with their receipts',
  kicker: 'Case studies',
  description:
    'Case studies with client-approved numbers: where each client started, the time window and the system each number came from.',
  path: '/work',
})

/** Work listing — Figma "Work — Desktop 1440 (/work)" (69:3402). LAUNCH RULE: publish only with 3+ real cases. */
export default async function WorkPage() {
  const cases = await getCases()
  return (
    <>
      <WorkHero />
      <ShortAnswerSection answer={shortAnswer} />
      <FeaturedCase cases={cases} />
      <AllCases cases={cases} />
      <Measure />
      <Voices />
      <FaqSection title={faq.title} items={faq.items} eyebrow="FAQ" />
      <CtaBand id="cta-title" title={cta.title} intro={cta.intro} primary={callCta} secondary={auditCta} />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. No Review/AggregateRating (self-serving). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Work',
          description: shortAnswer.answer,
          url: absoluteUrl('/work'),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: cases.length,
            itemListElement: cases.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: c.client ? `${c.client}: ${c.title}` : c.title,
              url: absoluteUrl(caseHref(c.slug)),
            })),
          },
        }}
      />
    </>
  )
}
