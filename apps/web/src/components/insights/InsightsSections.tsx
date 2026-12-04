import { Download } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { articleHref, mostRead, newsletter, playbooks, type Article } from '@/content/insights'

import { ArticleGrid } from './ArticleGrid'
import { NewsletterForm } from './NewsletterForm'

/** Figma: "<section> Latest — topic tabs + grid". */
export function Latest({ articles }: { articles: Article[] }) {
  return (
    <section id="latest" aria-label="Latest articles" className="scroll-mt-[100px] bg-white text-ink">
      <div className="container-site py-96 lg:py-[112px]">
        <ArticleGrid articles={articles} />
      </div>
    </section>
  )
}

/**
 * Figma: "<section> Free playbooks (no email needed)" — three download cards. Anchors match the Resources menu.
 * LAUNCH CHECK: the files do not exist yet, so the cards link to the contact form instead of a download.
 */
export function Playbooks() {
  return (
    <section id="playbooks" aria-labelledby="playbooks-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="playbooks-title" eyebrow="Playbooks" eyebrowTone="ember" title={playbooks.title} aside={<p className="type-body text-muted">{playbooks.intro}</p>} />
        <ul className="grid gap-24 lg:grid-cols-3">
          {playbooks.items.map((p, i) => (
            <li key={p.id} id={p.id} data-reveal style={revealDelay(i)} className="flex scroll-mt-[120px] flex-col gap-12 rounded-md bg-white p-32">
              <h3 className="type-title">{p.title}</h3>
              <p className="type-body text-muted">{p.text}</p>
              <div className="mt-auto flex items-center justify-between gap-16 border-t border-ink/20 pt-16">
                <span className="type-label text-muted">{p.meta}</span>
                <Link href={`/contact?topic=playbook-${p.id}#contact-form`} className="type-ui flex items-center gap-8 underline-offset-4 hover:underline">
                  <Download aria-hidden="true" size={18} strokeWidth={2} />
                  Download
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Most read + newsletter" — numbered list left, monthly-note sign-up right (ink card). */
export function MostRead({ articles }: { articles: Article[] }) {
  // Slugs an editor has unpublished drop out of the list.
  const top = mostRead.flatMap((slug) => articles.filter((a) => a.slug === slug))
  return (
    <section aria-labelledby="most-read-title" className="bg-white text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[minmax(320px,1fr)_minmax(0,560px)] lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-24">
          <h2 id="most-read-title" className="type-label text-ember-text">
            Most read this month
          </h2>
          <ol className="flex flex-col">
            {top.map((a, i) => (
              <li key={a.slug} className="flex items-baseline gap-24 border-t border-ink py-16">
                <span className="type-h3 w-[48px] shrink-0 text-muted">{String(i + 1).padStart(2, '0')}</span>
                <Link href={articleHref(a.slug)} className="type-title flex-1 hover:underline hover:underline-offset-4">
                  {a.shortTitle ?? a.title}
                </Link>
                <span className="type-body-s shrink-0 text-muted">{a.readMinutes} min</span>
              </li>
            ))}
          </ol>
        </div>
        <div id="newsletter" data-reveal style={revealDelay(1)} className="on-dark flex scroll-mt-[120px] flex-col gap-20 self-start rounded-md bg-ink p-40 text-white">
          <Eyebrow tone="lime">{newsletter.eyebrow}</Eyebrow>
          <h2 className="type-h3">{newsletter.title}</h2>
          <p className="type-body text-paper-muted">{newsletter.intro}</p>
          <NewsletterForm />
          <p className="type-body-s text-paper-muted">{newsletter.note}</p>
        </div>
      </div>
    </section>
  )
}
