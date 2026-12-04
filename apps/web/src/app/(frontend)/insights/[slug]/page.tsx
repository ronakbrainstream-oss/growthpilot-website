import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArticleBody } from '@/components/article/ArticleBody'
import { ArticleHead } from '@/components/article/ArticleHead'
import { ArticleCard } from '@/components/insights/ArticleCard'
import { revealDelay } from '@/components/motion/reveal'
import { CtaBand } from '@/components/section/CtaBand'
import { SectionHead } from '@/components/section/SectionHead'
import { JsonLd } from '@/components/seo/JsonLd'
import { articleCta, articleHref, reviewer, topicLabel } from '@/content/insights'
import { getArticle, getArticles } from '@/lib/content'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

// Articles published in the CMS after the build render on first visit; unknown slugs are a 404.
export const dynamicParams = true

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug)
  if (!a) return {}
  return pageMetadata({
    title: a.seoTitle ?? a.title,
    cardTitle: a.title,
    kicker: `Insights · ${topicLabel(a.topic)}`,
    description: a.excerpt,
    path: articleHref(a.slug),
    type: 'article',
    publishedTime: a.published.iso,
    modifiedTime: a.updated?.iso,
  })
}

/** Insights article — Figma template "Insights article — Desktop 1440 (/insights/[slug])", shown with the cost teardown. */
export default async function ArticlePage({ params }: Props) {
  const a = await getArticle((await params).slug)
  if (!a) notFound()
  const articles = await getArticles()
  const related = [...articles.filter((x) => x.slug !== a.slug && x.topic === a.topic), ...articles.filter((x) => x.slug !== a.slug && x.topic !== a.topic)].slice(0, 3)
  return (
    <>
      <ArticleHead article={a} />
      <ArticleBody article={a} />
      <section aria-labelledby="related-title" className="bg-paper text-ink">
        <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
          <SectionHead
            id="related-title"
            eyebrow="Keep reading"
            eyebrowTone="ember"
            title={`More on ${topicLabel(a.topic).replace('AI & automation', 'AI and automation')}.`}
            aside={
              <Link href="/insights" className="type-ui underline underline-offset-4 hover:text-ember-text">
                All insights
              </Link>
            }
          />
          <ul className="grid gap-x-24 gap-y-48 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.slug} data-reveal style={revealDelay(i)}>
                <ArticleCard article={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        id="cta-title"
        title={articleCta.title}
        intro={articleCta.intro}
        primary={{ label: 'Book a 15-min call', href: '/contact#book' }}
        secondary={{ label: 'Get the monthly note', href: '/insights#newsletter' }}
      />
      {/* Dev note 05: Article (author, reviewedBy, dates) + FAQPage (from <ArticleBody>) + BreadcrumbList (head). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.excerpt,
          image: absoluteUrl(a.image.src),
          url: absoluteUrl(articleHref(a.slug)),
          datePublished: a.published.iso,
          dateModified: (a.updated ?? a.published).iso,
          author: { '@type': 'Person', name: a.author.name, jobTitle: a.author.role },
          reviewedBy: { '@type': 'Person', name: reviewer.split(',')[0] },
          publisher: orgRef,
        }}
      />
    </>
  )
}
