import type { CSSProperties } from 'react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { vetting } from '@/content/dedicated-teams'

/**
 * Figma: "<section> How we vet — published funnel" (71:10133) — five stages as narrowing bars (count + stage name),
 * description to the right. Bar widths are a share of the 1344 content width, as in Figma; the last bar is lime.
 */
export function Vetting() {
  const last = vetting.stages.length - 1
  return (
    <section aria-labelledby="vetting-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="vetting-title" eyebrow={vetting.eyebrow} title={vetting.title} intro={vetting.intro} titleWidth={880} dark />
        <ol className="flex flex-col gap-8">
          {vetting.stages.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={revealDelay(i)}
              className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-24"
            >
              <span
                className={`flex shrink-0 items-center gap-16 rounded-sm px-20 py-[18px] lg:w-[var(--bar)] ${
                  i === last ? 'bg-lime text-ink' : 'border border-white bg-ink2'
                }`}
                style={{ '--bar': `${(s.width / 1344) * 100}%` } as CSSProperties}
              >
                <span className="type-h3">{s.count}</span>
                <span className="type-ui">{s.name}</span>
              </span>
              <span className="type-body-s text-paper-muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
