import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { hub } from '@/content/industries'

/** Figma: "<section> Fit by company size" (70:9057) — owner-led · mid-market · multi-site, in one white card. DUMMY details. */
export function CompanySizes() {
  const s = hub.sizes
  return (
    <section aria-labelledby="sizes-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead id="sizes-title" eyebrow={s.eyebrow} eyebrowTone="ember" title={s.title} />
        <ul className="grid overflow-hidden rounded-md bg-white lg:grid-cols-3">
          {s.items.map((it, i) => (
            <li
              key={it.name}
              data-reveal
              style={revealDelay(i)}
              className={`flex flex-col gap-[14px] p-32 ${i > 0 ? 'border-t border-ink lg:border-t-0 lg:border-l' : ''}`}
            >
              <p className="type-label text-ember-text">{it.name}</p>
              <h3 className="type-h3">{it.size}</h3>
              <p className="type-body text-muted">{it.text}</p>
              <dl className="flex flex-col gap-16">
                {[
                  { label: 'Typical first step', value: it.firstStep },
                  { label: 'Timeline', value: it.timeline },
                  { label: 'Usual model', value: it.model },
                ].map((r) => (
                  <div key={r.label} className="flex flex-col gap-4 border-t border-ink pt-12">
                    <dt className="type-label text-muted">{r.label}</dt>
                    <dd className="type-body-s m-0">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
