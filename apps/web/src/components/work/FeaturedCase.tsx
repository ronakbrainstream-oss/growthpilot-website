import Image from 'next/image'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { caseHref, featured, type CaseStudy } from '@/content/work'

/**
 * Figma: "<section> Featured case — Northpeak" (69:3470) — photo (760 × 507) left, story right (528): tags, title (32),
 * problem / built / result rows, three metrics (32), quote line and the case button.
 */
export function FeaturedCase({ cases }: { cases: CaseStudy[] }) {
  const c = cases.find((x) => x.slug === featured.slug)
  if (!c) return null
  return (
    <section aria-labelledby="featured-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <Eyebrow tone="ember">{featured.eyebrow}</Eyebrow>
        <div className="grid items-start gap-40 lg:grid-cols-[minmax(0,760px)_minmax(320px,1fr)] lg:gap-56">
          <Image
            data-reveal
            src={c.image.src}
            alt={c.image.alt}
            width={c.image.width}
            height={c.image.height}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="aspect-[3/2] w-full rounded-md object-cover"
          />
          <div data-reveal style={revealDelay(1)} className="flex flex-col gap-24">
            <ul className="flex flex-wrap gap-8" aria-label="Tags">
              {featured.tags.map((t) => (
                <li key={t} className="type-label rounded-pill border border-ink px-12 py-[6px]">
                  {t}
                </li>
              ))}
            </ul>
            <h2 id="featured-title" className="type-h3">
              {featured.title}
            </h2>
            <dl className="flex flex-col">
              {featured.rows.map((r) => (
                <div key={r.label} className="flex gap-16 border-t border-ink/20 py-12">
                  <dt className="type-label w-[120px] shrink-0 pt-[3px] text-muted">{r.label}</dt>
                  <dd className="type-body m-0">{r.text}</dd>
                </div>
              ))}
            </dl>
            <dl className="grid grid-cols-3 gap-16 border-t border-ink pt-20">
              {featured.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-4">
                  <dt className="type-body-s text-muted">{m.label}</dt>
                  <dd className="type-h3 m-0">{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className="type-body">
              {featured.quote} <span className="text-muted">— {featured.author}</span>
            </p>
            <div>
              <Button href={caseHref(c.slug)}>{featured.cta}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
