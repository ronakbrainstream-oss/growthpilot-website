import {
  Bot,
  ChartColumnBig,
  CodeXml,
  Megaphone,
  Rocket,
  Search,
  Settings,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

import { Chip } from '@/components/chip/Chip'
import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { system, type EngineIcon } from '@/content/home'

const engineIcons: Record<EngineIcon, LucideIcon> = {
  build: CodeXml,
  grow: Megaphone,
  automate: Bot,
  scale: ChartColumnBig,
}
const stepIcons: Record<(typeof system.rollout.steps)[number]['icon'], LucideIcon> = {
  search: Search,
  settings: Settings,
  rocket: Rocket,
  trending: TrendingUp,
}

/** Figma: "<section> Services — The GrowthPilot System" (17:2226) — 4 engine cards + "How it rolls out" strip. */
export function EngineSystem() {
  const { rollout } = system
  return (
    <section
      id="system"
      aria-labelledby="system-title"
      className="scroll-mt-[96px] bg-white text-ink"
    >
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[112px]">
        <SectionHead
          id="system-title"
          eyebrow={system.eyebrow}
          title={system.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{system.intro}</p>}
        />

        <ul className="on-dark grid items-start gap-16 md:grid-cols-2 xl:grid-cols-4">
          {system.engines.map((e, i) => {
            const Icon = engineIcons[e.icon]
            return (
              <li key={e.verb} data-reveal style={revealDelay(i)} className="h-full">
                <div className="flex h-full flex-col gap-24 rounded-md bg-ink2 p-32 text-paper transition-transform duration-[var(--duration-base)] ease-standard hover:-translate-y-4">
                  <div className="flex items-center gap-12" aria-hidden="true">
                    <span className="grid size-40 place-items-center rounded-[10px] bg-ink">
                      <Icon size={24} strokeWidth={2} className="text-lime" />
                    </span>
                    <span
                      className={`type-label rounded-[6px] px-[10px] py-[6px] ${
                        'highlight' in e && e.highlight ? 'bg-lime text-ink' : 'border border-paper'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-paper" />
                    <span className="type-ui text-lime">{'loop' in e && e.loop ? '↺' : '→'}</span>
                  </div>
                  <div className="flex flex-col gap-24">
                    <h3 className="font-[family-name:var(--font-display)] text-[44px] leading-none font-semibold tracking-[-0.03em]">
                      {e.verb}
                    </h3>
                    <p className="type-label text-lime">{e.keyword}</p>
                    <p className="type-body-s text-paper-muted">{e.text}</p>
                  </div>
                  <ul
                    className="flex flex-wrap gap-8"
                    aria-label={`${e.verb.replace('.', '')} services`}
                  >
                    {e.chips.map((c) => (
                      <li key={c}>
                        <Chip>{c}</Chip>
                      </li>
                    ))}
                  </ul>
                  <TextLink href={e.link.href} tone="dark" className="mt-auto self-start">
                    {e.link.label}
                  </TextLink>
                </div>
              </li>
            )
          })}
        </ul>

        <div
          data-reveal
          className="on-dark flex flex-col gap-20 rounded-md bg-ink2 px-32 py-[28px] text-paper"
        >
          <div className="flex flex-wrap items-center justify-between gap-8">
            <h3 className="type-label text-lime">{rollout.label}</h3>
            <p className="type-body-s text-paper-muted">{rollout.summary}</p>
          </div>
          <ol className="grid gap-24 md:grid-cols-2 lg:flex lg:gap-12">
            {rollout.steps.map((s, i) => {
              const Icon = stepIcons[s.icon]
              return (
                <li key={s.title} className="flex gap-12 lg:flex-1">
                  <div className="flex flex-1 flex-col items-start gap-8">
                    <span
                      className={`type-label rounded-pill px-[10px] py-4 ${i === 0 ? 'bg-lime text-ink' : 'border border-paper'}`}
                    >
                      {s.when}
                    </span>
                    <p className="type-title flex items-center gap-8">
                      <Icon aria-hidden="true" size={20} strokeWidth={2} className="text-lime" />
                      {s.title}
                    </p>
                    <p className="type-body-s text-paper-muted">{s.text}</p>
                  </div>
                  {i < rollout.steps.length - 1 && (
                    <span aria-hidden="true" className="type-title hidden text-lime lg:block">
                      →
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        <TextLink href={system.link.href} className="self-start">
          {system.link.label}
        </TextLink>
      </div>
    </section>
  )
}
