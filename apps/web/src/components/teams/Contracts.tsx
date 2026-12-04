import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { contracts } from '@/content/dedicated-teams'

/** Figma: "<section> Contracts, IP & exit — written in" (71:10301) — four numbered contract terms. */
export function Contracts() {
  return (
    <section aria-labelledby="contracts-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead
          id="contracts-title"
          eyebrow={contracts.eyebrow}
          eyebrowTone="ember"
          title={contracts.title}
          intro={contracts.intro}
          titleWidth={880}
        />
        <ol className="grid items-start gap-24 md:grid-cols-2 lg:grid-cols-4">
          {contracts.terms.map((t, i) => (
            <li key={t.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 rounded-md bg-white p-[28px]">
              <span className="type-label text-ember-text">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="type-title">{t.title}</h3>
              <p className="type-body-s text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
