import {
  ArrowUpRight,
  Blocks,
  Bot,
  ChartColumnBig,
  CodeXml,
  Megaphone,
  MessageCircle,
  PhoneCall,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { engineIcons } from '@/components/services/engine-icons'
import { serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { inSentence, type ServiceDetail } from '@/content/service-details'

type PillIcon = ServiceDetail['related']['combo']['pills'][number]['icon']
const pillIcons: Record<PillIcon, LucideIcon> = {
  bot: Bot,
  message: MessageCircle,
  blocks: Blocks,
  phone: PhoneCall,
  megaphone: Megaphone,
  code: CodeXml,
  chart: ChartColumnBig,
}
/** Figma uses a specific glyph on some related cards; everything else falls back to the engine icon. */
const serviceIcons: Record<string, LucideIcon> = {
  'voice-ai-agents': PhoneCall,
  'whatsapp-ai-chatbot': MessageCircle,
  'workflow-automation': Blocks,
  'performance-marketing': Megaphone,
}

/** Figma: "<section> Related services (internal links)" (26:4524) — combo banner, 4 related service cards, related guides. */
export async function RelatedServices({ related }: { related: ServiceDetail['related'] }) {
  const engines = await getCatalogue()
  const cards = related.services.flatMap((r) => {
    const engine = engines.find((e) => e.key === r.engine)
    const service = engine?.services.find((s) => s.slug === r.slug)
    return engine && service ? [{ ...r, engine, service }] : []
  })

  return (
    <section aria-labelledby="related-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-32 py-96">
        <SectionHead
          id="related-title"
          eyebrow="10 — Related services"
          title={related.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{related.intro}</p>}
        />

        <div
          data-reveal
          className="on-dark flex flex-col gap-24 rounded-md bg-ink px-24 py-32 text-white lg:flex-row lg:items-center lg:gap-32 lg:px-40"
        >
          <div className="flex flex-col gap-8 lg:max-w-[665px] lg:flex-1">
            <p className="type-label text-lime">Most chosen combo</p>
            <h3 className="type-h3">{related.combo.title}</h3>
            <p className="type-body text-paper-muted">{related.combo.text}</p>
          </div>
          <ul className="flex flex-wrap gap-8" aria-label="Included in the combo">
            {related.combo.pills.map((p) => {
              const Icon = pillIcons[p.icon]
              return (
                <li key={p.label} className="type-ui flex items-center gap-8 rounded-pill bg-ink2 px-[14px] py-[10px]">
                  <Icon aria-hidden="true" size={18} strokeWidth={2} className="text-lime" />
                  {p.label}
                </li>
              )
            })}
          </ul>
          <Button href="/contact?topic=combo#contact-form" variant="lime" className="self-start lg:self-auto">
            Plan my combo
          </Button>
        </div>

        <ul className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const Icon = serviceIcons[c.service.slug] ?? engineIcons[c.engine.key]
            return (
              <li key={c.service.slug} data-reveal style={revealDelay(i)}>
                <Link
                  href={serviceHref(c.engine.key, c.service.slug)}
                  className="group flex h-full flex-col gap-16 rounded-md bg-paper p-[28px] transition-colors duration-[var(--duration-fast)] ring-ink ring-inset hover:ring-1"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-48 place-items-center rounded-md bg-ink text-lime">
                      <Icon aria-hidden="true" size={24} strokeWidth={2} />
                    </span>
                    <span className="type-label rounded-pill border border-ink px-[10px] py-4 text-muted">
                      {c.engine.name}
                    </span>
                  </span>
                  <span className="flex flex-col gap-8">
                    <span className="type-title">{c.service.name}</span>
                    <span className="type-body-s text-muted">{c.text}</span>
                  </span>
                  <span className="type-ui mt-auto flex items-center gap-[6px] border-t border-ink pt-16">
                    Explore {inSentence(c.service.name)}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      strokeWidth={2}
                      className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        {related.guides.length > 0 && (
          <nav data-reveal aria-labelledby="guides-label" className="flex flex-col gap-16 lg:flex-row lg:items-center">
            <p id="guides-label" className="type-label shrink-0 text-muted">
              Related guides
            </p>
            <ul className="grid flex-1 gap-16 md:grid-cols-3">
              {related.guides.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex h-full items-center justify-between gap-12 rounded-md border border-ink px-[18px] py-[14px] transition-colors duration-[var(--duration-fast)] hover:bg-paper"
                  >
                    <span className="flex flex-col gap-[2px]">
                      <span className="type-label text-ember-text">{g.minutes} min read</span>
                      <span className="type-ui">{g.title}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}
