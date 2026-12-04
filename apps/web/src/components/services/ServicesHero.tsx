import { ArrowUpRight } from 'lucide-react'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Eyebrow } from '@/components/section/Eyebrow'
import { getCatalogue } from '@/lib/services'
import { hero } from '@/content/services-page'
import { engineIcons } from './engine-icons'

/** Figma: "<section> Services hero + engine jump links" (69:4288). Jump cards are in-page anchors. */
export async function ServicesHero() {
  const engines = await getCatalogue()
  return (
    <section aria-labelledby="services-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-40 pt-40 pb-64 lg:gap-56">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
          ]}
        />
        <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-80">
          <div className="flex min-w-0 flex-col gap-24 lg:flex-[0_1_880px]">
            <Eyebrow tone="lime">{hero.eyebrow}</Eyebrow>
            <h1 id="services-title" className="type-mobile-display lg:type-display">
              {hero.title}
            </h1>
          </div>
          <p className="type-body-l text-paper-muted lg:mb-24 lg:min-w-[240px] lg:flex-[0_1_384px]">
            {hero.intro}
          </p>
        </div>
        <nav aria-label="Jump to an engine">
          <ul className="grid gap-16 sm:grid-cols-2 lg:grid-cols-4">
            {engines.map((e) => {
              const Icon = engineIcons[e.key]
              return (
                <li key={e.key}>
                  <a
                    href={`#${e.key}`}
                    className="group flex h-full flex-col gap-20 rounded-md border border-white/20 bg-ink2 p-24
                      transition-colors duration-[var(--duration-fast)] ease-standard hover:border-lime"
                  >
                    <span className="flex items-center justify-between">
                      <span className="type-label flex items-center gap-[10px] text-white">
                        <Icon aria-hidden="true" size={20} strokeWidth={2} className="text-lime" />
                        {e.num} · {e.name.toUpperCase()}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        strokeWidth={2}
                        className="rotate-90 text-paper-muted transition-colors duration-[var(--duration-fast)] group-hover:text-lime"
                      />
                    </span>
                    <span className="type-body text-paper-muted">{e.summary}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </section>
  )
}
