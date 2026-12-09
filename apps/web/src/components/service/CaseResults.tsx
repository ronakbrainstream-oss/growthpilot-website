import Image from 'next/image'

import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { caseResults, type ServiceDetail } from '@/content/service-details'

/**
 * Figma: "<section> Results (related case studies)" (26:4292) — 3 dark case cards + mid-page CTA banner.
 * showCases=false (services without real cases yet): only the CTA banner, no section head and no case cards.
 */
export function CaseResults({ results, showCases = true }: { results: ServiceDetail['results']; showCases?: boolean }) {
  const banner = (
    <div
      data-reveal
      className="on-dark flex flex-col gap-24 rounded-md bg-ink px-24 py-32 text-white lg:flex-row lg:items-center lg:justify-between lg:gap-32 lg:px-40 lg:py-36"
    >
      <div className="flex flex-col gap-8">
        <h3 className="type-h3">{results.cta.title}</h3>
        <p className="type-body text-paper-muted">{results.cta.text}</p>
      </div>
      <Button href={results.cta.href} variant="lime" className="self-start lg:self-auto">
        {results.cta.label}
      </Button>
    </div>
  )
  if (!showCases)
    return (
      <section aria-label={results.cta.title} className="bg-white text-ink">
        <div className="container-site py-64 lg:py-80">{banner}</div>
      </section>
    )
  return (
    <section aria-labelledby="results-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead
          id="results-title"
          eyebrow="04 — Results"
          title={results.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{results.intro}</p>}
        />
        <ul className="grid gap-16 lg:grid-cols-3">
          {caseResults.map((c, i) => (
            <li
              key={c.title}
              data-reveal
              style={revealDelay(i)}
              className="on-dark flex flex-col items-start gap-20 rounded-md bg-ink2 p-32 text-paper"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={c.image.width}
                height={c.image.height}
                sizes="(min-width: 1024px) 373px, 100vw"
                className="aspect-[3/2] w-full rounded-lg object-cover"
              />
              <p className="flex flex-wrap gap-8">
                <span className="type-label rounded-pill border border-paper px-[14px] py-[7px]">{c.industry}</span>
                <span className="type-label rounded-pill border border-paper px-[14px] py-[7px]">{c.region}</span>
              </p>
              <dl className="grid w-full grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-24">
                {c.metrics.map((m, j) => (
                  <div key={m.label} className={`row-start-1 flex flex-col-reverse gap-4 ${j === 1 ? 'col-start-3' : 'col-start-1'}`}>
                    <dt className="type-body-s text-paper-muted">{m.label}</dt>
                    <dd className="type-h2 m-0 text-[56px] text-lime">{m.value}</dd>
                  </div>
                ))}
                <span aria-hidden="true" className="col-start-2 row-start-1 bg-paper" />
              </dl>
              <h3 className="type-title">{c.title}</h3>
              <TextLink href={c.href} tone="dark" className="mt-auto">
                Read case study<span className="sr-only">: {c.title}</span>
              </TextLink>
            </li>
          ))}
        </ul>

        {banner}
      </div>
    </section>
  )
}
