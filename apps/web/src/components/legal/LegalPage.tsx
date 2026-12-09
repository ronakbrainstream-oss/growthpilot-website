import type { ReactNode } from 'react'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Eyebrow } from '@/components/section/Eyebrow'
import { JsonLd } from '@/components/seo/JsonLd'
import type { LegalBlock, LegalDoc } from '@/content/legal'
import { orgRef } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Turns email addresses in plain text into mailto links. */
function withLinks(text: string): ReactNode {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+[a-z])/i)
  return parts.map((p, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${p}`} className="underline underline-offset-4 hover:text-ember-text">
        {p}
      </a>
    ) : (
      p
    ),
  )
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p className="type-body">{withLinks(block)}</p>
  if ('list' in block)
    return (
      <ul className="type-body flex list-disc flex-col gap-8 pl-24 marker:text-ember-text">
        {block.list.map((item) => (
          <li key={item}>{withLinks(item)}</li>
        ))}
      </ul>
    )
  return (
    // Wide tables scroll inside their own box, so the page never scrolls sideways on phones.
    <div className="overflow-x-auto rounded-md ring-1 ring-inset ring-ink/12" tabIndex={0} role="region" aria-label="Table">
      <table className="type-body-s w-full min-w-[560px] border-collapse text-left">
        <thead className="bg-paper">
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col" className="type-label px-16 py-12 text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row.join('|')} className="border-t border-ink/12 align-top">
              {row.map((cell, i) => (
                <td key={i} className={`px-16 py-12 ${i === 0 ? 'font-medium' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Privacy, Terms and Cookies — no Figma design. Dark hero like the other templates, then a sticky table of contents
 * (desktop) beside numbered sections. `aside` adds a box under the contents (Cookie settings on /cookies).
 */
export function LegalPage({ doc, path, aside }: { doc: LegalDoc; path: string; aside?: ReactNode }) {
  return (
    <>
      <section aria-labelledby="legal-title" className="on-dark bg-ink text-white">
        <div className="container-site hero-fade flex flex-col gap-48 pt-40 pb-80 lg:pb-96">
          <Breadcrumb
            theme="dark"
            items={[
              { label: 'Home', href: '/' },
              { label: doc.title, href: path },
            ]}
          />
          <div className="flex max-w-[860px] flex-col gap-24">
            <Eyebrow tone="lime">{doc.eyebrow}</Eyebrow>
            <h1 id="legal-title" className="type-mobile-display lg:type-h2">
              {doc.title}
            </h1>
            <p className="type-body-l text-paper-muted">{doc.intro}</p>
            <p className="type-body-s text-paper-muted">
              Last updated <time dateTime={doc.updated}>{dateLabel(doc.updated)}</time>
            </p>
          </div>
        </div>
      </section>

      <div className="bg-white text-ink">
        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-48 py-64 lg:grid-cols-[280px_minmax(0,760px)] lg:gap-96 lg:py-96">
          <aside className="flex flex-col gap-24 lg:sticky lg:top-[120px] lg:self-start">
            <nav aria-labelledby="legal-toc-title" className="flex flex-col gap-12 rounded-md bg-paper p-20">
              <h2 id="legal-toc-title" className="type-label text-muted">
                On this page
              </h2>
              <ol className="flex flex-col gap-8">
                {doc.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="type-body-s flex gap-8 underline-offset-4 hover:underline">
                      <span className="w-20 shrink-0 text-muted tabular-nums">{i + 1}.</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {aside}
          </aside>

          <article className="flex flex-col gap-56">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="flex scroll-mt-[120px] flex-col gap-16">
                <h2 id={`${s.id}-title`} className="type-h3 flex gap-12">
                  <span className="text-ember-text tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: doc.title,
          url: absoluteUrl(path),
          dateModified: doc.updated,
          inLanguage: 'en',
          publisher: orgRef,
        }}
      />
    </>
  )
}
