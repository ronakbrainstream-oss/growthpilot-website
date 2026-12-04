import { Users } from 'lucide-react'
import Link from 'next/link'

import { engineIcons } from '@/components/services/engine-icons'
import { servicesMenu } from '@/content/navigation'
import { engineHref, serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { MenuBottomBar, MenuColumn } from './menu-parts'

/** Services mega menu — Figma "Header — Services mega menu (open state)" (7:2123). Names from the service catalogue. */
export async function ServicesPanel() {
  const engines = await getCatalogue()
  return (
    <>
      <div className="grid grid-cols-4 gap-32">
        {servicesMenu.columns.map((col) => {
          const engine = engines.find((e) => e.key === col.engine)!
          return (
            <MenuColumn
              key={col.engine}
              icon={engineIcons[engine.key]}
              heading={col.heading}
              href={engineHref(engine.key)}
              links={engine.services.map((s) => ({
                label: s.name,
                href: serviceHref(engine.key, s.slug),
                tag: s.trending ? 'Trending' : undefined,
              }))}
            />
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-24 gap-y-8 border-t border-ink/12 pt-20">
        <p className="type-label flex items-center gap-8 text-muted uppercase">
          <Users aria-hidden="true" size={18} strokeWidth={2} />
          {servicesMenu.teams.label}
        </p>
        <ul className="contents">
          {servicesMenu.teams.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="type-ui underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <MenuBottomBar
        tag="Case study"
        text={servicesMenu.featured.text}
        link={{ label: 'Read', href: servicesMenu.featured.href, srLabel: 'the case study' }}
        all={servicesMenu.all}
      />
    </>
  )
}
