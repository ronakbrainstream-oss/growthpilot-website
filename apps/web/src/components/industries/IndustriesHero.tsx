import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Eyebrow } from '@/components/section/Eyebrow'
import { hub, industries } from '@/content/industries'

/**
 * Figma: "<section> Industries hero — index + photo strip" (70:8709) — H1 + intro left, "Jump to" index of all ten
 * industries right (anchor links to the cards / rows below, with DUMMY project counts), wide photo band underneath.
 */
export function IndustriesHero() {
  const h = hub.hero
  return (
    <section aria-labelledby="industries-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-56 pt-40 pb-48">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Industries', href: '/industries' },
          ]}
        />
        <div className="grid gap-48 lg:grid-cols-[minmax(0,720px)_minmax(320px,1fr)] lg:gap-96">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">{h.eyebrow}</Eyebrow>
            <h1 id="industries-title" className="type-mobile-display lg:type-h1">
              {h.title}
            </h1>
            <p className="type-body-l text-paper-muted">{h.intro}</p>
          </div>
          <nav aria-labelledby="index-label" className="flex flex-col gap-12">
            <p id="index-label" className="type-label text-paper-muted">
              {h.indexLabel}
            </p>
            <ul>
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <a
                    href={`#${ind.slug}`}
                    className="group flex items-center gap-12 border-b border-white py-[11px] transition-colors duration-[var(--duration-fast)] hover:text-lime"
                  >
                    <span className="type-ui flex-1">{ind.name}</span>
                    <span className="type-body-s text-paper-muted">{ind.projects} projects</span>
                    <span aria-hidden="true" className="type-ui text-lime transition-transform duration-[var(--duration-fast)] group-hover:translate-y-[2px]">
                      ↓
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Image
          src={h.image.src}
          alt={h.image.alt}
          width={h.image.width}
          height={h.image.height}
          sizes="(min-width: 1440px) 1344px, 100vw"
          priority
          className="aspect-[2/1] w-full rounded-md object-cover"
        />
      </div>
    </section>
  )
}
