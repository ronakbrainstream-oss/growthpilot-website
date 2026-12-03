import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'

import { FaqJsonLd, FaqList, type FaqItem } from './FaqList'

type FaqSectionProps = {
  title: string
  items: FaqItem[]
  eyebrow?: string
  tone?: 'white' | 'paper'
  /** Dedicated teams draws a rule above the row (Figma 71:10372). */
  ruled?: boolean
}

/**
 * Figma: "<section> FAQ (FAQPage schema)" on Dedicated teams, Industries hub, Industry detail, Solution detail and
 * Work listing — eyebrow + H2 left (440), accordion right. Emits FAQPage JSON-LD for the same questions.
 */
export function FaqSection({ title, items, eyebrow = 'Questions', tone = 'white', ruled = false }: FaqSectionProps) {
  return (
    <section aria-labelledby="faq-title" className={`${tone === 'white' ? 'bg-white' : 'bg-paper'} text-ink`}>
      <div className={`container-site ${ruled ? 'pb-96 lg:pb-[112px]' : 'py-96 lg:py-[112px]'}`}>
        <div
          className={`flex flex-col gap-40 lg:flex-row lg:gap-80 ${ruled ? 'border-t border-ink pt-96 lg:pt-[112px]' : ''}`}
        >
          <div data-reveal className="flex flex-col gap-16 lg:w-[440px] lg:shrink-0">
            <Eyebrow tone="ember">{eyebrow}</Eyebrow>
            <h2 id="faq-title" className="type-mobile-h2 lg:type-h2">
              {title}
            </h2>
          </div>
          <div data-reveal style={revealDelay(1)} className="flex-1">
            <FaqList items={items} />
          </div>
        </div>
      </div>
      <FaqJsonLd items={items} />
    </section>
  )
}
