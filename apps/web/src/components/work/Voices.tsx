import { BadgeCheck, PhoneCall } from 'lucide-react'
import Image from 'next/image'

import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { voices } from '@/content/work'

/**
 * Figma: "<section> In their words" (69:3720) — lead quote card (photo 360 × 400, quote, linked result), then two
 * smaller quote cards with one number each. Reference-call offer in the head aside.
 */
export function Voices() {
  const l = voices.lead
  return (
    <section id="stories" aria-labelledby="voices-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead
          id="voices-title"
          eyebrow={voices.eyebrow}
          eyebrowTone="ember"
          title={voices.title}
          aside={
            <p className="type-body flex gap-12">
              <PhoneCall aria-hidden="true" size={20} strokeWidth={2} className="mt-[3px] shrink-0" />
              {voices.aside}
            </p>
          }
        />
        <figure data-reveal className="grid gap-32 rounded-md bg-white p-24 lg:grid-cols-[360px_1fr] lg:gap-48">
          <Image src={l.image.src} alt="" width={l.image.width} height={l.image.height} className="aspect-[9/10] w-full rounded-sm object-cover" />
          <div className="flex flex-col justify-between gap-32 py-16 lg:pr-24">
            <blockquote className="type-h3">{l.quote}</blockquote>
            <div className="flex flex-col gap-24">
              <figcaption className="flex flex-col gap-4">
                <span className="type-ui">{l.name}</span>
                <span className="type-body-s text-muted">{l.role}</span>
              </figcaption>
              <div className="flex flex-wrap items-end justify-between gap-16 border-t border-ink pt-20">
                <p className="flex items-baseline gap-12">
                  <span className="type-h3">{l.result.value}</span>
                  <span className="type-body-s text-muted">{l.result.label}</span>
                </p>
                <TextLink href={l.link.href}>{l.link.label}</TextLink>
              </div>
              <p className="type-body-s flex items-center gap-8 text-muted">
                <BadgeCheck aria-hidden="true" size={18} strokeWidth={2} />
                {l.verified}
              </p>
            </div>
          </div>
        </figure>
        <div className="grid gap-24 lg:grid-cols-2">
          {voices.more.map((v, i) => (
            <figure key={v.name} data-reveal style={revealDelay(i + 1)} className="flex flex-col gap-24 rounded-md bg-white p-32">
              <blockquote className="type-title">{v.quote}</blockquote>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-16 border-t border-ink pt-20">
                <figcaption className="flex items-center gap-12">
                  {'image' in v && v.image ? (
                    <Image src={v.image.src} alt="" width={56} height={56} className="size-56 rounded-sm object-cover" />
                  ) : (
                    <span aria-hidden="true" className="type-ui flex size-56 items-center justify-center rounded-sm bg-ink text-lime">
                      {'initials' in v ? v.initials : ''}
                    </span>
                  )}
                  <span className="flex flex-col">
                    <span className="type-ui">{v.name}</span>
                    <span className="type-body-s text-muted">{v.role}</span>
                  </span>
                </figcaption>
                <p className="flex flex-col items-end">
                  <span className="type-h3">{v.result.value}</span>
                  <span className="type-body-s text-muted">{v.result.label}</span>
                </p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
