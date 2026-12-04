import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { EngineHub } from '@/content/engine-hubs'

/** Figma: "<section> Proof — each result tied to a service". Every result names the service that produced it. */
export function Results({ results }: { results: EngineHub['results'] }) {
  return (
    <section aria-labelledby="results-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[880px]">
          <Eyebrow tone="lime">Results from this engine</Eyebrow>
          <h2 id="results-title" className="type-mobile-h2 lg:type-h2">
            Which service moved which number.
          </h2>
        </div>
        <ul className="grid gap-40 lg:grid-cols-3 lg:gap-0">
          {results.map((r, i) => (
            <li
              key={r.client}
              data-reveal
              style={revealDelay(i + 1)}
              className={`flex flex-col items-start gap-12 ${
                i > 0 ? 'border-t border-white/20 pt-40 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-32' : ''
              } ${i < results.length - 1 ? 'lg:pr-32' : ''}`}
            >
              <p className="type-mobile-display lg:type-display">{r.metric}</p>
              <p className="type-title">{r.label}</p>
              <p className="type-body-s text-paper-muted">{r.client}</p>
              <p className="type-label rounded-pill border border-lime px-12 py-[6px] text-lime uppercase">
                Service: {r.service}
              </p>
              <Link
                href={r.href}
                className="type-ui mt-4 inline-flex items-center gap-[6px] underline decoration-1 underline-offset-4 hover:decoration-lime"
              >
                Read the case
                <span className="sr-only">: {r.client}</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
