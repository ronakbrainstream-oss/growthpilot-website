import Image from 'next/image'

import { TextLink } from '@/components/link/TextLink'
import { Eyebrow } from '@/components/section/Eyebrow'
import { revealDelay } from '@/components/motion/reveal'
import { review } from '@/content/home'

/** Figma: "<section> Reviews — testimonials" (48:5514) — one large centred quote with results. Review schema comes with the CMS (DEV3). */
export function Review() {
  const { author } = review
  return (
    <section aria-label="Client review" className="bg-paper text-ink">
      <figure className="container-site flex flex-col items-center gap-40 py-96 text-center lg:py-128">
        <Eyebrow tone="ember">{review.eyebrow}</Eyebrow>
        <blockquote data-reveal className="type-mobile-h2 lg:type-h2 max-w-[1040px]">
          <p>“{review.quote}”</p>
        </blockquote>
        <figcaption
          data-reveal
          style={revealDelay(1)}
          className="flex items-center gap-16 text-left"
        >
          <Image
            src={author.avatar}
            alt=""
            width={56}
            height={56}
            className="size-56 rounded-full object-cover"
          />
          <span className="flex flex-col gap-[2px]">
            <span className="type-ui">{author.name}</span>
            <span className="type-body-s text-muted">{author.role}</span>
          </span>
        </figcaption>
        <dl data-reveal style={revealDelay(2)} className="flex gap-48 border-t border-ink pt-32">
          {review.results.map((r) => (
            <div key={r.label} className="flex flex-col-reverse items-center gap-4">
              <dt className="type-body-s text-muted">{r.label}</dt>
              <dd className="type-h3 m-0">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div data-reveal style={revealDelay(3)} className="flex flex-wrap justify-center gap-24">
          {review.links.map((l) => (
            <TextLink key={l.label} href={l.href} tone="plainLight">
              {l.label}
            </TextLink>
          ))}
        </div>
      </figure>
    </section>
  )
}
