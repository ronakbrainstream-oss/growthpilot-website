import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { stageStatus, type IndustryDetail, type StageStatus } from '@/content/industries'

const tagStyle: Record<StageStatus, string> = {
  live: 'bg-lime text-ink',
  working: 'bg-paper text-ink',
  would: 'border border-ink bg-white text-muted',
}

/**
 * Figma: "<section> Use cases by deal stage" (63:5259) — five stages left to right, each with an honest scope tag:
 * Built · live / Working version / We would build.
 */
export function Stages({ data }: { data: IndustryDetail['stages'] }) {
  return (
    <section aria-labelledby="stages-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead
          id="stages-title"
          eyebrow="Use cases"
          eyebrowTone="ember"
          title={data.title}
          asideWidth={544}
          aside={<p className="type-body text-muted">{data.intro}</p>}
        />
        <ol className="grid gap-24 md:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {data.items.map((s, i) => (
            <li
              key={s.key}
              data-reveal
              style={revealDelay(i)}
              className={`flex flex-col items-start gap-12 border-t border-ink pt-24 lg:pr-24 ${i > 0 ? 'lg:border-l lg:pl-24' : ''}`}
            >
              <p className="type-label flex gap-8">
                <span className="text-ember-text">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-muted">{s.key}</span>
              </p>
              <h3 className="type-title">{s.title}</h3>
              <ul className="flex flex-col gap-[6px]">
                {s.bullets.map((b) => (
                  <li key={b} className="type-body-s text-muted">
                    · {b}
                  </li>
                ))}
              </ul>
              <span className={`type-label mt-auto rounded-pill px-8 py-[3px] ${tagStyle[s.status]}`}>{stageStatus[s.status]}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
