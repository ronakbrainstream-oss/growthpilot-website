import Image from 'next/image'
import Link from 'next/link'

import { articleHref, topicLabel, type Article } from '@/content/insights'

/** Figma: article card in "Latest" and "Related articles" — photo 3:2, topic · read time, title (24), author + date. */
export function ArticleCard({ article, headingLevel = 'h3' }: { article: Article; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  return (
    <article className="group relative flex h-full flex-col gap-16">
      <Image
        src={article.image.src}
        alt=""
        width={article.image.width}
        height={article.image.height}
        sizes="(min-width: 1024px) 432px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[3/2] w-full rounded-md object-cover transition-opacity duration-[var(--duration-fast)] group-hover:opacity-90"
      />
      <p className="type-label text-ember-text">
        {topicLabel(article.topic)} · {article.readMinutes} min read
      </p>
      <Heading className="type-title">
        <Link href={articleHref(article.slug)} className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4">
          {article.title}
        </Link>
      </Heading>
      <p className="type-body-s mt-auto flex gap-8 text-muted">
        <span>{article.author.name}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.published.iso}>{article.published.label}</time>
      </p>
    </article>
  )
}
