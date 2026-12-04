import {
  ChartColumn,
  ClipboardCheck,
  CodeXml,
  FolderGit2,
  Gauge,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { EngineHub, StandardIcon } from '@/content/engine-hubs'

const icons: Record<StandardIcon, LucideIcon> = {
  users: Users,
  check: ClipboardCheck,
  shield: ShieldCheck,
  chart: ChartColumn,
  code: CodeXml,
  handover: FolderGit2,
  target: Target,
  gauge: Gauge,
}

/** Figma: "<section> Guardrails — how we ship AI safely" — becomes each engine's quality standard (dev note 03). */
export function Standards({ standards }: { standards: EngineHub['standards'] }) {
  return (
    <section aria-labelledby="standards-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:flex-row lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:w-[460px] lg:shrink-0">
          <Eyebrow tone="ember">{standards.eyebrow}</Eyebrow>
          <h2 id="standards-title" className="type-mobile-h2 lg:type-h2">
            {standards.title}
          </h2>
          <p className="type-body-l text-muted">{standards.intro}</p>
        </div>
        <ul className="grid flex-1 gap-24 sm:grid-cols-2">
          {standards.items.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li
                key={s.title}
                data-reveal
                style={revealDelay(i + 1)}
                className="flex flex-col gap-12 rounded-md bg-paper p-[28px]"
              >
                <span className="mb-16 grid size-44 place-items-center rounded-sm bg-white">
                  <Icon aria-hidden="true" size={22} strokeWidth={2} />
                </span>
                <h3 className="type-title">{s.title}</h3>
                <p className="type-body-s text-muted">{s.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
