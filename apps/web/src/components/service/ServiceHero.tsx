import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { engineHref, serviceHref, type Engine, type Service } from '@/content/service-catalogue'
import { whatsappHref, type ServiceDetail } from '@/content/service-details'

type Props = { engine: Engine; service: Service; detail: ServiceDetail; trending: boolean }

/**
 * Figma: "<section> Service hero — photo (customers on phones)" (26:6516) — breadcrumb, category + Trending tags,
 * H1, intro, two CTAs, WhatsApp option, 3 outcome stats; photo right (580 × 387).
 */
export function ServiceHero({ engine, service, detail, trending }: Props) {
  const img = detail.heroImage
  return (
    <section aria-labelledby="service-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-32 pt-40 pb-64 lg:pb-88">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: engine.name, href: engineHref(engine.key) },
            { label: service.name, href: serviceHref(engine.key, service.slug) },
          ]}
        />
        <div className="grid items-center gap-40 lg:grid-cols-[minmax(320px,1fr)_minmax(0,580px)] lg:gap-64">
          <div className="flex flex-col gap-24">
            <p className="flex flex-wrap items-center gap-8">
              <span className="type-label rounded-pill border border-white px-12 py-[6px]">{detail.category}</span>
              {trending && (
                <span className="type-label rounded-pill bg-lime px-8 py-[3px] text-ink">Trending</span>
              )}
            </p>
            <h1 id="service-title" className="type-mobile-display lg:type-h2">
              {detail.title}
            </h1>
            <p className="type-body-l text-paper-muted">{detail.intro}</p>
            <div className="flex flex-wrap gap-16">
              <Button href="/contact#book" variant="lime">
                Book a free 15-min call
              </Button>
              <Button href={detail.secondaryCta.href} variant="ghostOnDark">
                {detail.secondaryCta.label}
              </Button>
            </div>
            <p className="flex flex-wrap items-center gap-[6px]">
              <span className="type-body-s text-paper-muted">Prefer WhatsApp? We reply the same day.</span>
              <TextLink href={whatsappHref(service.name)} tone="plainDark">
                Chat with us<span className="sr-only"> on WhatsApp</span>
              </TextLink>
            </p>
            {/* Phones: one column. Stat values can be words ("Your warehouse"), which overflow a third of 390px.
                justify-end packs column-reverse items to the top, so values line up when labels wrap differently. */}
            <dl className="grid grid-cols-1 gap-20 border-t border-white pt-[28px] sm:grid-cols-3 sm:gap-24 lg:gap-40">
              {detail.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end gap-4">
                  <dt className="type-body-s text-paper-muted">{s.label}</dt>
                  <dd className="type-title lg:type-h3 m-0">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1024px) 580px, 100vw"
            priority
            className="aspect-[3/2] w-full rounded-md object-cover"
          />
        </div>
      </div>
    </section>
  )
}
