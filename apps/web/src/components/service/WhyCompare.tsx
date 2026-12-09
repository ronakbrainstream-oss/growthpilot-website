import {
  Blocks,
  ChartColumnBig,
  Check,
  Clock,
  CodeXml,
  ShieldCheck,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '@/components/button/Button'
import { SectionHead } from '@/components/section/SectionHead'
import { whyGrowthpilot } from '@/content/service-details'

const rowIcons: Record<(typeof whyGrowthpilot.rows)[number]['icon'], LucideIcon> = {
  users: Users,
  blocks: Blocks,
  code: CodeXml,
  shield: ShieldCheck,
  chart: ChartColumnBig,
  clock: Clock,
}

/**
 * Figma: "<section> Why growthpilot (why choose us)" (26:6260) — three columns: criteria · typical agency (white card) ·
 * growthpilot (ink card, 16px taller top and bottom, with CTA). One ARIA table on a CSS grid, so rows stay aligned;
 * the two cards are background layers spanning every row.
 */
/** showRating=false hides the rating line (pages without real proof). */
export function WhyCompare({ showRating = true }: { showRating?: boolean } = {}) {
  const w = whyGrowthpilot
  const foot = { gridRow: 8 }
  const cell = 'relative flex items-center gap-[14px] border-t px-[28px]'
  return (
    <section aria-labelledby="why-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[112px]">
        <SectionHead
          id="why-title"
          eyebrow="05 — Why growthpilot"
          title={w.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{w.intro}</p>}
        />

        <div data-reveal className="overflow-x-auto py-16">
          <div
            role="table"
            aria-label="How a typical agency compares with growthpilot.ai"
            className="relative grid min-w-[960px] grid-cols-[340px_1fr_1fr] grid-rows-[104px_repeat(6,84px)_112px] gap-x-16"
          >
            <span aria-hidden="true" className="col-start-2 row-span-full row-start-1 rounded-md bg-white" />
            <span aria-hidden="true" className="col-start-3 row-span-full row-start-1 -my-16 rounded-md bg-ink" />

            <div role="row" className="contents">
              <span role="columnheader" className="col-start-1 row-start-1">
                <span className="sr-only">Topic</span>
              </span>
              <span role="columnheader" className="relative col-start-2 row-start-1 flex flex-col justify-center gap-4 px-[28px]">
                <span className="type-label text-muted">Typical agency</span>
                <span className="type-title text-muted">What you usually get</span>
              </span>
              <span
                role="columnheader"
                className="on-dark relative col-start-3 row-start-1 flex flex-col justify-center gap-4 px-[28px] text-white"
              >
                <span className="flex items-center gap-8">
                  <span className="type-label text-lime">growthpilot</span>
                  <span className="type-label rounded-pill bg-lime px-[10px] py-4 text-ink">Your team</span>
                </span>
                <span className="type-title">What you get with us</span>
              </span>
            </div>

            {w.rows.map((r, i) => {
              const row = { gridRow: i + 2 }
              const Icon = rowIcons[r.icon]
              return (
                <div role="row" key={r.topic} className="contents">
                  <span role="rowheader" className={`${cell} type-ui col-start-1 border-ink`} style={row}>
                    <span className="grid size-40 shrink-0 place-items-center rounded-md bg-white">
                      <Icon aria-hidden="true" size={20} strokeWidth={2} />
                    </span>
                    {r.topic}
                  </span>
                  <span role="cell" className={`${cell} type-body col-start-2 border-ink text-muted`} style={row}>
                    <span
                      aria-hidden="true"
                      className="grid size-24 shrink-0 place-items-center rounded-full border border-ember-text text-ember-text"
                    >
                      <X size={14} strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="sr-only">Typical agency: </span>
                      {r.typical}
                    </span>
                  </span>
                  <span role="cell" className={`${cell} type-body col-start-3 border-white text-white`} style={row}>
                    <span aria-hidden="true" className="grid size-24 shrink-0 place-items-center rounded-full bg-lime text-ink">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="sr-only">growthpilot.ai: </span>
                      {r.us}
                    </span>
                  </span>
                </div>
              )
            })}

            <div role="row" className="contents">
              <span role="cell" className={`${cell} col-start-1 border-ink`} style={foot}>
                {showRating && (
                  <span className="flex flex-col gap-[2px]">
                    <span className="type-ui">{w.rating.score}</span>
                    <span className="type-body-s text-muted">{w.rating.detail}</span>
                  </span>
                )}
              </span>
              <span role="cell" className={`${cell} col-start-2 border-ink`} style={foot} />
              <span role="cell" className={`${cell} on-dark col-start-3 border-white`} style={foot}>
                <Button href="/contact#book" variant="lime">
                  Book a free 15-min call
                </Button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
