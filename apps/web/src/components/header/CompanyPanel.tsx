import { Building2, ChartColumn, Handshake } from 'lucide-react'

import { Button } from '@/components/button/Button'
import { companyMenu as m } from '@/content/navigation'
import { MenuColumn, MenuHeading } from './menu-parts'

/** Company mega menu — Figma "Header — Company mega menu (open state)". Copy from About, Dedicated teams, Contact. */
export function CompanyPanel() {
  return (
    <div className="grid grid-cols-4 gap-32">
      <MenuColumn
        icon={Building2}
        heading={m.about.heading}
        href={m.about.href}
        links={m.about.links}
      />
      <MenuColumn icon={Handshake} heading={m.work.heading} links={m.work.links} />
      <div className="flex flex-col gap-[2px]">
        <MenuHeading icon={ChartColumn} label={m.numbers.heading} />
        <dl className="grid grid-cols-2 gap-x-16 gap-y-20 pt-[7px]">
          {m.numbers.items.map((n) => (
            <div key={n.label} className="flex flex-col-reverse gap-4">
              <dt className="type-body-s text-muted">{n.label}</dt>
              <dd className="type-h3 m-0">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="on-dark flex flex-col gap-12 rounded-md bg-ink p-24 text-white">
        <p className="type-label text-lime uppercase">{m.cta.eyebrow}</p>
        <p className="type-title">{m.cta.title}</p>
        <span className="grow" />
        <Button href={m.cta.button.href} variant="lime" className="self-start">
          {m.cta.button.label}
        </Button>
      </div>
    </div>
  )
}
