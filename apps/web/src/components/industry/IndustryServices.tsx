import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { SectionHead } from '@/components/section/SectionHead'
import { serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import type { IndustryDetail } from '@/content/industries'

/** Figma: "<section> Services used in real estate" (63:5505) — five service links in one outlined grid (nav). */
export async function IndustryServices({ data }: { data: IndustryDetail['services'] }) {
  const engines = await getCatalogue()
  const links = data.links.flatMap((l) => {
    const engine = engines.find((e) => e.key === l.engine)
    const service = engine?.services.find((s) => s.slug === l.slug)
    return engine && service ? [{ engine, service }] : []
  })
  return (
    <section aria-labelledby="services-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[128px]">
        <SectionHead id="services-title" eyebrow="Services" eyebrowTone="ember" title={data.title} />
        <nav data-reveal aria-labelledby="services-title">
          <ul className="grid overflow-hidden rounded-md border border-ink sm:grid-cols-2 lg:grid-cols-5">
            {links.map(({ engine, service }, i) => (
              <li key={service.slug} className={`border-ink ${i > 0 ? 'border-t sm:border-t-0 lg:border-l' : ''}`}>
                <Link
                  href={serviceHref(engine.key, service.slug)}
                  className="group flex h-full flex-col gap-[10px] p-24 transition-colors duration-[var(--duration-fast)] hover:bg-paper"
                >
                  <span className="flex items-center justify-between">
                    <span className="type-label text-ember-text">{engine.name}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      strokeWidth={2}
                      className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    />
                  </span>
                  <span className="type-ui">{service.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
