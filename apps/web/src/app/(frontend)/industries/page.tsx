import type { Metadata } from 'next'

import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { CompanySizes } from '@/components/industries/CompanySizes'
import { CoreIndustries } from '@/components/industries/CoreIndustries'
import { IndustriesHero } from '@/components/industries/IndustriesHero'
import { MarketRules } from '@/components/industries/MarketRules'
import { MoreIndustries } from '@/components/industries/MoreIndustries'
import { CtaBand } from '@/components/section/CtaBand'
import { JsonLd } from '@/components/seo/JsonLd'
import { hub, industries, industryHref } from '@/content/industries'
import { absoluteUrl } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Industries: real estate, healthcare, retail',
  kicker: 'Industries',
  description:
    'Ten industries, six we know by heart. Websites, AI agents, automation and marketing built for how each industry sells — in India, the UAE and the UK.',
  path: '/industries',
})

/** Industries hub — Figma "Industries hub — Desktop 1440 (/industries)" (70:8679). */
export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <ShortAnswerSection answer={hub.shortAnswer} />
      <CoreIndustries />
      <MoreIndustries />
      <MarketRules />
      <CompanySizes />
      <FaqSection title={hub.faq.title} items={hub.faq.items} />
      <CtaBand id="cta-title" title={hub.cta.title} intro={hub.cta.intro} primary={hub.cta.primary} secondary={hub.cta.secondary} />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Industries',
          description: hub.shortAnswer.answer,
          url: absoluteUrl('/industries'),
          isPartOf: { '@type': 'WebSite', name: 'growthpilot.ai', url: absoluteUrl('/') },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: industries.map((ind, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: ind.name,
              url: absoluteUrl(industryHref(ind.slug)),
            })),
          },
        }}
      />
    </>
  )
}
