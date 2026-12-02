import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/button/Button'
import { Eyebrow } from '@/components/section/Eyebrow'
import { engineHref, engines } from '@/content/service-catalogue'

/**
 * 404 page — new design based on design-assets/404-benchmark.md: no "Oops", keep header and footer,
 * offer the main destinations as cards. Figma: "404 — Desktop 1440 (not found · noindex)".
 * No scroll-reveal here: the global 404 renders without the reveal observer.
 */

const destinations = [
  {
    title: 'Services',
    text: 'Websites, apps, marketing, AI agents and cloud — 36 services in four engines.',
    href: '/services',
    engines: true,
  },
  { title: 'Work', text: 'Case studies with the numbers before and after.', href: '/work' },
  { title: 'Industries', text: 'Real estate, healthcare, e-commerce, education and more.', href: '/industries' },
  { title: 'Insights', text: 'Guides, playbooks and costs, written by the people who do the work.', href: '/insights' },
  { title: 'About', text: 'Who we are, how we work and where our teams sit.', href: '/about' },
  { title: 'Contact', text: 'Tell us what you need. A senior lead replies within one business day.', href: '/contact' },
]

export function NotFoundContent() {
  return (
    <>
      <section aria-labelledby="nf-title" className="on-dark relative isolate overflow-hidden bg-ink text-white">
        {/* Decorative outline numerals (white, low contrast on purpose — not text). */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-[-0.18em] -z-10 hidden font-[family-name:var(--font-display)] text-[360px] leading-none font-semibold tracking-[-0.04em] text-transparent select-none lg:block"
          style={{ WebkitTextStroke: '2px rgb(255 255 255 / 0.16)' }}
        >
          404
        </span>
        <div className="container-site hero-fade flex flex-col gap-[28px] pt-96 pb-96 lg:pt-128 lg:pb-[144px]">
          <p className="type-label text-lime uppercase">Error 404 · Page not found</p>
          <h1 id="nf-title" className="type-mobile-display lg:type-h1 lg:max-w-[880px]">
            This page doesn’t exist. What you came for probably does.
          </h1>
          <p className="type-body-l text-paper-muted lg:max-w-[640px]">
            The link may be old or mistyped. Here’s where most people are headed — or tell us what you were looking
            for and we’ll point you to it.
          </p>
          <div className="flex flex-wrap gap-12 pt-4">
            <Button href="/" variant="lime">
              Back to home
            </Button>
            <Button href="/contact#book" variant="ghostOnDark">
              Book a 15-min call
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="nf-links-title" className="bg-paper text-ink">
        <div className="container-site flex flex-col gap-48 py-96 lg:py-128">
          <div className="flex flex-col gap-16">
            <Eyebrow tone="ember">Popular pages</Eyebrow>
            <h2 id="nf-links-title" className="type-mobile-h2 lg:type-h2">
              Pick up from here.
            </h2>
          </div>
          <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <li key={d.href} className="flex flex-col gap-16 rounded-md bg-white p-24 lg:p-32">
                <Link href={d.href} className="group flex flex-col gap-8">
                  <span className="type-title flex items-center justify-between gap-16">
                    <span className="underline-offset-4 group-hover:underline">{d.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={22}
                      strokeWidth={2}
                      className="shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-2 group-hover:translate-x-2"
                    />
                  </span>
                  <span className="type-body-s text-muted">{d.text}</span>
                </Link>
                {d.engines && (
                  <ul aria-label="Service engines" className="flex flex-wrap gap-8">
                    {engines.map((e) => (
                      <li key={e.key}>
                        <Link
                          href={engineHref(e.key)}
                          className="type-ui inline-flex items-center gap-4 rounded-pill border border-ink px-[14px] py-[6px] transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-white"
                        >
                          {e.name}
                          <ArrowRight aria-hidden="true" size={14} strokeWidth={2.25} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
