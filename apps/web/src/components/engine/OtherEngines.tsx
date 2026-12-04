import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { engineHref, type Engine } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import type { EngineHub } from '@/content/engine-hubs'
import { engineSections } from '@/content/services-page'

/** Figma: "<section> Other engines + CTA" — links to the other three hubs, then the final call to action. */
export async function OtherEngines({ engine, hub }: { engine: Engine; hub: EngineHub }) {
  const engines = await getCatalogue()
  const others = engines.filter((e) => e.key !== engine.key)
  return (
    <section aria-labelledby="engine-cta-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-64 pt-96 pb-96 lg:pb-[112px]">
        <nav aria-label="Other engines">
          <ul className="grid gap-16 lg:grid-cols-3">
            {others.map((e, i) => (
              <li key={e.key} data-reveal style={revealDelay(i)}>
                <Link
                  href={engineHref(e.key)}
                  className="group flex items-center justify-between gap-16 rounded-md border border-white/20 p-24
                    transition-colors duration-[var(--duration-fast)] ease-standard hover:border-lime"
                >
                  <span className="flex flex-col gap-[6px]">
                    <span className="type-label text-lime">
                      {e.num} · {e.name.toUpperCase()}
                    </span>
                    <span className="type-body">{engineSections[e.key].title}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={2}
                    className="shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-4"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-32 border-t border-white/20 pt-48 lg:flex-row lg:items-center lg:justify-between lg:gap-80">
          <div data-reveal className="flex flex-col gap-12 lg:max-w-[752px] lg:flex-1">
            <h2 id="engine-cta-title" className="type-mobile-h2 lg:type-h2">
              {hub.cta.title}
            </h2>
            <p className="type-body-l text-paper-muted">{hub.cta.intro}</p>
          </div>
          <div data-reveal style={revealDelay(1)} className="flex flex-wrap gap-12 lg:shrink-0 lg:flex-nowrap">
            <Button href="/contact#book" variant="lime">
              Book a 15-min call
            </Button>
            <Button href={hub.secondaryCta.href} variant="ghostOnDark">
              {hub.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
