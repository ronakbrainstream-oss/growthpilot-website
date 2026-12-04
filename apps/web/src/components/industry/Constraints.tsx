import { ArrowUpRight } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { Industry, IndustryDetail } from '@/content/industries'

/** Figma: "<section> Industry constraints → what we build" (63:5215) — four realities, each with what it means for the build. */
export function Constraints({ industry, data }: { industry: Industry; data: IndustryDetail['constraints'] }) {
  return (
    <section aria-labelledby="constraints-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead
          id="constraints-title"
          eyebrow={`What makes ${industry.noun} different`}
          eyebrowTone="ember"
          title={data.title}
          asideWidth={544}
          aside={<p className="type-body text-muted">{data.intro}</p>}
        />
        <div data-reveal className="overflow-hidden rounded-md border border-ink bg-white">
          <div className="hidden border-b border-ink px-[28px] py-16 lg:grid lg:grid-cols-[minmax(0,520px)_minmax(320px,1fr)]">
            <p className="type-label text-muted">The reality</p>
            <p className="type-label text-ember-text">What it means for the build</p>
          </div>
          <ul>
            {data.rows.map(([reality, build], i) => (
              <li
                key={reality}
                style={revealDelay(i)}
                className="grid gap-12 border-t border-ink px-[28px] py-24 first:border-t-0 lg:grid-cols-[minmax(0,520px)_minmax(320px,1fr)] lg:gap-0"
              >
                <h3 className="type-title lg:pr-40">{reality}</h3>
                <p className="type-body flex gap-12 text-muted">
                  <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} className="mt-4 shrink-0 text-ember-text" />
                  {build}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
