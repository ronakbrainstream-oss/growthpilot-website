import { Check, Rocket, TrendingUp, Users, type LucideIcon } from 'lucide-react'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { engagements, type ServiceDetail } from '@/content/service-details'

const icons: Record<(typeof engagements.models)[number]['icon'], LucideIcon> = {
  rocket: Rocket,
  trending: TrendingUp,
  users: Users,
}

/** Figma: "<section> Ways to work — engagement models" (26:4433) — 3 model cards (middle featured), cost drivers, CTA. */
export function Engagements({ cost }: { cost: ServiceDetail['cost'] }) {
  const e = engagements
  return (
    <section aria-labelledby="ways-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[112px]">
        <SectionHead
          id="ways-title"
          eyebrow="08 — Ways to work"
          title={e.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{e.intro}</p>}
        />

        <ul className="grid gap-16 lg:grid-cols-3">
          {e.models.map((m, i) => {
            const Icon = icons[m.icon]
            const featured = 'featured' in m && m.featured
            return (
              <li
                key={m.name}
                data-reveal
                style={revealDelay(i)}
                className={`flex flex-col gap-24 rounded-md p-40 ${
                  featured ? 'on-dark bg-ink text-white' : 'border border-ink bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-12">
                  <span
                    className={`grid size-48 place-items-center rounded-md ${featured ? 'bg-lime text-ink' : 'bg-paper'}`}
                  >
                    <Icon aria-hidden="true" size={24} strokeWidth={2} />
                  </span>
                  {'badge' in m && (
                    <span className="type-label rounded-pill bg-lime px-12 py-[6px] text-ink">{m.badge}</span>
                  )}
                </div>
                <div className="flex flex-col gap-8">
                  <p className={`type-label ${featured ? 'text-lime' : 'text-ember-text'}`}>{m.kicker}</p>
                  <h3 className="type-title">{m.name}</h3>
                  <p className={`type-body ${featured ? 'text-paper-muted' : 'text-muted'}`}>{m.text}</p>
                </div>
                <ul className={`flex flex-col gap-12 border-t pt-24 ${featured ? 'border-white' : 'border-ink'}`}>
                  {m.includes.map((inc) => (
                    <li key={inc} className="type-body-s flex items-center gap-12">
                      <span aria-hidden="true" className="grid size-24 shrink-0 place-items-center rounded-full bg-lime text-ink">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
                <p className={`type-label mt-auto normal-case ${featured ? 'text-paper-muted' : 'text-muted'}`}>{m.length}</p>
              </li>
            )
          })}
        </ul>

        <div data-reveal className="flex flex-col gap-20 rounded-md bg-paper px-24 py-32 lg:px-36">
          <div className="flex flex-wrap items-baseline gap-x-24 gap-y-4">
            <h3 className="type-title">{e.costTitle}</h3>
            <p className="type-body-s text-muted">{e.costIntro}</p>
          </div>
          <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
            {cost.drivers.map((d) => (
              <li key={d.title} className="flex flex-col gap-4 rounded-md bg-white p-16">
                <span className="type-ui">{d.title}</span>
                <span className="type-body-s text-muted">{d.text}</span>
              </li>
            ))}
          </ul>
          <p className="type-body-s text-muted">{cost.note}</p>
        </div>

        <div data-reveal className="flex flex-wrap items-center gap-24">
          <Button href={e.cta.href}>{e.cta.label}</Button>
          <p className="type-body text-muted">{e.cta.note}</p>
        </div>
      </div>
    </section>
  )
}
