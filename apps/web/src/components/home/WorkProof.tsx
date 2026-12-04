import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { TextLink } from '@/components/link/TextLink'
import { Eyebrow } from '@/components/section/Eyebrow'
import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import { work } from '@/content/home'

/** Figma: "<section> Work — case studies (proof showcase)" (48:5554) — featured case, two case rows, industry links. */
export function WorkProof() {
  const { featured } = work
  return (
    <section aria-labelledby="work-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead
          id="work-title"
          dark
          eyebrow={work.eyebrow}
          title={work.title}
          intro={work.intro}
          aside={
            <TextLink href={work.allLink.href} tone="plainDark">
              {work.allLink.label}
            </TextLink>
          }
        />

        <article
          data-reveal
          className="group/case grid items-center gap-32 lg:grid-cols-[minmax(0,680px)_minmax(320px,1fr)] lg:gap-56"
        >
          <div className="overflow-hidden rounded-lg">
            <Image
              src={featured.image.src}
              alt={featured.image.alt}
              width={featured.image.width}
              height={featured.image.height}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="aspect-[680/440] w-full object-cover transition-transform duration-[var(--duration-slow)] ease-standard group-hover/case:scale-[1.02]"
            />
          </div>
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">{featured.tag}</Eyebrow>
            <h3 className="type-h3">{featured.title}</h3>
            <dl className="grid grid-cols-2 gap-40 border-t border-white pt-24">
              {featured.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-4">
                  <dt className="type-body-s text-paper-muted">{m.label}</dt>
                  <dd className="type-mobile-display lg:type-h2 m-0">{m.value}</dd>
                </div>
              ))}
            </dl>
            <TextLink href={featured.href} tone="plainDark" className="self-start">
              Read the case study<span className="sr-only">: {featured.title}</span>
            </TextLink>
          </div>
        </article>

        <ul className="border-b border-white">
          {work.more.map((c, i) => (
            <li key={c.title} data-reveal style={revealDelay(i)} className="border-t border-white">
              <Link
                href={c.href}
                className="group grid gap-12 py-[28px] transition-colors duration-[var(--duration-fast)] hover:bg-white/4
                  lg:grid-cols-[minmax(0,240px)_minmax(0,520px)_minmax(0,1fr)_24px] lg:items-center lg:gap-40"
              >
                <span className="type-label text-lime">{c.tag}</span>
                <h3 className="type-title">{c.title}</h3>
                <span className="flex flex-col gap-4">
                  <span className="type-ui">{c.result}</span>
                  <span className="type-body-s text-paper-muted">{c.detail}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={24}
                  strokeWidth={2}
                  className="hidden transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] lg:block"
                />
              </Link>
            </li>
          ))}
        </ul>

        <nav
          data-reveal
          aria-label={work.industriesLabel}
          className="flex flex-wrap items-center gap-12"
        >
          <p className="type-label text-paper-muted">{work.industriesLabel}</p>
          <ul className="flex flex-wrap gap-12">
            {work.industries.map((ind) => (
              <li key={ind.href}>
                <Link
                  href={ind.href}
                  className="type-body-s inline-flex rounded-pill border border-white px-[14px] py-8 transition-colors
                    duration-[var(--duration-fast)] hover:border-lime hover:text-lime"
                >
                  {ind.label} <span aria-hidden="true">&nbsp;↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
