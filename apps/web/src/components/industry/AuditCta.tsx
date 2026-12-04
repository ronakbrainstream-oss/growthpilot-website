import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { IndustryDetail } from '@/content/industries'

/** Figma: "<section> Final CTA — industry specific" (63:5573) — free audit offer left, what you send / get / cost right. */
export function AuditCta({ cta }: { cta: IndustryDetail['cta'] }) {
  return (
    <section aria-labelledby="audit-title" className="on-dark bg-ink text-white">
      <div className="container-site grid items-center gap-48 py-96 lg:grid-cols-[minmax(0,720px)_minmax(320px,1fr)] lg:gap-96 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-20">
          <Eyebrow tone="lime">{cta.eyebrow}</Eyebrow>
          <h2 id="audit-title" className="type-mobile-h2 lg:type-h2">
            {cta.title}
          </h2>
          <p className="type-body-l text-paper-muted">{cta.intro}</p>
          <div className="flex flex-wrap items-center gap-24">
            <Button href={cta.primary.href} variant="lime">
              {cta.primary.label}
            </Button>
            <TextLink href="/contact#book" tone="plainDark">
              or book a 15-min call
            </TextLink>
          </div>
        </div>
        <dl data-reveal style={revealDelay(1)}>
          {cta.send.map((s) => (
            <div key={s.label} className="flex gap-16 border-t border-white py-[18px]">
              <dt className="type-label w-80 shrink-0 text-lime">{s.label}</dt>
              <dd className="type-body m-0">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
