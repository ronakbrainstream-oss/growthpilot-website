import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/button/Button'
import { hero } from '@/content/home'

const statusTone = {
  outline: 'border border-paper text-paper',
  lime: 'bg-lime text-ink',
  ember: 'bg-ember text-ink',
} as const

/** Figma: "<section> Hero" (17:2132) — dark, centred, ends with a cropped "live results" card peeking over the fold. */
export function Hero() {
  const {
    announcement,
    titleLines,
    intro,
    primaryCta,
    secondaryCta,
    socialProof,
    stats,
    liveCard,
  } = hero
  return (
    <section aria-labelledby="hero-title" className="on-dark overflow-hidden bg-ink text-paper">
      <div className="hero-fade container-site flex flex-col items-center gap-24 pt-48 text-center lg:pt-56">
        <Link
          href={announcement.href}
          className="group inline-flex items-center gap-[10px] rounded-pill border border-paper py-8 pr-16 pl-[10px]
            transition-colors duration-[var(--duration-fast)] ease-standard hover:border-lime"
        >
          <span className="type-label rounded-pill bg-lime px-[10px] py-4 text-ink">
            {announcement.tag}
          </span>
          <span className="type-ui">{announcement.text}</span>
          <span
            aria-hidden="true"
            className="type-ui text-lime transition-transform group-hover:translate-x-4"
          >
            →
          </span>
        </Link>

        <h1
          id="hero-title"
          className="type-mobile-display max-w-[1100px] lg:text-[88px] lg:leading-[0.95]"
        >
          <span className="block">{titleLines[0]}</span>
          <span className="block text-lime">{titleLines[1]}</span>
        </h1>

        <p className="type-body-l max-w-[720px] font-medium">{intro}</p>

        <div className="flex flex-wrap justify-center gap-12">
          <Button href={primaryCta.href} variant="lime">
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="ghostOnDark">
            {secondaryCta.label}
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-16">
          <div className="flex items-center gap-[14px]">
            <div className="flex -space-x-[10px]" aria-hidden="true">
              {socialProof.avatars.map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={40}
                  height={40}
                  className="size-40 rounded-full border-[3px] border-ink object-cover"
                />
              ))}
            </div>
            <p className="type-ui">{socialProof.text}</p>
          </div>
          <span aria-hidden="true" className="hidden h-32 w-px bg-paper/20 md:block" />
          {stats.map((s) => (
            <p
              key={s.label}
              className="flex items-center gap-8 rounded-md border border-paper px-16 py-[10px]"
            >
              <span className="type-title font-semibold text-lime">{s.value}</span>
              <span className="type-body-s text-paper-muted">{s.label}</span>
            </p>
          ))}
        </div>

        {/* Example of a lead handled end to end — decorative proof, cropped by the section edge as in Figma. */}
        <figure
          aria-label="Example: a lead handled automatically"
          className="h-[250px] w-full max-w-[1040px] overflow-hidden rounded-t-[24px] border border-b-0 border-paper bg-ink2 text-left"
        >
          <figcaption className="flex items-center justify-between gap-16 border-b border-paper px-24 py-16">
            <span className="type-label text-paper-muted normal-case">{liveCard.title}</span>
            <span className="flex items-center gap-16">
              <span className="type-label hidden text-paper-muted md:inline">
                {liveCard.summary}
              </span>
              <span className="type-label flex items-center gap-[6px] text-lime">
                <span aria-hidden="true" className="size-8 rounded-full bg-lime" />
                Live
              </span>
            </span>
          </figcaption>
          <ol className="px-24 py-4">
            {liveCard.events.map((e, i) => (
              <li
                key={`${e.time}-${e.source}`}
                className={`flex items-center gap-20 py-[14px] ${i < liveCard.events.length - 1 ? 'border-b border-paper' : ''}`}
              >
                <span className="type-label w-[45px] shrink-0 text-paper-muted">{e.time}</span>
                <span className="type-label hidden w-[150px] shrink-0 text-lime md:inline">
                  {e.source}
                </span>
                <span className="type-ui flex-1 text-paper">{e.text}</span>
                <span
                  className={`type-label shrink-0 rounded-[6px] px-[10px] py-[5px] ${statusTone[e.tone]}`}
                >
                  {e.status}
                </span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  )
}
