import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { industryBySlug, industryHref } from '@/content/industries'
import { callCta, demoCta, solutionHref, type Solution } from '@/content/solutions'

/**
 * Figma: "<section> Hero — Clinic booking assistant (photo full-bleed left)" (70:9300) — portrait photo bleeds to the
 * left edge (624 × full height) on desktop; breadcrumb, tags, H1 (72), intro, demo + call CTAs and three offer facts.
 */
export function SolutionHero({ solution }: { solution: Solution }) {
  const h = solution.hero
  return (
    <section aria-labelledby="solution-title" className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="relative aspect-[4/3] w-full xl:absolute xl:inset-y-0 xl:left-0 xl:aspect-auto xl:w-[624px]">
        <Image src={h.image.src} alt={h.image.alt} fill sizes="(min-width: 1280px) 624px, 100vw" priority className="object-cover" />
      </div>
      <div className="container-site hero-fade flex flex-col gap-32 pt-64 pb-64 xl:min-h-[861px] xl:pb-[112px] xl:pl-[704px]">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Industries', href: '/industries' },
            { label: solution.industryLabel, href: industryHref(solution.industry) },
            { label: solution.name, href: solutionHref(solution.slug) },
          ]}
        />
        <div className="flex flex-col gap-20">
          <ul className="flex flex-wrap gap-8" aria-label="Tags">
            <li className="type-label rounded-pill bg-lime px-12 py-[6px] text-ink">Solution</li>
            <li className="type-label rounded-pill border border-white px-12 py-[6px]">{industryBySlug(solution.industry)?.name}</li>
            <li className="type-label rounded-pill border border-white px-12 py-[6px]">{solution.engineTag}</li>
          </ul>
          <h1 id="solution-title" className="type-mobile-display lg:type-h1">
            {h.title}
          </h1>
          <p className="type-body-l text-paper-muted">{h.intro}</p>
          <div className="flex flex-wrap gap-12">
            <Button href={demoCta.href} variant="lime">
              {demoCta.label}
            </Button>
            <Button href={callCta.href} variant="ghostOnDark">
              {callCta.label}
            </Button>
          </div>
        </div>
        <dl className="grid border-t border-white pt-20 sm:grid-cols-3" aria-label="The offer">
          {h.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col gap-8 py-8 sm:py-0 sm:pr-20 ${i > 0 ? 'sm:border-l sm:border-white sm:pl-20' : ''}`}>
              <dt className="type-label text-paper-muted">{f.label}</dt>
              <dd className="type-title m-0">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
