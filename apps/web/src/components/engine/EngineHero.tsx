import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { engineIcons } from '@/components/services/engine-icons'
import { engineHref, type Engine } from '@/content/service-catalogue'
import type { EngineHub } from '@/content/engine-hubs'

type Props = { engine: Engine; hub: EngineHub }

/**
 * Engine hero. Same content on every hub; the composition changes per engine (hub.heroLayout) so the four
 * pages don't read as one page with new words. Figma: "<section> Engine hero — …" in each engine frame.
 * split = Automate (photo left) · band = Build (centred promise + panoramic photo) ·
 * portrait = Grow (copy left, tall photo right) · fullBleed = Scale (photo behind an ink panel).
 */
export function EngineHero({ engine, hub }: Props) {
  const layout = hub.heroLayout
  const crumbs = (
    <Breadcrumb
      theme="dark"
      items={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: engine.name, href: engineHref(engine.key) },
      ]}
    />
  )
  const img = hub.heroImage

  if (layout === 'fullBleed') {
    return (
      <section aria-labelledby="engine-title" className="on-dark relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="100vw"
          priority
          className="-z-20 object-cover"
        />
        {/* Darkens the photo behind the breadcrumb and panel (contrast). */}
        <div aria-hidden="true" className="-z-10 absolute inset-0 bg-linear-to-b from-ink/90 via-ink/55 to-ink/15" />
        <div className="container-site hero-fade flex flex-col gap-40 pt-40 pb-64 lg:gap-48 lg:pb-96">
          {crumbs}
          <div className="rounded-md bg-ink p-24 lg:mt-[92px] lg:max-w-[808px] lg:p-48">
            <Copy engine={engine} hub={hub} />
          </div>
        </div>
      </section>
    )
  }

  if (layout === 'band') {
    return (
      <section aria-labelledby="engine-title" className="on-dark bg-ink text-white">
        <div className="container-site hero-fade flex flex-col gap-40 pt-40 pb-64 lg:gap-48 lg:pb-96">
          {crumbs}
          <div className="flex flex-col gap-56">
            <div className="mx-auto w-full lg:max-w-[960px]">
              <Copy engine={engine} hub={hub} centred />
            </div>
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 1440px) 1344px, 100vw"
              priority
              className="aspect-[3/2] w-full rounded-md object-cover lg:aspect-auto lg:h-[400px]"
            />
          </div>
        </div>
      </section>
    )
  }

  const portrait = layout === 'portrait'
  return (
    <section aria-labelledby="engine-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-40 pt-40 pb-64 lg:gap-48 lg:pb-96">
        {crumbs}
        <div
          className={`grid items-center gap-40 ${portrait ? 'lg:grid-cols-[minmax(320px,1fr)_minmax(0,520px)] lg:gap-80' : 'lg:grid-cols-[minmax(0,560px)_minmax(320px,1fr)] lg:gap-72'}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={portrait ? '(min-width: 1024px) 520px, 100vw' : '(min-width: 1024px) 560px, 100vw'}
            priority
            className={`order-2 w-full rounded-md object-cover ${
              portrait ? 'aspect-[3/2] lg:aspect-[13/16]' : 'aspect-[3/2] lg:order-1'
            }`}
          />
          <div className={portrait ? 'order-1' : 'order-1 lg:order-2'}>
            <Copy engine={engine} hub={hub} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Copy({ engine, hub, centred = false }: Props & { centred?: boolean }) {
  const Icon = engineIcons[engine.key]
  return (
    <div className={`flex flex-col gap-[28px] ${centred ? 'lg:items-center lg:text-center' : ''}`}>
      <p className="type-label flex items-center gap-[10px] text-lime uppercase">
        <Icon aria-hidden="true" size={20} strokeWidth={2} />
        {hub.label}
      </p>
      <h1 id="engine-title" className="type-mobile-display lg:type-h1">
        {hub.title}
      </h1>
      <p className={`type-body-l text-paper-muted ${centred ? 'lg:max-w-[760px]' : ''}`}>{hub.intro}</p>
      <div className={`flex flex-wrap gap-12 ${centred ? 'lg:justify-center' : ''}`}>
        <Button href="/contact#book" variant="lime">
          Book a 15-min call
        </Button>
        <Button href={hub.secondaryCta.href} variant="ghostOnDark">
          {hub.secondaryCta.label}
        </Button>
      </div>
      <dl className={`grid grid-cols-3 border-t border-white/20 pt-24 ${centred ? 'lg:w-[720px]' : 'w-full'}`}>
        {hub.stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse gap-4 ${i === 0 ? 'pr-20' : 'border-l border-white/20 px-20'}`}
          >
            <dt className="type-body-s text-paper-muted">{s.label}</dt>
            <dd className="type-h3 m-0">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
