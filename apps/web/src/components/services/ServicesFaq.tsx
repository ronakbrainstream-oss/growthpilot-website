import { FaqJsonLd, FaqList } from '@/components/faq/FaqList'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { faq } from '@/content/services-page'

/** Figma: "<section> FAQ — services (FAQPage schema)" (69:4769). */
export function ServicesFaq() {
  return (
    <section aria-labelledby="faq-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:flex-row lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:w-[440px] lg:shrink-0">
          <Eyebrow tone="ember">{faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="type-mobile-h2 lg:type-h2">
            {faq.title}
          </h2>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex-1">
          <FaqList items={faq.items} />
        </div>
      </div>
      <FaqJsonLd items={faq.items} />
    </section>
  )
}
