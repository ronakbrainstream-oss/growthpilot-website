import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { Eyebrow } from '@/components/section/Eyebrow'
import { industryHref, type Industry, type IndustryDetail } from '@/content/industries'

/**
 * Figma: "<section> Hero — Real estate (full-bleed photo right)" (63:5155) — breadcrumb, eyebrow, H1 (60), intro,
 * who-it's-for chips, audit CTA + case link; portrait photo bleeds to the right edge (600 × full height) on desktop.
 */
export function IndustryHero({ industry, detail }: { industry: Industry; detail: IndustryDetail }) {
  const h = detail.hero
  const segments = detail.segments.items.map((s) => s.name)
  return (
    <section aria-labelledby="industry-title" className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-40 pt-64 pb-64 xl:min-h-[748px] xl:pb-[128px]">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Industries', href: '/industries' },
            { label: industry.name, href: industryHref(industry.slug) },
          ]}
        />
        <div className="flex flex-col gap-24 lg:max-w-[640px]">
          <Eyebrow tone="lime">Industry · {industry.name}</Eyebrow>
          <h1 id="industry-title" className="type-mobile-display lg:type-h2">
            {h.title}
          </h1>
          <p className="type-body-l text-paper-muted">{h.intro}</p>
          <ul className="flex flex-wrap gap-8" aria-label="Who it’s for">
            {segments.map((s) => (
              <li key={s} className="type-body-s rounded-pill border border-white px-[14px] py-8">
                {s}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-24">
            <Button href={detail.cta.primary.href} variant="lime">
              {detail.cta.primary.label}
            </Button>
            {h.caseLink && (
              <TextLink href={h.caseLink.href} tone="plainDark">
                {h.caseLink.label}
              </TextLink>
            )}
          </div>
        </div>
      </div>
      <div className="relative aspect-[4/5] w-full xl:absolute xl:inset-y-0 xl:right-0 xl:aspect-auto xl:w-[600px]">
        <Image src={h.image.src} alt={h.image.alt} fill sizes="(min-width: 1280px) 600px, 100vw" priority className="object-cover" />
      </div>
    </section>
  )
}
