import { ShieldCheck } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { Solution } from '@/content/solutions'

/** Figma: "<section> Patient data & consent" (70:9690) — four ruled points with a shield icon. LEGAL REVIEW before launch. */
export function DataConsent({ data }: { data: Solution['data'] }) {
  return (
    <section aria-labelledby="data-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96">
        <SectionHead id="data-title" eyebrow={data.eyebrow} eyebrowTone="lime" title={data.title} titleWidth={880} dark />
        <ul className="grid border-t border-white sm:grid-cols-2 lg:grid-cols-4">
          {data.points.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={revealDelay(i)}
              className={`flex flex-col gap-12 pt-24 pb-8 lg:pr-24 ${i > 0 ? 'lg:border-l lg:border-white lg:pl-24' : ''}`}
            >
              <ShieldCheck aria-hidden="true" size={24} strokeWidth={2} className="text-lime" />
              <h3 className="type-title">{p.title}</h3>
              <p className="type-body text-paper-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
