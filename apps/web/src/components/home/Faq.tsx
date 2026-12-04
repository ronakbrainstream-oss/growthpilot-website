import { Button } from '@/components/button/Button'
import { FaqJsonLd, FaqList } from '@/components/faq/FaqList'
import { Eyebrow } from '@/components/section/Eyebrow'
import { revealDelay } from '@/components/motion/reveal'
import { faq } from '@/content/home'

/** Figma: "<section> FAQ (FAQPage schema)" (17:2349). */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:flex-row lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col items-start gap-24 lg:w-[440px] lg:shrink-0">
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="type-mobile-h2 lg:type-h2">
            {faq.title}
          </h2>
          <p className="type-body text-muted">{faq.intro}</p>
          <Button href={faq.cta.href} variant="ghost">
            {faq.cta.label}
          </Button>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex-1">
          <FaqList items={faq.items} />
        </div>
      </div>
      <FaqJsonLd items={faq.items} />
    </section>
  )
}
