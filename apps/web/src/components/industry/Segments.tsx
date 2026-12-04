import {
  Blocks,
  Building2,
  Briefcase,
  ChartColumnBig,
  CodeXml,
  Factory,
  GraduationCap,
  Handshake,
  KeyRound,
  Stethoscope,
  Store,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { IndustryDetail, SegmentIcon } from '@/content/industries'

const icons: Record<SegmentIcon, LucideIcon> = {
  handshake: Handshake,
  building: Building2,
  key: KeyRound,
  chart: ChartColumnBig,
  users: Users,
  store: Store,
  clinic: Stethoscope,
  school: GraduationCap,
  factory: Factory,
  briefcase: Briefcase,
  truck: Truck,
  code: CodeXml,
  blocks: Blocks,
}

/** Figma: "<section> Who we work with — segments" (63:5316) — four segment cards with the services each one uses. */
export function Segments({ data }: { data: IndustryDetail['segments'] }) {
  return (
    <section aria-labelledby="segments-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead id="segments-title" eyebrow="Who we work with" eyebrowTone="ember" title={data.title} />
        <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-4">
          {data.items.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.name} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 rounded-md bg-white p-24">
                <span className="grid size-40 place-items-center rounded-sm bg-ink text-lime">
                  <Icon aria-hidden="true" size={20} strokeWidth={2} />
                </span>
                <h3 className="type-title">{s.name}</h3>
                <p className="type-body-s text-muted">{s.text}</p>
                <p className="type-label mt-auto normal-case text-ember-text">{s.services}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
