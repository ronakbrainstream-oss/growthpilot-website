import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'

export type CtaLink = { label: string; href: string }

type CtaBandProps = {
  id: string
  title: string
  intro: string
  primary: CtaLink
  secondary?: CtaLink
  /** Copy column max width in px (Figma: 734–847). */
  copyWidth?: number
}

/**
 * Figma: the dark closing CTA used on Dedicated teams (71:10395), Industries hub "Not listed?" (70:9101),
 * Solution detail (70:9732) and Work listing (69:3763) — H2 + intro left, lime + ghost buttons right.
 */
export function CtaBand({ id, title, intro, primary, secondary, copyWidth = 847 }: CtaBandProps) {
  return (
    <section aria-labelledby={id} className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-32 py-96 lg:flex-row lg:items-center lg:justify-between lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16" style={{ maxWidth: copyWidth }}>
          <h2 id={id} className="type-mobile-h2 lg:type-h2">
            {title}
          </h2>
          <p className="type-body-l text-paper-muted">{intro}</p>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex shrink-0 flex-wrap gap-12">
          <Button href={primary.href} variant="lime">
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="ghostOnDark">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
