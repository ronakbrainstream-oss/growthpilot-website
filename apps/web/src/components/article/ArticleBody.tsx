import Image from 'next/image'

import { Button } from '@/components/button/Button'
import { FaqJsonLd, FaqList } from '@/components/faq/FaqList'
import { TextLink } from '@/components/link/TextLink'
import { articleRail, type Article, type Block } from '@/content/insights'
import { solutionBySlug, solutionHref } from '@/content/solutions'

import { ArticleToc } from './ArticleToc'

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case 'h2':
      return (
        <h2 id={b.id} className="type-h3 scroll-mt-[120px] pt-24">
          {b.text}
        </h2>
      )
    case 'p':
      return <p className="type-body-l">{b.text}</p>
    case 'table':
      return (
        <figure className="flex flex-col gap-12">
          <div className="overflow-x-auto rounded-md border border-ink">
            <table className="w-full border-collapse text-left">
              <thead className="bg-paper">
                <tr>
                  {b.head.map((h, i) => (
                    <th key={h} scope="col" className={`type-label p-16 font-normal ${i > 0 ? 'text-right' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-ink/20">
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="type-body p-16 font-normal">
                          {c}
                        </th>
                      ) : (
                        <td key={i} className="type-body p-16 text-right whitespace-nowrap">
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && <figcaption className="type-body-s text-muted">{b.note}</figcaption>}
        </figure>
      )
    case 'quote':
      return (
        <figure className="flex flex-col gap-12 border-l-4 border-ember py-8 pl-24">
          <blockquote className="type-title">{b.text}</blockquote>
          <figcaption className="type-body-s text-muted">{b.source}</figcaption>
        </figure>
      )
    case 'figure':
      return (
        <figure className="flex flex-col gap-12">
          <Image src={b.image.src} alt={b.image.alt} width={b.image.width} height={b.image.height} sizes="(min-width: 1024px) 720px, 100vw" className="aspect-[3/2] w-full rounded-md object-cover" />
          <figcaption className="type-body-s text-muted">{b.caption}</figcaption>
        </figure>
      )
    case 'note':
      return (
        <aside className="flex flex-col gap-12 rounded-md bg-paper p-24">
          <p className="type-label text-ember-text">{b.label}</p>
          <ul className="flex list-disc flex-col gap-8 pl-20">
            {b.items.map((it) => (
              <li key={it} className="type-body">
                {it}
              </li>
            ))}
          </ul>
        </aside>
      )
    case 'steps':
      return (
        <ol className="flex flex-col">
          {b.items.map((it, i) => (
            <li key={it} className="flex items-baseline gap-16 border-t border-ink/20 py-12">
              <span className="type-title w-24 shrink-0 text-ember-text">{i + 1}</span>
              <span className="type-body-l">{it}</span>
            </li>
          ))}
        </ol>
      )
  }
}

/**
 * Figma: "<section> Article body — TOC · article · rail" — sticky TOC (left), article column (720), sticky right rail
 * (free audit + related solution). Order per dev note 01: short answer › body › FAQ › sources › author bio.
 */
export function ArticleBody({ article: a }: { article: Article }) {
  const toc = [
    { id: 'short-answer', label: 'Short answer' },
    ...a.body.flatMap((b) => (b.type === 'h2' ? [{ id: b.id, label: b.text.replace(/, line by line$/, '') }] : [])),
    { id: 'faq', label: 'FAQ' },
    { id: 'sources', label: 'Sources' },
  ]
  const solution = solutionBySlug(a.solution)
  return (
    <section aria-label="Article" className="bg-white text-ink">
      <div className="container-site grid gap-48 py-64 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-40 xl:grid-cols-[200px_minmax(0,720px)_minmax(240px,1fr)] xl:gap-64 lg:py-96">
        <div className="hidden xl:block">
          <ArticleToc items={toc} />
        </div>

        <article className="flex min-w-0 flex-col gap-24">
          <aside id="short-answer" className="flex scroll-mt-[120px] flex-col gap-12 rounded-md border-l-4 border-lime bg-ink p-24 text-white">
            <p className="type-label text-lime">Short answer</p>
            <p className="type-body-l">{a.shortAnswer}</p>
          </aside>

          {a.body.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}

          <h2 id="faq" className="type-h3 scroll-mt-[120px] pt-24">
            FAQ
          </h2>
          <FaqList items={a.faq} />

          <div id="sources" className="flex scroll-mt-[120px] flex-col gap-12 border-t border-ink pt-24">
            <h2 className="type-label">Sources</h2>
            <ol className="flex list-decimal flex-col gap-8 pl-20">
              {a.sources.map((s) => (
                <li key={s} className="type-body-s text-muted">
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex gap-16 rounded-md bg-paper p-24">
            <span aria-hidden="true" className="type-title flex size-56 shrink-0 items-center justify-center rounded-sm bg-ink text-lime">
              {a.author.initials}
            </span>
            <div className="flex flex-col gap-4">
              <p className="type-ui">
                {a.author.name} — {a.author.role}
              </p>
              <p className="type-body-s text-muted">{a.author.bio}</p>
            </div>
          </div>
        </article>

        <aside aria-label="Next steps" className="flex flex-col gap-24 self-start lg:sticky lg:top-[120px]">
          <div className="on-dark flex flex-col gap-12 rounded-md bg-ink p-24 text-white">
            <p className="type-label text-lime">{articleRail.audit.eyebrow}</p>
            <p className="type-title">{articleRail.audit.title}</p>
            <p className="type-body-s text-paper-muted">{articleRail.audit.text}</p>
            <div>
              <Button href={articleRail.audit.cta.href} variant="lime">
                {articleRail.audit.cta.label}
              </Button>
            </div>
          </div>
          {solution && (
            <div className="flex flex-col gap-8 rounded-md border border-ink p-24">
              <p className="type-label text-ember-text">Related solution</p>
              <p className="type-title">{solution.name}</p>
              <p className="type-body-s text-muted">Live in {solution.plan.title.replace('Live in ', '')} · try the demo on WhatsApp</p>
              <TextLink href={solutionHref(solution.slug)}>See the solution</TextLink>
            </div>
          )}
        </aside>
      </div>
      <FaqJsonLd items={a.faq} />
    </section>
  )
}
