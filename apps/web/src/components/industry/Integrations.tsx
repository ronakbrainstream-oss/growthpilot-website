import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { IndustryDetail } from '@/content/industries'

/**
 * Figma: "<section> Integrations — real estate systems" (63:5390) — one row per tool group with name chips.
 * Names only: Figma shows a few brand marks, which need the brands' permission (see assets/IMAGE-SOURCES.md).
 */
export function Integrations({ data }: { data: IndustryDetail['integrations'] }) {
  return (
    <section aria-labelledby="integrations-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead
          id="integrations-title"
          eyebrow="Integrations"
          eyebrowTone="ember"
          title={data.title}
          asideWidth={544}
          aside={<p className="type-body text-muted">{data.intro}</p>}
        />
        <dl>
          {data.groups.map((g, i) => (
            <div
              key={g.name}
              data-reveal
              style={revealDelay(i)}
              className="flex flex-col gap-12 border-t border-ink py-20 lg:flex-row lg:items-center lg:gap-24"
            >
              <dt className="type-ui lg:w-[260px] lg:shrink-0">{g.name}</dt>
              <dd className="m-0">
                <ul className="flex flex-wrap gap-[10px]">
                  {g.items.map((t) => (
                    <li key={t} className="type-body-s rounded-pill border border-ink px-[14px] py-8">
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
