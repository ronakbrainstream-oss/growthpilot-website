import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { serviceHref, type Engine } from '@/content/service-catalogue'
import type { EngineHub } from '@/content/engine-hubs'

/**
 * Figma: "<section> The 10 Automate services (grouped)" — a real table: name, what it does, first version, you get.
 * Each row links to the Service detail page; names come from the catalogue so they match the mega menu.
 */
export function ServiceTable({ engine, services }: { engine: Engine; services: EngineHub['services'] }) {
  const nameOf = Object.fromEntries(engine.services.map((s) => [s.slug, s.name]))
  return (
    <section aria-labelledby="services-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[880px]">
          <Eyebrow tone="ember">{services.eyebrow}</Eyebrow>
          <h2 id="services-title" className="type-mobile-h2 lg:type-h2">
            {services.title}
          </h2>
          <p className="type-body-l text-muted">
            Each service shows how long a first version usually takes and what you get at the end.
          </p>
        </div>

        <div data-reveal style={revealDelay(1)} className="relative overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <caption className="sr-only">
              {engine.name} services: what each does, how long a first version takes and what you get
            </caption>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="type-label w-[444px] pr-24 pb-12 font-medium text-muted uppercase">
                  Service
                </th>
                <th scope="col" className="type-label w-[438px] pr-24 pb-12 font-medium text-muted uppercase">
                  What it does
                </th>
                <th scope="col" className="type-label w-[174px] pr-24 pb-12 font-medium text-muted uppercase">
                  First version
                </th>
                <th scope="col" className="type-label pb-12 font-medium text-muted uppercase">
                  You get
                </th>
                <td className="w-[24px] pb-12" />
              </tr>
            </thead>
            {services.groups.map((g) => (
              <tbody key={g.name}>
                <tr>
                  <th scope="colgroup" colSpan={5} className="type-label pt-[28px] pb-8 font-medium text-ember-text uppercase">
                    {g.name}
                  </th>
                </tr>
                {g.items.map((s) => {
                  const href = serviceHref(engine.key, s.slug)
                  return (
                    <tr key={s.slug} className="group relative border-b border-ink">
                      <th scope="row" className="py-[18px] pr-24 align-middle font-medium">
                        <span className="flex flex-wrap items-center gap-[10px]">
                          {/* Stretched link: the whole row is clickable, the name is the accessible label. */}
                          <Link
                            href={href}
                            className="type-title underline-offset-4 group-hover:underline after:absolute after:inset-0"
                          >
                            {nameOf[s.slug]}
                          </Link>
                          {s.mostAsked && (
                            <span className="type-label rounded-pill bg-lime px-8 py-[3px] text-ink uppercase">
                              Most asked
                            </span>
                          )}
                        </span>
                      </th>
                      <td className="type-body py-[18px] pr-24 align-middle text-muted">{s.does}</td>
                      <td className="type-ui py-[18px] pr-24 align-middle">{s.firstVersion}</td>
                      <td className="type-body-s py-[18px] pr-16 align-middle">{s.youGet}</td>
                      <td className="py-[18px] align-middle">
                        <ArrowUpRight
                          aria-hidden="true"
                          size={18}
                          strokeWidth={2}
                          className="transition-transform duration-[var(--duration-fast)] ease-standard group-hover:translate-x-2 group-hover:-translate-y-2"
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  )
}
