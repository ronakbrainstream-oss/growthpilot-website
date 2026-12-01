// TEMPORARY foundation preview (colours + type scale) so Header/Footer can be reviewed in context.
// Replaced by the real Home template in a later PR.

const colours = ['ink', 'ink2', 'paper', 'white', 'lime', 'ember', 'ember-text', 'muted', 'paper-muted'] as const
const swatch: Record<(typeof colours)[number], string> = {
  ink: 'bg-ink',
  ink2: 'bg-ink2',
  paper: 'bg-paper',
  white: 'bg-white',
  lime: 'bg-lime',
  ember: 'bg-ember',
  'ember-text': 'bg-ember-text',
  muted: 'bg-muted',
  'paper-muted': 'bg-paper-muted',
}
const type = [
  ['type-display', 'Display 112'],
  ['type-h1', 'H1 72'],
  ['type-h2', 'H2 60'],
  ['type-h3', 'H3 32'],
  ['type-title', 'Title 24'],
  ['type-body-l', 'Body L 20'],
  ['type-body', 'Body 17'],
  ['type-body-s', 'Body S 16'],
  ['type-ui', 'UI 16'],
  ['type-label', 'Label 14'],
] as const

export default function FoundationPreview() {
  return (
    <div className="container-site flex flex-col gap-64 py-96">
      <section className="flex flex-col gap-16">
        <p className="type-label text-ember-text">Foundation preview</p>
        <h1 className="type-h1">Design tokens, fonts and type scale from Figma.</h1>
        <p className="type-body-l max-w-[760px] text-muted">
          Temporary page to review the shared Header and Footer. Every colour, size and font below comes from
          design/tokens/tokens.json.
        </p>
      </section>

      <section aria-label="Colours" className="grid grid-cols-3 gap-16 md:grid-cols-9">
        {colours.map((c) => (
          <div key={c} className="flex flex-col gap-8">
            <div className={`h-80 rounded-md ring-1 ring-ink/10 ${swatch[c]}`} />
            <span className="type-label text-muted">{c}</span>
          </div>
        ))}
      </section>

      <section aria-label="Type scale" className="flex flex-col gap-24">
        {type.map(([cls, label]) => (
          <div key={cls} className="flex flex-col gap-4 border-t border-ink/12 pt-16 md:flex-row md:items-baseline md:gap-32">
            <span className="type-label w-[160px] shrink-0 text-muted">{label}</span>
            <span className={cls}>Built to move one number.</span>
          </div>
        ))}
      </section>
    </div>
  )
}
