import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { Eyebrow } from '@/components/section/Eyebrow'
import { articleBySlug, articleHref, featuredSlug, listing, reviewer, topicLabel } from '@/content/insights'

import { SearchBox } from './SearchBox'

/**
 * Figma: "<section> Insights hero — search + featured article" — breadcrumb, H1 (72), search with reviewer note,
 * then the featured article (photo 760 × 503 + copy, byline, read button).
 */
export function InsightsHero() {
  const a = articleBySlug(featuredSlug)!
  return (
    <section aria-labelledby="insights-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-56 pt-40 pb-96">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/insights' },
            { label: 'Insights', href: '/insights' },
          ]}
        />
        <div className="grid gap-32 lg:grid-cols-[minmax(320px,1fr)_minmax(0,520px)] lg:items-end lg:gap-64">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">Insights</Eyebrow>
            <h1 id="insights-title" className="type-mobile-display lg:type-h1">
              {listing.title}
            </h1>
          </div>
          <div id="search" className="flex scroll-mt-[120px] flex-col gap-12">
            <SearchBox placeholder={listing.searchPlaceholder} />
            <p className="type-body-s text-paper-muted">{listing.searchNote}</p>
          </div>
        </div>
        <article className="grid items-center gap-32 rounded-md bg-ink2 p-24 lg:grid-cols-[minmax(0,760px)_minmax(320px,1fr)] lg:gap-48">
          <Image
            src={a.image.src}
            alt={a.image.alt}
            width={a.image.width}
            height={a.image.height}
            sizes="(min-width: 1024px) 760px, 100vw"
            priority
            className="aspect-[760/503] w-full rounded-md object-cover"
          />
          <div className="flex flex-col gap-20 lg:pr-24">
            <p className="flex flex-wrap items-center gap-12">
              <span className="type-label rounded-pill bg-lime px-12 py-[6px] text-ink">Featured</span>
              <span className="type-label text-paper-muted">
                {topicLabel(a.topic)} · {a.readMinutes} min read
              </span>
            </p>
            <h2 className="type-h3">{a.title}</h2>
            <p className="type-body text-paper-muted">{a.excerpt}</p>
            <div className="flex items-center gap-12">
              <span aria-hidden="true" className="type-ui flex size-44 items-center justify-center rounded-sm bg-lime text-ink">
                {a.author.initials}
              </span>
              <p className="flex flex-col">
                <span className="type-body-s">
                  {a.author.name} · {a.author.role}
                </span>
                <span className="type-body-s text-paper-muted">
                  Updated {a.updated?.label ?? a.published.label} · reviewed by {reviewer.split(',')[0]}
                </span>
              </p>
            </div>
            <div>
              <Button href={articleHref(a.slug)} variant="lime">
                Read the article
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
