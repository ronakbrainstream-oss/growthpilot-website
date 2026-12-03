import {
  Blocks,
  ChartColumnBig,
  ClipboardList,
  CodeXml,
  MessagesSquare,
  PhoneCall,
  Rocket,
  Search,
  ShieldCheck,
  Target,
  type LucideIcon,
} from 'lucide-react'

import { AnswerBlock } from '@/components/aeo/AnswerBlock'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { serviceDetailMeta, type DeliverableIcon, type ServiceDetail } from '@/content/service-details'

const icons: Record<DeliverableIcon, LucideIcon> = {
  target: Target,
  support: MessagesSquare,
  phone: PhoneCall,
  clipboard: ClipboardList,
  blocks: Blocks,
  shield: ShieldCheck,
  code: CodeXml,
  chart: ChartColumnBig,
  rocket: Rocket,
  search: Search,
}

/** Figma: "<section> What we build (deliverables)" (26:4147) — Quick answer (AEO), section header, 3 × 2 deliverable cards. */
export function Deliverables({ detail }: { detail: ServiceDetail }) {
  const { quickAnswer, deliverables } = detail
  return (
    <section aria-labelledby="build-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:gap-72 lg:py-[112px]">
        <AnswerBlock {...quickAnswer} {...serviceDetailMeta} tag="Quick answer" />
        <SectionHead
          id="build-title"
          eyebrow="01 — What we build"
          title={deliverables.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{deliverables.intro}</p>}
        />
        <ul className="grid gap-16 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((d, i) => {
            const Icon = icons[d.icon]
            return (
              <li
                key={d.title}
                data-reveal
                style={revealDelay(i)}
                className="flex flex-col gap-16 rounded-md border border-ink bg-white p-[28px]"
              >
                <span className="grid size-44 place-items-center rounded-md bg-ink text-lime">
                  <Icon aria-hidden="true" size={22} strokeWidth={2} />
                </span>
                <h3 className="type-title">{d.title}</h3>
                <p className="type-body-s text-muted">{d.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
