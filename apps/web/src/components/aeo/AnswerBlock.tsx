import { Blocks, Clock, ShieldCheck, type LucideIcon } from 'lucide-react'

type FactIcon = 'clock' | 'blocks' | 'shield'

type AnswerBlockProps = {
  question: string
  answer: string
  updated: { iso: string; label: string }
  reviewer: string
  facts: { label: string; value: string; icon?: FactIcon }[]
  /** Pill text. Service detail uses "Quick answer" (Figma 26:4147). */
  tag?: string
}

const factIcons: Record<FactIcon, LucideIcon> = { clock: Clock, blocks: Blocks, shield: ShieldCheck }

/**
 * Figma: "AEO answer block" (shared component, used after the hero on 10 pages).
 * A direct 40–60 word answer that search engines and AI assistants can quote, with date + reviewer for trust.
 * Facts with an icon use the Service detail "Key facts" style (lime icon tile, muted label, white value).
 */
export function AnswerBlock({ question, answer, updated, reviewer, facts, tag = 'Short answer' }: AnswerBlockProps) {
  const withIcons = facts.some((f) => f.icon)
  return (
    <div
      data-reveal
      className={`on-dark flex flex-col gap-32 rounded-md bg-ink p-24 lg:flex-row lg:items-center ${
        withIcons ? 'lg:gap-64 lg:p-48' : 'lg:gap-48 lg:p-40'
      }`}
    >
      <div className="flex flex-col gap-16 lg:max-w-[816px] lg:flex-1">
        <span className="type-label self-start rounded-pill bg-lime px-[10px] py-4 text-ink">{tag}</span>
        <h2 id="short-answer" className="type-h3 text-white">
          {question}
        </h2>
        <p className="type-body-l text-paper-muted">{answer}</p>
        <p className="type-body-s text-paper-muted">
          Updated <time dateTime={updated.iso}>{updated.label}</time> · Reviewed by {reviewer}
        </p>
      </div>
      <dl className={`flex flex-col ${withIcons ? 'gap-12 lg:w-[420px]' : 'gap-8 lg:w-[400px]'} lg:shrink-0`}>
        {facts.map((f) => {
          const Icon = f.icon ? factIcons[f.icon] : null
          return Icon ? (
            <div key={f.label} className="flex items-center gap-16 rounded-md bg-ink2 px-20 py-16">
              <span className="grid size-40 shrink-0 place-items-center rounded-md bg-lime text-ink">
                <Icon aria-hidden="true" size={20} strokeWidth={2} />
              </span>
              <span className="flex flex-col-reverse gap-[2px]">
                <dd className="type-ui m-0 text-white">{f.value}</dd>
                <dt className="type-label text-paper-muted">{f.label}</dt>
              </span>
            </div>
          ) : (
            <div key={f.label} className="flex flex-col gap-4 rounded-sm bg-ink2 px-16 py-[14px]">
              <dt className="type-label text-lime">{f.label}</dt>
              <dd className="type-body-s m-0 text-white">{f.value}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
