import Link from 'next/link'

import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/site'

export type Crumb = { label: string; href: string }

/**
 * Figma: "Breadcrumb" (Theme=Dark/Light, BreadcrumbList). Last item is the current page.
 * Outputs BreadcrumbList structured data with the same items.
 */
export function Breadcrumb({ items, theme = 'light' }: { items: Crumb[]; theme?: 'dark' | 'light' }) {
  const muted = theme === 'dark' ? 'text-paper-muted' : 'text-muted'
  const current = theme === 'dark' ? 'text-white' : 'text-ink'
  return (
    <nav aria-label="Breadcrumb">
      <ol className="type-body-s flex flex-wrap items-center gap-8">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.href} className="flex items-center gap-8">
              {last ? (
                <span aria-current="page" className={current}>
                  {c.label}
                </span>
              ) : (
                <>
                  <Link href={c.href} className={`${muted} underline-offset-4 hover:underline`}>
                    {c.label}
                  </Link>
                  <span aria-hidden="true" className={muted}>
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            item: absoluteUrl(c.href),
          })),
        }}
      />
    </nav>
  )
}
