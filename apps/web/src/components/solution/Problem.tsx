import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { Solution } from '@/content/solutions'

/** Figma: "<section> The problem" (70:9370) — head left (460), three ruled points right (value 60, title 24, text 17). */
export function Problem({ data }: { data: Solution['problem'] }) {
  return (
    <section aria-labelledby="problem-title" className="bg-paper text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[minmax(0,460px)_minmax(320px,1fr)] lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16">
          <Eyebrow tone="ember">The problem</Eyebrow>
          <h2 id="problem-title" className="type-mobile-h2 lg:type-h2">
            {data.title}
          </h2>
          <p className="type-body-l text-muted">{data.intro}</p>
        </div>
        <ul className="flex flex-col">
          {data.points.map((p, i) => (
            <li key={p.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 border-t border-ink py-24 sm:flex-row sm:gap-32">
              <p className="type-mobile-h2 lg:type-h2 shrink-0 sm:w-[200px]">{p.value}</p>
              <div className="flex flex-col gap-8">
                <h3 className="type-title">{p.title}</h3>
                <p className="type-body text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
