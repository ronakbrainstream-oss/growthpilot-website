import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { articleHref, reviewer, topicLabel, type Article } from '@/content/insights'

/**
 * Figma: "<section> Article head — title, byline, cover" — breadcrumb, topic · kind, H1 (72), dek, byline
 * (author, reviewed by, published, updated · read time), cover 1344 × 760 with caption.
 */
export function ArticleHead({ article: a }: { article: Article }) {
  return (
    <section aria-labelledby="article-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 pt-40 pb-64">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Insights', href: '/insights' },
            { label: topicLabel(a.topic), href: `/insights?topic=${a.topic}` },
            { label: a.shortTitle ?? a.title, href: articleHref(a.slug) },
          ]}
        />
        <div className="flex max-w-[1060px] flex-col gap-24">
          <p className="type-label text-ember-text">
            {topicLabel(a.topic)} · {a.kind}
          </p>
          <h1 id="article-title" className="type-mobile-display lg:type-h1">
            {a.title}
          </h1>
          <p className="type-body-l text-muted">{a.excerpt}</p>
        </div>
        <dl className="flex flex-wrap items-center gap-x-40 gap-y-16 border-y border-ink py-20">
          <div className="flex items-center gap-12">
            <span aria-hidden="true" className="type-ui flex size-44 items-center justify-center rounded-sm bg-ink text-lime">
              {a.author.initials}
            </span>
            <div className="flex flex-col">
              <dt className="sr-only">Author</dt>
              <dd className="type-ui m-0">{a.author.name}</dd>
              <dd className="type-body-s m-0 text-muted">{a.author.role}</dd>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <dt className="type-label text-muted">Reviewed by</dt>
            <dd className="type-body-s m-0">{reviewer}</dd>
          </div>
          <div className="flex flex-col gap-4">
            <dt className="type-label text-muted">
              Published <time dateTime={a.published.iso}>{a.published.label}</time>
            </dt>
            <dd className="type-body-s m-0">
              {a.updated && (
                <>
                  Updated <time dateTime={a.updated.iso}>{a.updated.label}</time> ·{' '}
                </>
              )}
              {a.readMinutes} min read
            </dd>
          </div>
        </dl>
        <figure className="flex flex-col gap-12">
          <Image
            src={a.image.src}
            alt={a.image.alt}
            width={a.image.width}
            height={a.image.height}
            sizes="(min-width: 1440px) 1344px, 100vw"
            priority
            className="aspect-[1344/760] w-full rounded-md object-cover"
          />
          <figcaption className="type-body-s text-muted">{a.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
