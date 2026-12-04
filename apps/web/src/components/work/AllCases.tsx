import { Button } from '@/components/button/Button'
import { SectionHead } from '@/components/section/SectionHead'
import { listing, type CaseStudy } from '@/content/work'

import { CaseGrid } from './CaseGrid'

/** Figma: "<section> All cases" (69:3530) — head, filter bar, 3-column case grid, "Can’t find your industry?" row. */
export function AllCases({ cases }: { cases: CaseStudy[] }) {
  return (
    <section aria-labelledby="cases-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-32 py-96 lg:py-[112px]">
        <SectionHead id="cases-title" eyebrow={listing.eyebrow} eyebrowTone="ember" title={listing.title} />
        <CaseGrid cases={cases} />
        <div data-reveal className="flex flex-col gap-20 border-t border-ink pt-32 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-body-l">{listing.footer}</p>
          <Button href={listing.footerCta.href} variant="ghost">
            {listing.footerCta.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
