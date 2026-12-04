import { ShieldCheck } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { workingModel as w } from '@/content/dedicated-teams'

/**
 * Figma: "<section> Working model + time-zone overlap" (71:10262) — who owns what (you · us) and the working-hours
 * overlap of the India team with UAE, India and UK clients, plus the tools the team works in.
 */
export function WorkingModel() {
  const owners = [
    { label: 'You own', items: w.youOwn },
    { label: 'We own', items: w.weOwn },
  ]
  return (
    <section aria-labelledby="model-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="model-title" eyebrow={w.eyebrow} title={w.title} titleWidth={880} dark />
        <div className="grid items-start gap-24 lg:grid-cols-2">
          <div data-reveal className="grid rounded-md border border-white sm:grid-cols-2">
            {owners.map((o, i) => (
              <div key={o.label} className={`flex flex-col p-[28px] ${i > 0 ? 'border-t border-white sm:border-t-0 sm:border-l' : ''}`}>
                <h3 className="type-label text-lime">{o.label}</h3>
                <ul>
                  {o.items.map((item) => (
                    <li key={item} className="type-body-s flex items-center gap-[10px] border-b border-white py-[14px]">
                      <ShieldCheck aria-hidden="true" size={16} strokeWidth={2} className="shrink-0 text-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16 rounded-md bg-ink2 p-[28px]">
            <h3 className="type-label text-paper-muted">{w.overlapLabel}</h3>
            <ul className="flex flex-col gap-16">
              {w.overlap.map((o) => (
                <li key={o.market} className="flex flex-col gap-8">
                  <span className="flex justify-between gap-16">
                    <span className="type-ui">{o.market}</span>
                    <span className="type-body-s text-paper-muted">{o.text}</span>
                  </span>
                  <span aria-hidden="true" className="h-[10px] overflow-hidden rounded-pill bg-ink">
                    <span className="block h-full rounded-pill bg-lime" style={{ width: `${o.share * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-8 pt-8" aria-label="Works in your tools">
              {w.tools.map((t) => (
                <li key={t} className="type-body-s rounded-pill border border-white px-12 py-[6px]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
