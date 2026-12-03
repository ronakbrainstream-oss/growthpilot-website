import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { hub, industries, industryHref } from '@/content/industries'

/**
 * Figma: "<section> More industries (compact list)" (70:8980) — one row per industry: name (link to the Industry
 * detail template), who it is for, two solution chips (linked when the solution page exists), arrow.
 */
export function MoreIndustries() {
  const more = industries.filter((i) => !i.core && i.row)
  return (
    <section aria-labelledby="more-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-32 py-96">
        <SectionHead id="more-title" eyebrow={hub.more.eyebrow} eyebrowTone="ember" title={hub.more.title} />
        <ul>
          {more.map((ind, i) => (
            <li
              key={ind.slug}
              id={ind.slug}
              data-reveal
              style={revealDelay(i)}
              className="group relative flex scroll-mt-[120px] flex-col gap-12 border-b border-ink py-[22px] lg:flex-row lg:items-center lg:gap-24"
            >
              <h3 className="type-title lg:w-[340px] lg:shrink-0">
                <Link href={industryHref(ind.slug)} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">
                  {ind.name}
                </Link>
              </h3>
              <p className="type-body flex-1 text-muted">{ind.row!.audience}</p>
              <ul className="relative z-10 flex flex-wrap gap-8" aria-label={`Solutions for ${ind.noun}`}>
                {ind.row!.solutions.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <Link
                        href={s.href}
                        className="type-body-s block rounded-pill border border-ink px-12 py-[6px] transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-white"
                      >
                        {s.label}
                      </Link>
                    ) : (
                      <span className="type-body-s block rounded-pill border border-ink px-12 py-[6px]">{s.label}</span>
                    )}
                  </li>
                ))}
              </ul>
              <ArrowUpRight
                aria-hidden="true"
                size={20}
                strokeWidth={2}
                className="hidden shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] lg:block"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
