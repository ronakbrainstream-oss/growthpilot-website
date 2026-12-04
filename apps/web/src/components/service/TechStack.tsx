import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { ServiceDetail } from '@/content/service-details'

/**
 * Figma: "<section> Built with (tech stack)" (26:4302) — 12 tiles. Figma tiles are "Brand / …" mark + name;
 * names only for now — brand marks need exporting and each vendor's logo-use rules checked (see dummy register).
 */
export function TechStack({ stack }: { stack: ServiceDetail['stack'] }) {
  return (
    <section aria-labelledby="stack-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-32 py-96">
        <SectionHead
          id="stack-title"
          eyebrow="07 — Built with"
          title={stack.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{stack.intro}</p>}
        />
        <ul className="flex flex-wrap gap-12">
          {stack.items.map((t, i) => (
            <li
              key={t}
              data-reveal
              style={revealDelay(i)}
              className="type-title flex h-58 items-center rounded-md border border-ink bg-white px-[18px]"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
