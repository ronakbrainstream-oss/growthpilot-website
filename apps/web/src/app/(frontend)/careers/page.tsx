import type { Metadata } from 'next'

import { Apply, CareersHero, HiringProcess, OpenRoles, Perks } from '@/components/careers/CareersSections'
import { FaqSection } from '@/components/faq/FaqSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { faq, hero, roles } from '@/content/careers'
import { orgRef, pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Careers — join a small senior team',
  kicker: 'Careers',
  description: hero.intro,
  path: '/careers',
})

/**
 * Careers — no Figma design; built from the About "Careers teaser" and the site's section patterns.
 * Copy in src/content/careers.ts (roles DUMMY). Applications save to the Applications collection.
 * No JobPosting schema until the roles are real (Google requires real, current postings with salary data).
 */
export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <Perks />
      <OpenRoles />
      <HiringProcess />
      <Apply />
      <FaqSection title={faq.title} items={faq.items} eyebrow="FAQ" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Careers',
          url: absoluteUrl('/careers'),
          about: orgRef,
          mainEntity: {
            '@type': 'ItemList',
            name: 'Open roles',
            itemListElement: roles.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title })),
          },
        }}
      />
    </>
  )
}
