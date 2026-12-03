import type { Metadata } from 'next'

import {
  AboutCta,
  AboutHero,
  Careers,
  Engage,
  GivingBack,
  Leadership,
  Numbers,
  Offices,
  Promises,
  Purpose,
  Serve,
  Story,
  Voices,
} from '@/components/about/AboutSections'
import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { faq, leaders, offices, shortAnswer } from '@/content/about'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About us — a senior team for web, growth, AI and cloud',
  description: shortAnswer.answer.slice(0, 158).replace(/\s+\S*$/, '') + '…',
  alternates: { canonical: '/about' },
}

/** About — Figma "About — Desktop 1440 (/about)". Menu anchors: #story, #how-we-work, #leadership, #offices. */
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ShortAnswerSection answer={shortAnswer} />
      <Numbers />
      <Purpose />
      <Story />
      <Promises />
      <Engage />
      <Leadership />
      <Voices />
      <Serve />
      <Offices />
      <GivingBack />
      <Careers />
      <FaqSection title={faq.title} items={faq.items} eyebrow="FAQ" />
      <AboutCta />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. No AggregateRating (self-serving). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: absoluteUrl('/about'),
          mainEntity: {
            '@type': 'Organization',
            name: 'growthpilot.ai',
            url: absoluteUrl('/'),
            foundingDate: '2019',
            numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 60 },
            areaServed: ['IN', 'AE', 'GB'],
            email: 'hello@growthpilot.ai',
            founder: leaders.people.filter((p) => p.role.startsWith('Co-founder')).map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
            contactPoint: offices.rows.map((r) => ({ '@type': 'ContactPoint', contactType: r.location, email: r.email })),
          },
        }}
      />
    </>
  )
}
