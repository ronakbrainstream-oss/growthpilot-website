import { Bot, ChartColumn, Search } from 'lucide-react'

import { industriesMenu } from '@/content/navigation'
import { MenuBottomBar, MenuColumn, MenuFeatureCard } from './menu-parts'

const icons = { chart: ChartColumn, search: Search, bot: Bot }

/** Industries mega menu — Figma "Header — Industries mega menu (open state)" (19:4527). */
export function IndustriesPanel() {
  return (
    <>
      <div className="grid grid-cols-4 gap-32">
        {industriesMenu.columns.map((col) => (
          <MenuColumn
            key={col.heading}
            icon={icons[col.icon]}
            heading={col.heading}
            links={col.links}
          />
        ))}
        <MenuFeatureCard {...industriesMenu.featured} />
      </div>
      <MenuBottomBar {...industriesMenu.bottom} />
    </>
  )
}
