import Image from 'next/image'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { process } from '@/content/services-page'

/** Figma: "<section> How every engagement runs (photo + 4 steps)" (69:4738) — "You sign off" on every step. */
export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-paper text-ink">
      <div className="container-site grid items-center gap-48 py-96 lg:grid-cols-[minmax(0,600px)_minmax(320px,1fr)] lg:gap-64 lg:py-[112px]">
        <div data-reveal className="overflow-hidden rounded-md">
          <Image
            src={process.image.src}
            alt={process.image.alt}
            width={process.image.width}
            height={process.image.height}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div data-reveal className="flex flex-col gap-16 pb-24">
            <Eyebrow tone="ember">{process.eyebrow}</Eyebrow>
            <h2 id="process-title" className="type-mobile-h2 lg:type-h2">
              {process.title}
            </h2>
          </div>
          <ol>
            {process.steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={revealDelay(i + 1)}
                className="grid grid-cols-[40px_1fr] gap-x-16 border-t border-ink py-20 sm:grid-cols-[56px_1fr_auto] sm:gap-x-20"
              >
                <span aria-hidden="true" className="type-h3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-4">
                  <h3 className="type-title">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="type-body text-muted">{s.text}</p>
                  <p className="mt-4 flex flex-col gap-2 rounded-sm bg-paper px-12 py-8">
                    <span className="type-label text-ember-text">YOU SIGN OFF</span>
                    <span className="type-body-s">{s.signOff}</span>
                  </p>
                </div>
                <span className="type-label col-start-2 mt-8 normal-case text-ember-text sm:col-start-3 sm:mt-0 sm:text-right">
                  {s.when}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
