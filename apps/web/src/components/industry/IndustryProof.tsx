import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { IndustryDetail } from '@/content/industries'

/**
 * Figma: "<section> Proof — Northpeak Realty case (DUMMY)" (63:5359) — problem / approach / result, four metrics and
 * the client quote. Only rendered when the industry has a case with approved numbers.
 */
export function IndustryProof({ proof }: { proof: NonNullable<IndustryDetail['proof']> }) {
  const story = [
    { label: 'Problem', text: proof.problem },
    { label: 'Approach', text: proof.approach },
    { label: 'Result', text: proof.result },
  ]
  return (
    <section aria-labelledby="proof-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead id="proof-title" eyebrow="Case study" title={proof.title} dark />
        <dl className="grid gap-24 lg:grid-cols-3 lg:gap-0">
          {story.map((s, i) => (
            <div key={s.label} data-reveal style={revealDelay(i)} className="flex flex-col gap-[10px] border-t border-white pt-24 lg:pr-32">
              <dt className="type-label text-lime">{s.label}</dt>
              <dd className="type-title m-0">{s.text}</dd>
            </div>
          ))}
        </dl>
        <dl data-reveal className="grid grid-cols-2 gap-y-24 lg:grid-cols-4 lg:gap-y-0">
          {proof.metrics.map((m, i) => (
            <div key={m.label} className={`flex flex-col-reverse gap-4 pr-32 ${i > 0 ? 'lg:border-l lg:border-white lg:pl-32' : ''}`}>
              <dt className="type-body-s text-paper-muted">{m.label}</dt>
              <dd className="type-mobile-h2 lg:type-h2 m-0">{m.value}</dd>
            </div>
          ))}
        </dl>
        <figure data-reveal className="flex flex-col gap-12 border-t border-white pt-[28px] lg:flex-row lg:items-center lg:justify-between lg:gap-24">
          <blockquote className="type-title">{proof.quote}</blockquote>
          <figcaption className="type-body-s shrink-0 text-paper-muted">{proof.author}</figcaption>
        </figure>
      </div>
    </section>
  )
}
