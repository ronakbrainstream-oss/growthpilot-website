import {
  Blocks,
  Bot,
  ChartColumnBig,
  ClipboardCheck,
  CodeXml,
  Smartphone,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { roles, type RoleIcon } from '@/content/dedicated-teams'

const icons: Record<RoleIcon, LucideIcon> = {
  bot: Bot,
  code: CodeXml,
  phone: Smartphone,
  blocks: Blocks,
  chart: ChartColumnBig,
  clipboard: ClipboardCheck,
  target: Target,
  users: Users,
}

/** Figma: "<section> Roles we staff" (71:10061) — head left (400), 4 × 2 role list right. */
export function Roles() {
  return (
    <section id="roles" aria-labelledby="roles-title" className="scroll-mt-[100px] bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:flex-row lg:gap-80">
        <div data-reveal className="flex flex-col gap-16 lg:w-[400px] lg:shrink-0">
          <Eyebrow tone="ember">{roles.eyebrow}</Eyebrow>
          <h2 id="roles-title" className="type-mobile-h2 lg:type-h2">
            {roles.title}
          </h2>
        </div>
        <ul className="grid flex-1 gap-x-4 md:grid-cols-2">
          {roles.items.map((r, i) => {
            const Icon = icons[r.icon]
            return (
              <li key={r.name} data-reveal style={revealDelay(i)} className="flex gap-[14px] border-b border-ink py-20 pr-16">
                <Icon aria-hidden="true" size={22} strokeWidth={2} className="mt-[6px] shrink-0" />
                <span className="flex flex-col gap-4">
                  <h3 className="type-title">{r.name}</h3>
                  <span className="type-body-s text-muted">{r.stack}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
