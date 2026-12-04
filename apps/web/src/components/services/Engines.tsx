import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { JsonLd } from '@/components/seo/JsonLd'
import { engineHref, serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { engineSections } from '@/content/services-page'
import { absoluteUrl } from '@/lib/site'

/**
 * Figma: "<section> The four engines" (69:4349) — one row per engine (id = anchor), alternating
 * copy/proof sides, service links in two columns. Also outputs the ItemList of all services.
 */
export async function Engines() {
  const engines = await getCatalogue()
  return (
    <section aria-label="The four engines" className="bg-paper text-ink">
      <div className="container-site py-96 lg:py-[112px]">
        {engines.map((e, i) => {
          const s = engineSections[e.key]
          const flip = i % 2 === 1
          return (
            <article
              key={e.key}
              id={e.key}
              aria-labelledby={`${e.key}-title`}
              className={`grid scroll-mt-[112px] items-center gap-40 border-t border-ink py-48 lg:gap-64 lg:py-56 ${
                flip ? 'lg:grid-cols-[minmax(0,520px)_minmax(320px,1fr)]' : 'lg:grid-cols-[minmax(320px,1fr)_minmax(0,520px)]'
              }`}
            >
              <div data-reveal className={`flex flex-col gap-24 ${flip ? 'lg:order-2' : ''}`}>
                <Eyebrow tone="ember">
                  {e.num} — {e.name.toUpperCase()}
                </Eyebrow>
                <h2 id={`${e.key}-title`} className="type-mobile-h2 lg:type-h2">
                  {s.title}
                </h2>
                <p className="type-body-l text-muted">{s.intro}</p>
                <ul
                  aria-label={`${e.name} services`}
                  className="grid sm:grid-cols-2 sm:gap-x-0"
                >
                  {e.services.map((svc) => (
                    <li key={svc.slug} className="border-b border-ink/20">
                      <Link
                        href={serviceHref(e.key, svc.slug)}
                        className="group type-ui flex items-center justify-between gap-8 py-12 pr-16"
                      >
                        <span className="underline-offset-4 group-hover:underline">{svc.name}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          size={16}
                          strokeWidth={2}
                          className="shrink-0 transition-transform duration-[var(--duration-fast)] ease-standard
                            group-hover:translate-x-2 group-hover:-translate-y-2"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button href={engineHref(e.key)} className="self-start">
                  Explore the {e.name} engine
                </Button>
              </div>

              <figure
                data-reveal
                style={revealDelay(1)}
                className={`group/case m-0 overflow-hidden rounded-md bg-white ${flip ? 'lg:order-1' : ''}`}
              >
                <div className="overflow-hidden">
                  <Image
                    src={s.proof.image.src}
                    alt={s.proof.image.alt}
                    width={s.proof.image.width}
                    height={s.proof.image.height}
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-[var(--duration-slow)]
                      ease-standard group-hover/case:scale-[1.02]"
                  />
                </div>
                <figcaption className="flex flex-col gap-8 p-[28px]">
                  <span className="type-label text-muted">{s.proof.meta.toUpperCase()}</span>
                  <span className="type-ui">{s.proof.client}</span>
                  <span className="type-mobile-h2 lg:type-h2">{s.proof.metric}</span>
                  <span className="type-body-s text-muted">{s.proof.metricLabel}</span>
                  <Link
                    href={s.proof.href}
                    className="type-ui mt-8 inline-flex items-center gap-[6px] self-start underline decoration-1 underline-offset-4 hover:decoration-ink/40"
                  >
                    Read the case
                    <span className="sr-only">: {s.proof.client}</span>
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
                  </Link>
                </figcaption>
              </figure>
            </article>
          )
        })}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'growthpilot.ai services',
          itemListElement: engines
            .flatMap((e) => e.services.map((svc) => ({ e, svc })))
            .map(({ e, svc }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: svc.name,
              url: absoluteUrl(serviceHref(e.key, svc.slug)),
            })),
        }}
      />
    </section>
  )
}
