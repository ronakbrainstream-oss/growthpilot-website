import { ShieldCheck, X } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { measure } from '@/content/work'

/**
 * Figma: "<section> How we measure — metric receipt" (69:3680) — copy + "What we never publish" left, a sample
 * receipt card right (paper, 560) with baseline, window, source and sign-off, stamped "Client-approved".
 */
export function Measure() {
  const r = measure.receipt
  return (
    <section aria-labelledby="measure-title" className="on-dark bg-ink text-white">
      <div className="container-site grid items-center gap-48 py-96 lg:grid-cols-[minmax(320px,1fr)_minmax(0,560px)] lg:gap-96 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-24">
          <Eyebrow tone="lime">{measure.eyebrow}</Eyebrow>
          <h2 id="measure-title" className="type-mobile-h2 lg:type-h2">
            {measure.title}
          </h2>
          <p className="type-body-l text-paper-muted">{measure.intro}</p>
          <div className="flex flex-col gap-16 pt-16">
            <h3 className="type-label text-lime">What we never publish</h3>
            <ul className="flex flex-col gap-12">
              {measure.never.map((n) => (
                <li key={n} className="type-body flex items-center gap-12">
                  <span aria-hidden="true" className="flex size-24 shrink-0 items-center justify-center rounded-pill bg-ember text-ink">
                    <X size={14} strokeWidth={3} />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure data-reveal style={revealDelay(1)} className="flex flex-col gap-20 rounded-md bg-paper p-32 text-ink">
          <figcaption className="flex justify-between gap-16">
            <span className="type-label">Metric receipt · {r.id}</span>
            <span className="type-label text-muted">{r.client}</span>
          </figcaption>
          <p className="flex flex-col">
            <span className="type-mobile-display lg:type-display">{r.value}</span>
            <span className="type-body-l">{r.label}</span>
          </p>
          <dl className="flex flex-col">
            {r.lines.map((l) => (
              <div key={l.label} className="flex gap-16 border-t border-dashed border-ink/40 py-[10px]">
                <dt className="type-label w-[104px] shrink-0 pt-[2px] text-muted">{l.label}</dt>
                <dd className="type-body-s m-0">{l.text}</dd>
              </div>
            ))}
          </dl>
          <p className="flex flex-wrap items-center gap-12">
            <span className="type-label flex items-center gap-8 rounded-pill bg-ink px-12 py-8 text-lime">
              <ShieldCheck aria-hidden="true" size={16} strokeWidth={2} />
              {r.stamp}
            </span>
            <span className="type-body-s text-muted">{r.stampNote}</span>
          </p>
        </figure>
      </div>
    </section>
  )
}
