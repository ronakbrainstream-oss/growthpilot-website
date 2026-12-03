import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { firstThirtyDays } from '@/content/dedicated-teams'

/**
 * Figma: "<section> Your first 30 days" (71:10237) — five steps on a top rule (week 1 highlighted with a 3px ember
 * rule), each ending in what the client signs off.
 */
export function FirstThirtyDays() {
  return (
    <section aria-labelledby="days-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead id="days-title" eyebrow={firstThirtyDays.eyebrow} eyebrowTone="ember" title={firstThirtyDays.title} titleWidth={880} />
        <ol className="grid gap-24 md:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {firstThirtyDays.steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={revealDelay(i)}
              className={`flex flex-col gap-[10px] pt-20 lg:pr-20 ${
                s.highlight ? 'border-t-[3px] border-ember-text' : 'border-t border-ink'
              }`}
            >
              <p className="type-label text-ember-text">{s.when}</p>
              <h3 className="type-title">{s.title}</h3>
              <p className="type-body-s text-muted">{s.text}</p>
              <p className="mt-auto flex flex-col gap-[2px] rounded-sm bg-paper px-12 py-8">
                <span className="type-label text-ember-text">You sign off</span>
                <span className="type-body-s">{s.signOff}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
