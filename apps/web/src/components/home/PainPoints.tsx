import { Button } from '@/components/button/Button'
import { Eyebrow } from '@/components/section/Eyebrow'
import { revealDelay } from '@/components/motion/reveal'
import { pains } from '@/content/home'

/** Figma: "<section> Sound familiar? — pain points" (48:5481) — intro left, numbered list right. */
export function PainPoints() {
  return (
    <section aria-labelledby="pains-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:flex-row lg:gap-96 lg:py-128">
        <div data-reveal className="flex flex-col gap-20 lg:w-[440px] lg:shrink-0">
          <Eyebrow tone="ember">{pains.eyebrow}</Eyebrow>
          <h2 id="pains-title" className="type-mobile-h2 lg:type-h2">
            {pains.title}
          </h2>
          <p className="type-body text-muted">{pains.intro}</p>
          <div className="flex flex-col items-start gap-16 border-t border-ink pt-24">
            <p className="type-title">{pains.answer}</p>
            <Button href={pains.cta.href} variant="lime">
              {pains.cta.label}
            </Button>
          </div>
        </div>

        <ol className="flex-1 border-b border-ink">
          {pains.items.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={revealDelay(i + 1)}
              className="flex gap-32 border-t border-ink py-32"
            >
              <span className="type-label pt-[13px] text-ember-text">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-8">
                <h3 className="type-title lg:type-h3">{p.title}</h3>
                <p className="type-body text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
