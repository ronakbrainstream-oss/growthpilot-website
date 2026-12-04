import { Button } from '@/components/button/Button'
import { FaqJsonLd, FaqList } from '@/components/faq/FaqList'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { ServiceDetail } from '@/content/service-details'

/** Figma: "<section> FAQ — AI agent development (FAQPage schema)" (26:4446) — head + Contact button left, accordion right. */
export function ServiceFaq({ faq }: { faq: ServiceDetail['faq'] }) {
  return (
    <section aria-labelledby="faq-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:flex-row lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col items-start gap-24 lg:w-[440px] lg:shrink-0">
          <Eyebrow>09 — FAQ</Eyebrow>
          <h2 id="faq-title" className="type-mobile-h2 lg:type-h2">
            {faq.title}
          </h2>
          <p className="type-body text-muted">Still unsure? Ask us anything in the form below.</p>
          <Button href="#consultation" variant="ghost">
            Contact us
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
