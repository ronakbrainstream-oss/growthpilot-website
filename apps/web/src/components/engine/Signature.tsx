import { ArrowRight, Check, Undo2 } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { Signature as SignatureData } from '@/content/engine-hubs'

type Of<K extends SignatureData['kind']> = Extract<SignatureData, { kind: K }>

/**
 * The one section only this engine has (design-assets/engine-hub-differentiation.md).
 * Sits on white between Services (paper) and Results (ink). Figma: "<section> Signature — …" in each engine frame.
 */
export function Signature({ signature }: { signature: SignatureData }) {
  return (
    <section aria-labelledby="signature-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        {signature.kind === 'workflow' && <Workflow s={signature} />}
        {signature.kind === 'stack' && <Stack s={signature} />}
        {signature.kind === 'report' && <Report s={signature} />}
        {signature.kind === 'reliability' && <Reliability s={signature} />}
      </div>
    </section>
  )
}

function Head({ s, className = '' }: { s: SignatureData; className?: string }) {
  return (
    <div data-reveal className={`flex flex-col gap-16 ${className}`}>
      <Eyebrow tone="ember">{s.eyebrow}</Eyebrow>
      <h2 id="signature-title" className="type-mobile-h2 lg:type-h2">
        {s.title}
      </h2>
      <p className="type-body-l text-muted">{s.intro}</p>
    </div>
  )
}

const pill = 'type-label rounded-pill px-[10px] py-4 uppercase'
const num = (i: number) => String(i + 1).padStart(2, '0')

/* ---------- Automate: one enquiry, start to finish ---------- */
function Workflow({ s }: { s: Of<'workflow'> }) {
  return (
    <>
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-48">
        <Head s={s} className="lg:max-w-[880px] lg:flex-1" />
        <p data-reveal className={`${pill} self-start border border-ink/20 lg:shrink-0 lg:self-auto`}>
          Example · {s.example}
        </p>
      </div>
      <ol className="grid gap-16 lg:grid-cols-5">
        {s.steps.map((st, i) => {
          const dark = Boolean(st.checkpoint)
          return (
            <li
              key={st.title}
              data-reveal
              style={revealDelay(i + 1)}
              className={`flex flex-col gap-12 rounded-md p-24 pb-[28px] ${dark ? 'on-dark bg-ink text-white' : 'bg-paper'}`}
            >
              <div className="flex items-center justify-between gap-12">
                <span className={`type-label ${dark ? 'text-paper-muted' : 'text-muted'}`}>{num(i)}</span>
                <span className={`${pill} ${dark ? 'bg-lime text-ink' : 'border border-ink/20'}`}>{st.actor}</span>
              </div>
              {dark && <p className="type-label text-lime uppercase">Human checkpoint</p>}
              <h3 className="type-title">{st.title}</h3>
              <p className={`type-body ${dark ? 'text-paper-muted' : 'text-muted'}`}>{st.text}</p>
            </li>
          )
        })}
      </ol>
      <dl
        data-reveal
        className="flex flex-col gap-16 rounded-md border border-ink/20 px-32 py-[28px] lg:flex-row lg:items-center lg:gap-40"
      >
        {(['Before', 'After'] as const).map((label, i) => {
          const item = i === 0 ? s.before : s.after
          return (
            <div key={label} className="flex flex-wrap items-center gap-x-20 gap-y-4">
              {i > 0 && <ArrowRight aria-hidden="true" size={24} className="mr-20 hidden text-muted lg:block" />}
              <dt className="type-label text-muted uppercase">{label}</dt>
              <dd className="type-h3 m-0">{item.value}</dd>
              <dd className="type-body m-0 text-muted">{item.label}</dd>
            </div>
          )
        })}
      </dl>
    </>
  )
}

/* ---------- Build: stack blueprint ---------- */
function Stack({ s }: { s: Of<'stack'> }) {
  return (
    <div className="grid gap-48 lg:grid-cols-[minmax(0,440px)_minmax(320px,1fr)] lg:gap-80">
      <div className="flex flex-col gap-40">
        <Head s={s} />
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16 rounded-md bg-paper p-[28px]">
          <h3 className="type-label text-muted uppercase">At handover, you get</h3>
          <ul className="flex flex-col gap-12">
            {s.handover.map((h) => (
              <li key={h} className="type-body flex items-start gap-12">
                <Check aria-hidden="true" size={20} strokeWidth={2} className="mt-[2px] shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ol data-reveal style={revealDelay(1)} className="self-start overflow-hidden rounded-md border border-ink">
        {s.layers.map((l, i) => (
          <li
            key={l.name}
            className={`grid gap-16 px-24 py-[28px] lg:grid-cols-[200px_1fr] lg:gap-32 lg:px-32 ${i > 0 ? 'border-t border-ink' : ''}`}
          >
            <div className="flex flex-col gap-[6px]">
              <span className="type-label text-muted">Layer {num(i)}</span>
              <h3 className="type-title">{l.name}</h3>
            </div>
            <div className="flex flex-col gap-[14px]">
              <ul className="flex flex-wrap gap-8" aria-label={`${l.name} tools`}>
                {l.items.map((t) => (
                  <li key={t} className="type-body rounded-pill bg-paper px-[14px] py-[6px]">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="type-body text-muted">{l.why}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- Grow: annotated sample monthly report ---------- */
function Badge({ n, dark = true }: { n: number; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`type-label flex size-[28px] shrink-0 items-center justify-center rounded-pill ${
        dark ? 'bg-ink text-white' : 'bg-white text-ink'
      }`}
    >
      {n}
    </span>
  )
}

function Report({ s }: { s: Of<'report'> }) {
  const max = Math.max(...s.channels.map((c) => c.leads))
  return (
    <>
      <Head s={s} className="lg:max-w-[880px]" />
      <div className="grid gap-48 lg:grid-cols-[minmax(320px,1fr)_minmax(0,400px)] lg:gap-64">
        <figure
          data-reveal
          style={revealDelay(1)}
          aria-label={s.period}
          className="flex flex-col gap-[28px] rounded-md border border-ink p-24 lg:p-32"
        >
          <div className="flex flex-col gap-12 border-b border-ink/20 pb-20 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4">
              <p className="type-label text-muted">growthpilot · Monthly report</p>
              <p className="type-title">Your pipeline this month</p>
            </div>
            <p className={`${pill} self-start border border-ink/20 lg:self-auto`}>{s.period}</p>
          </div>

          <dl className="grid gap-16 lg:grid-cols-3">
            {s.kpis.map((k, i) => (
              <div key={k.label} className="flex flex-col gap-[6px] rounded-sm bg-paper p-20">
                <div className="flex min-h-[28px] items-center justify-between gap-8">
                  <dt className="type-label text-muted uppercase">{k.label}</dt>
                  {i === 0 && <Badge n={1} />}
                </div>
                <dd className="type-h3 m-0">{k.value}</dd>
                <dd className="type-body m-0 text-muted">{k.delta}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-[14px]">
            <div className="flex items-center justify-between">
              <p className="type-label text-muted uppercase">Qualified leads by channel</p>
              <Badge n={2} />
            </div>
            <ul className="flex flex-col gap-[14px]">
              {s.channels.map((c) => (
                <li key={c.name} className="grid grid-cols-[120px_1fr_40px] items-center gap-16 lg:grid-cols-[150px_1fr_40px]">
                  <span className="type-body">{c.name}</span>
                  <span aria-hidden="true" className="h-16 overflow-hidden rounded-[4px] bg-paper">
                    <span className="block h-full rounded-[4px] bg-ink" style={{ width: `${(c.leads / max) * 100}%` }} />
                  </span>
                  <span className="type-body text-right">{c.leads}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between gap-16 border-t border-ink/20 pt-20">
            <p className="type-body">Next month: 3 changes, agreed with you before we spend.</p>
            <Badge n={3} />
          </div>
        </figure>

        <ol className="flex flex-col gap-32">
          {s.notes.map((n, i) => (
            <li key={n.title} data-reveal style={revealDelay(i + 2)} className="flex gap-16">
              <Badge n={i + 1} />
              <div className="flex flex-col gap-[6px]">
                <h3 className="type-title">{n.title}</h3>
                <p className="type-body text-muted">{n.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

/* ---------- Scale: reliability & cost ---------- */
function Reliability({ s }: { s: Of<'reliability'> }) {
  return (
    <>
      <Head s={s} className="lg:max-w-[880px]" />
      <ul className="grid gap-16 lg:grid-cols-4">
        {s.metrics.map((m, i) => (
          <li key={m.label} data-reveal style={revealDelay(i + 1)} className="flex flex-col gap-8 rounded-md bg-paper p-[28px]">
            <p className="type-mobile-h2 lg:type-h2">{m.value}</p>
            <p className="type-body">{m.label}</p>
            <p className="type-body border-t border-ink/20 pt-12 text-muted">{m.note}</p>
          </li>
        ))}
        <li data-reveal style={revealDelay(4)} className="on-dark flex flex-col gap-8 rounded-md bg-ink p-[28px] text-white">
          <p className="type-label text-paper-muted uppercase">{s.cost.label}</p>
          <p className="flex flex-wrap items-center gap-12">
            <span className="type-h3 text-paper-muted">
              <span className="sr-only">Before: </span>
              {s.cost.before}
            </span>
            <ArrowRight aria-hidden="true" size={24} className="text-paper-muted" />
            <span className="type-mobile-h2 lg:type-h2">
              <span className="sr-only">After: </span>
              {s.cost.after}
            </span>
          </p>
        </li>
      </ul>
      <ol
        data-reveal
        aria-label="Stage-gated migration with rollback"
        className="grid overflow-hidden rounded-md border border-ink lg:grid-cols-4"
      >
        {s.stages.map((g, i) => (
          <li
            key={g.title}
            className={`flex flex-col gap-12 p-[28px] ${i > 0 ? 'border-t border-ink lg:border-t-0 lg:border-l' : ''}`}
          >
            <span className="type-label text-muted">Stage {num(i)}</span>
            <h3 className="type-title">{g.title}</h3>
            <p className="type-body text-muted">{g.text}</p>
            <p className="type-body mt-auto flex items-start gap-8 rounded-sm bg-paper px-12 py-[10px] lg:min-h-[66px]">
              <Undo2 aria-hidden="true" size={18} strokeWidth={2} className="mt-[3px] shrink-0" />
              <span>Rollback: {g.rollback}</span>
            </p>
          </li>
        ))}
      </ol>
    </>
  )
}
