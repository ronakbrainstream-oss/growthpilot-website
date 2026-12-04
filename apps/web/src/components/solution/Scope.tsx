import { Check, Plus, X } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { Solution } from '@/content/solutions'

/** Figma: "<section> What you get — fixed scope" (70:9510) — included (ink card), optional add-ons, not included. */
export function Scope({ data }: { data: Solution['scope'] }) {
  const cols = [
    { title: 'Included', items: data.included, Icon: Check, card: 'on-dark bg-ink text-white', icon: 'text-lime' },
    { title: 'Optional add-ons', items: data.addOns, Icon: Plus, card: 'bg-white', icon: 'text-ink' },
    { title: 'Not included', items: data.notIncluded, Icon: X, card: 'bg-white', icon: 'text-ember-text' },
  ]
  return (
    <section aria-labelledby="scope-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="scope-title" eyebrow="What you get" eyebrowTone="ember" title="Fixed scope. No surprises." intro={data.intro} titleWidth={880} />
        <div className="grid items-start gap-24 lg:grid-cols-3">
          {cols.map(({ title, items, Icon, card, icon }, i) => (
            <div key={title} data-reveal style={revealDelay(i)} className={`flex flex-col gap-20 rounded-md p-32 ${card}`}>
              <h3 className="type-label">{title}</h3>
              <ul className="flex flex-col gap-12">
                {items.map((it) => (
                  <li key={it} className="type-body flex gap-12">
                    <Icon aria-hidden="true" size={20} strokeWidth={2.5} className={`mt-[2px] shrink-0 ${icon}`} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
