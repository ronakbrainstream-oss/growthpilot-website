import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'

import { Eyebrow } from './Eyebrow'

export type RelatedLink = { kind: string; title: string; href: string }

/**
 * Figma: "Related links" (shared, e.g. 72:12178 on Dedicated teams, 72:12215 on Solution detail) — "Keep exploring."
 * with four outlined cards: kind label, title, path + arrow. Every card is one link.
 */
export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  return (
    <section aria-labelledby="related-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-32 py-96">
        <div data-reveal className="flex flex-col gap-12">
          <Eyebrow tone="ember">Related</Eyebrow>
          <h2 id="related-title" className="type-mobile-h2 lg:type-h2">
            Keep exploring.
          </h2>
        </div>
        <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-4">
          {links.map((l, i) => (
            <li key={l.href} data-reveal style={revealDelay(i)}>
              <Link
                href={l.href}
                className="group flex h-full flex-col gap-12 rounded-md border border-ink p-[28px] transition-colors duration-[var(--duration-fast)] hover:bg-white"
              >
                <span className="type-label text-muted">{l.kind}</span>
                <span className="type-title">{l.title}</span>
                <span className="mt-auto flex items-center justify-between gap-8 pt-8">
                  <span className="type-body-s break-all text-muted">{l.href}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    strokeWidth={2}
                    className="shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
