import { Minus, Plus } from 'lucide-react'

export type FaqItem = { q: string; a: string }

/**
 * Figma: "FAQ item" (State=Open/Closed). Native <details>, so it works without JavaScript and
 * the answers stay in the HTML for search engines and AI assistants. First item open, as in Figma.
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-ink">
      {items.map((item, i) => (
        <details
          key={item.q}
          name="faq"
          open={i === 0}
          className="faq-item group border-b border-ink py-[28px]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-24 rounded-sm [&::-webkit-details-marker]:hidden">
            <h3 className="type-title">{item.q}</h3>
            <span
              aria-hidden="true"
              className="grid size-44 shrink-0 place-items-center rounded-full border border-ink transition-colors
                duration-[var(--duration-fast)] group-open:bg-ink group-open:text-paper"
            >
              <Plus size={20} strokeWidth={2} className="group-open:hidden" />
              <Minus size={20} strokeWidth={2} className="hidden group-open:block" />
            </span>
          </summary>
          <p className="type-body max-w-[756px] pt-16 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

/** FAQPage structured data for the same questions (must match the visible text). */
export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
