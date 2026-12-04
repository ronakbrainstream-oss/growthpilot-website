import { BookOpen, FileDown, Newspaper } from 'lucide-react'

import { resourcesMenu as m } from '@/content/navigation'
import { MenuBottomBar, MenuColumn, MenuFeatureCard } from './menu-parts'

/** Resources mega menu — Figma "Header — Resources mega menu (open state)". Content from the Insights listing. */
export function ResourcesPanel() {
  return (
    <>
      <div className="grid grid-cols-4 gap-32">
        <MenuColumn
          icon={BookOpen}
          heading={m.topics.heading}
          href={m.topics.href}
          links={m.topics.links}
        />
        <MenuColumn icon={FileDown} heading={m.playbooks.heading} links={m.playbooks.links} />
        <MenuColumn icon={Newspaper} heading={m.latest.heading} links={m.latest.links} />
        <MenuFeatureCard {...m.featured} />
      </div>
      <MenuBottomBar {...m.bottom} />
    </>
  )
}
