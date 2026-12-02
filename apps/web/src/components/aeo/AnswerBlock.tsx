type AnswerBlockProps = {
  question: string
  answer: string
  updated: { iso: string; label: string }
  reviewer: string
  facts: { label: string; value: string }[]
}

/**
 * Figma: "AEO answer block" (shared component, used after the hero on 10 pages).
 * A direct 40–60 word answer that search engines and AI assistants can quote, with date + reviewer for trust.
 */
export function AnswerBlock({ question, answer, updated, reviewer, facts }: AnswerBlockProps) {
  return (
    <div
      data-reveal
      className="on-dark flex flex-col gap-32 rounded-md bg-ink p-24 lg:flex-row lg:items-center lg:gap-48 lg:p-40"
    >
      <div className="flex flex-col gap-16 lg:max-w-[816px] lg:flex-1">
        <span className="type-label self-start rounded-pill bg-lime px-[10px] py-4 text-ink">
          Short answer
        </span>
        <h2 id="short-answer" className="type-h3 text-white">
          {question}
        </h2>
        <p className="type-body-l text-paper-muted">{answer}</p>
        <p className="type-body-s text-paper-muted">
          Updated <time dateTime={updated.iso}>{updated.label}</time> · Reviewed by {reviewer}
        </p>
      </div>
      <dl className="flex flex-col gap-8 lg:w-[400px] lg:shrink-0">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-4 rounded-sm bg-ink2 px-16 py-[14px]">
            <dt className="type-label text-lime">{f.label}</dt>
            <dd className="type-body-s m-0 text-white">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
