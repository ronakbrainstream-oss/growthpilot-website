import { Check } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { industries, type ServiceDetail } from '@/content/service-details'

/**
 * Figma: "<section> Use cases by industry (tabs)" (26:6204). Figma draws six cards (3 × 2), not tabs —
 * built as cards to match; every card links to its Industry detail page.
 */
/** showResults=false hides the result chip on each card (services without real cases yet). */
export function UseCases({ useCases, showResults = true }: { useCases: ServiceDetail['useCases']; showResults?: boolean }) {
  return (
    <section aria-labelledby="usecases-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[112px]">
        <SectionHead
          id="usecases-title"
          eyebrow="02 — Use cases by industry"
          title={useCases.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{useCases.intro}</p>}
        />
        <ul className="grid gap-16 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li
              key={ind.key}
              data-reveal
              style={revealDelay(i)}
              className="flex flex-col overflow-hidden rounded-md bg-paper"
            >
              <Image
                src={ind.image.src}
                alt={ind.image.alt}
                width={ind.image.width}
                height={ind.image.height}
                sizes="(min-width: 1024px) 437px, (min-width: 768px) 50vw, 100vw"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="flex flex-1 flex-col gap-16 px-24 pt-24 pb-[28px]">
                <div className="flex flex-col items-start gap-[10px]">
                  {showResults && (
                    <span className="type-label rounded-pill bg-ink px-[10px] py-[6px] text-lime normal-case">
                      {ind.result}
                    </span>
                  )}
                  <h3 className="type-title">{ind.name}</h3>
                </div>
                <ul className="flex flex-col gap-[10px]">
                  {useCases.items[ind.key].map((item) => (
                    <li key={item} className="type-body-s flex items-center gap-[10px]">
                      <span aria-hidden="true" className="grid size-22 shrink-0 place-items-center rounded-full bg-lime">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={ind.href}
                  className="group type-ui mt-auto flex items-center gap-[6px] border-t border-ink pt-12 underline-offset-4 hover:underline"
                >
                  See {ind.noun} {useCases.linkNoun}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
