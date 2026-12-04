import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { EngineHub } from '@/content/engine-hubs'

/** Figma: "<section> Your first 90 days with this engine" — 4 stages; the last (retainer) is dark. */
export function FirstNinetyDays({ path }: { path: EngineHub['path'] }) {
  return (
    <section aria-labelledby="path-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16">
          <Eyebrow tone="ember">How it usually starts</Eyebrow>
          <h2 id="path-title" className="type-mobile-h2 lg:type-h2">
            Your first 90 days.
          </h2>
        </div>
        <ol className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {path.map((s, i) => {
            const dark = i === path.length - 1
            return (
              <li
                key={s.title}
                data-reveal
                style={revealDelay(i + 1)}
                className={`flex flex-col items-start gap-12 rounded-md p-[28px] ${
                  dark ? 'on-dark bg-ink text-white' : 'bg-white'
                }`}
              >
                <span aria-hidden="true" className={`h-4 w-40 rounded-[2px] ${dark ? 'bg-lime' : 'bg-ink'}`} />
                <p className={`type-label mt-4 uppercase ${dark ? 'text-lime' : 'text-ember-text'}`}>{s.when}</p>
                <h3 className="type-title">{s.title}</h3>
                <p className={`type-body-s ${dark ? 'text-paper-muted' : 'text-muted'}`}>{s.text}</p>
                <p
                  className={`flex w-full flex-col gap-2 rounded-sm px-12 py-8 ${
                    dark ? 'border border-white/20 bg-ink2' : 'bg-paper'
                  }`}
                >
                  <span className={`type-label ${dark ? 'text-lime' : 'text-ember-text'}`}>YOU SIGN OFF</span>
                  <span className="type-body-s">{s.signOff}</span>
                </p>
                <span
                  className={`type-label rounded-pill border px-[10px] py-4 uppercase ${
                    dark ? 'border-white text-white' : 'border-ink'
                  }`}
                >
                  {s.model}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
