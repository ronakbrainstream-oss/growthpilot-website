import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { hub, industries, industryHref } from '@/content/industries'

/**
 * Figma: "<section> Core industries — 6 cards with outcome + starter project" (70:8769) — two-column cards: photo,
 * name + Explore link, who we work with, what we usually build, a DUMMY client result, starter project and rules.
 */
export function CoreIndustries() {
  const core = industries.filter((i) => i.core && i.card)
  return (
    <section aria-labelledby="core-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead
          id="core-title"
          eyebrow={hub.core.eyebrow}
          eyebrowTone="ember"
          title={hub.core.title}
          asideWidth={504}
          aside={<p className="type-body text-muted">{hub.core.intro}</p>}
        />
        <ul className="grid items-start gap-24 lg:grid-cols-2">
          {core.map((ind, i) => {
            const c = ind.card!
            return (
              <li
                key={ind.slug}
                id={ind.slug}
                data-reveal
                style={revealDelay(i % 2)}
                className="scroll-mt-[120px] overflow-hidden rounded-md bg-white"
              >
                <Image
                  src={ind.image.src}
                  alt={ind.image.alt}
                  width={ind.image.width}
                  height={ind.image.height}
                  sizes="(min-width: 1024px) 660px, 100vw"
                  className="aspect-[3/2] w-full object-cover"
                />
                <div className="flex flex-col gap-20 p-32">
                  <div className="flex items-center gap-16">
                    <h3 className="type-h3 flex-1">{ind.name}</h3>
                    <Link
                      href={industryHref(ind.slug)}
                      className="group type-ui flex items-center gap-[6px] underline-offset-4 hover:underline"
                    >
                      Explore<span className="sr-only"> {ind.noun}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        strokeWidth={2}
                        className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                      />
                    </Link>
                  </div>
                  <p className="type-body-s text-muted">{c.audience}</p>
                  <div className="grid gap-24 sm:grid-cols-[1fr_220px]">
                    <div className="flex flex-col gap-8">
                      <h4 className="type-label text-muted">What we usually build</h4>
                      <ul className="flex flex-col gap-8">
                        {c.uses.map((u) => (
                          <li key={u} className="type-body-s flex items-center gap-[10px]">
                            <span aria-hidden="true" className="size-[6px] shrink-0 rounded-full bg-ember" />
                            {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="flex flex-col gap-4 rounded-sm bg-paper px-20 py-16">
                      <span className="type-mobile-h2 lg:type-h2">{c.result.value}</span>
                      <span className="type-body-s">{c.result.label}</span>
                      <span className="type-label normal-case text-muted">{c.result.client}</span>
                    </p>
                  </div>
                  <dl>
                    {[
                      { label: 'Start with', value: c.startWith },
                      { label: 'Rules we build for', value: c.rules },
                    ].map((r) => (
                      <div key={r.label} className="flex flex-col gap-4 border-t border-ink py-12 sm:flex-row sm:items-center sm:gap-16">
                        <dt className="type-label text-ember-text sm:w-[170px] sm:shrink-0">{r.label}</dt>
                        <dd className="type-body-s m-0">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
