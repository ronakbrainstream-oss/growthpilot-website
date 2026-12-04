import Image from 'next/image'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { serviceReviews } from '@/content/service-details'

const sources = {
  Clutch: { logo: '/images/logos/clutch-logotype.svg', width: 46, height: 13, showName: false },
  G2: { logo: '/images/logos/g2.svg', width: 14, height: 14, showName: true },
  Google: { logo: '/images/logos/google-g.svg', width: 14, height: 14, showName: true },
} as const

/**
 * Figma: "<section> Reviews (Review schema)" (26:6304) — 3 review cards with source badge.
 * No Review/AggregateRating markup: our own reviews on our own service page count as self-serving (docs/05 §5).
 */
export function ReviewCards({ title }: { title: string }) {
  return (
    <section aria-labelledby="reviews-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead
          id="reviews-title"
          eyebrow="06 — Reviews"
          title={title}
          titleWidth={820}
          aside={<p className="type-body text-muted">Verified reviews from Clutch, Google and G2.</p>}
        />
        <ul className="grid gap-16 lg:grid-cols-3">
          {serviceReviews.map((r, i) => {
            const s = sources[r.source]
            return (
              <li key={r.name} data-reveal style={revealDelay(i)}>
                <figure className="flex h-full flex-col gap-20 rounded-md border border-ink bg-white p-[28px]">
                  <div className="flex items-center justify-between">
                    <p className="type-ui flex items-center gap-8">
                      <span aria-hidden="true" className="text-star-on-light">
                        ★★★★★
                      </span>
                      5.0<span className="sr-only"> out of 5</span>
                    </p>
                    <p className="type-label flex items-center gap-[6px] rounded-pill border border-ink px-[10px] py-[5px] normal-case">
                      <Image src={s.logo} alt={s.showName ? '' : r.source} width={s.width} height={s.height} />
                      {s.showName && r.source}
                    </p>
                  </div>
                  <blockquote className="type-body flex-1">
                    <p>“{r.quote}”</p>
                  </blockquote>
                  <figcaption className="flex items-center gap-[14px] border-t border-ink pt-20">
                    {r.avatar ? (
                      <Image src={r.avatar} alt="" width={48} height={48} className="size-48 rounded-full object-cover" />
                    ) : (
                      // Figma: no photo for this reviewer — monogram on ink.
                      <span aria-hidden="true" className="type-ui grid size-48 shrink-0 place-items-center rounded-full bg-ink text-lime">
                        {r.name.replace(/^Dr\. /, '').split(' ').map((w) => w[0]).join('').replace('.', '')}
                      </span>
                    )}
                    <span className="flex flex-col gap-[2px]">
                      <span className="type-ui">{r.name}</span>
                      <span className="type-body-s text-muted">{r.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
