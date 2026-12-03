import type { Metadata } from 'next'

import { ShortAnswerSection } from '@/components/aeo/ShortAnswerSection'
import { FaqSection } from '@/components/faq/FaqSection'
import { CaseBand } from '@/components/section/CaseBand'
import { CtaBand } from '@/components/section/CtaBand'
import { RelatedLinks } from '@/components/section/RelatedLinks'
import { JsonLd } from '@/components/seo/JsonLd'
import { Contracts } from '@/components/teams/Contracts'
import { FirstThirtyDays } from '@/components/teams/FirstThirtyDays'
import { Pods } from '@/components/teams/Pods'
import { Profiles } from '@/components/teams/Profiles'
import { Roles } from '@/components/teams/Roles'
import { TeamsHero } from '@/components/teams/TeamsHero'
import { Vetting } from '@/components/teams/Vetting'
import { WorkingModel } from '@/components/teams/WorkingModel'
import { callCta, cta, faq, podCase, profilesCta, related, roles, shortAnswer } from '@/content/dedicated-teams'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Dedicated development teams — named profiles in 2 days',
  description:
    'Vetted engineers who work only on your product, managed by us and directed by you. Named profiles in 2 days, first merged PR in week one, 30-day notice.',
  alternates: { canonical: '/dedicated-teams' },
}

/** Dedicated teams — Figma "Dedicated teams — Desktop 1440 (/dedicated-teams)" (71:9931). One page only (no "hire-X" page farm). */
export default function DedicatedTeamsPage() {
  return (
    <>
      <TeamsHero />
      <ShortAnswerSection answer={shortAnswer} platforms />
      <Pods />
      <Roles />
      <Vetting />
      <Profiles />
      <FirstThirtyDays />
      <WorkingModel />
      <Contracts />
      <CaseBand id="pod-case-title" eyebrow={podCase.eyebrow} client={podCase.client} metrics={podCase.metrics} note={podCase.summary}>
        <figure className="flex flex-col gap-16 rounded-md bg-paper p-32">
          <blockquote className="type-h3">{podCase.quote}</blockquote>
          <figcaption className="type-body-s text-muted">{podCase.author}</figcaption>
        </figure>
      </CaseBand>
      <RelatedLinks links={related} />
      <FaqSection title={faq.title} items={faq.items} ruled />
      <CtaBand id="cta-title" title={cta.title} intro={cta.intro} primary={profilesCta} secondary={callCta} copyWidth={734} />
      {/* BreadcrumbList from the hero; FAQPage from <FaqSection>. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Dedicated development teams',
          serviceType: 'Dedicated software development team',
          description: shortAnswer.answer,
          url: absoluteUrl('/dedicated-teams'),
          provider: { '@type': 'Organization', name: 'growthpilot.ai', url: absoluteUrl('/') },
          areaServed: ['IN', 'AE', 'GB'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Roles we staff',
            itemListElement: roles.items.map((r) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: r.name, description: r.stack },
            })),
          },
        }}
      />
    </>
  )
}
