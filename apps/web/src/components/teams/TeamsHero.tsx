import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { Eyebrow } from '@/components/section/Eyebrow'
import { StatStrip } from '@/components/section/StatStrip'
import { callCta, hero, profilesCta } from '@/content/dedicated-teams'

/**
 * Figma: "<section> Dedicated teams hero + 4 commitments" (71:9961) — breadcrumb, eyebrow, H1 (72), intro, two CTAs,
 * photo right (560 × 373); commitments strip below (written into the contract).
 */
export function TeamsHero() {
  return (
    <section aria-labelledby="teams-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-48 pt-40">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Dedicated teams', href: '/dedicated-teams' },
          ]}
        />
        <div className="grid items-center gap-40 lg:grid-cols-[minmax(0,712px)_minmax(320px,1fr)] lg:gap-72">
          <div className="flex flex-col gap-[28px]">
            <Eyebrow tone="lime">{hero.eyebrow}</Eyebrow>
            <h1 id="teams-title" className="type-mobile-display lg:type-h1">
              {hero.title}
            </h1>
            <p className="type-body-l text-paper-muted">{hero.intro}</p>
            <div className="flex flex-wrap gap-12">
              <Button href={profilesCta.href} variant="lime">
                {profilesCta.label}
              </Button>
              <Button href={callCta.href} variant="ghostOnDark">
                {callCta.label}
              </Button>
            </div>
          </div>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            priority
            className="aspect-[3/2] w-full rounded-md object-cover"
          />
        </div>
        <div className="pt-4 pb-40">
          <StatStrip items={hero.commitments} label="Our commitments, written into the contract" />
        </div>
      </div>
    </section>
  )
}
