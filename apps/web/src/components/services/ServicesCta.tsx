import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { cta } from '@/content/services-page'

/** Figma: "<section> Services CTA" (69:4796). */
export function ServicesCta() {
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-32 py-96 lg:flex-row lg:items-center lg:justify-between lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[847px]">
          <h2 id="cta-title" className="type-mobile-h2 lg:type-h2">
            {cta.title}
          </h2>
          <p className="type-body-l text-paper-muted">{cta.intro}</p>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex flex-wrap gap-12">
          <Button href={cta.primary.href} variant="lime">
            {cta.primary.label}
          </Button>
          <Button href={cta.secondary.href} variant="ghostOnDark">
            {cta.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
