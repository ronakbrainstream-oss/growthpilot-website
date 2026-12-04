import { Check, X } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { ServiceDetail } from '@/content/service-details'

/** Figma: "<section> Fit check — is this right for you?" (74:12833) — shared "Fit check" component on a dark section. */
export function FitCheck({ fit }: { fit: ServiceDetail['fit'] }) {
  const cols = [
    { label: 'Good fit if…', items: fit.good, good: true },
    { label: 'Not a fit if… (and what to do instead)', items: fit.notFit, good: false },
  ]
  return (
    <section aria-labelledby="fit-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-32 py-96">
        <div data-reveal className="flex flex-col gap-12 lg:max-w-[880px]">
          <Eyebrow tone="lime">Is this right for you?</Eyebrow>
          <h2 id="fit-title" className="type-mobile-h2 lg:type-h2">
            We would rather say no early.
          </h2>
        </div>
        <div
          data-reveal
          style={revealDelay(1)}
          className="grid overflow-hidden rounded-md border border-ink bg-white text-ink lg:grid-cols-2"
        >
          {cols.map((c) => (
            <div key={c.label} className={`flex flex-col gap-4 p-32 ${c.good ? '' : 'bg-paper'}`}>
              <h3 className="type-label text-ember-text">{c.label}</h3>
              <ul>
                {c.items.map((item) => (
                  <li key={item} className="type-body flex items-center gap-[14px] border-b border-ink py-16 last:border-b-0">
                    <span
                      aria-hidden="true"
                      className={`grid size-28 shrink-0 place-items-center rounded-full ${
                        c.good ? 'bg-lime text-ink' : 'bg-paper text-ember'
                      }`}
                    >
                      {c.good ? <Check size={16} strokeWidth={2.5} /> : <X size={16} strokeWidth={2.5} />}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
