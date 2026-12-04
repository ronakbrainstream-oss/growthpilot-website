import { ShieldCheck } from 'lucide-react'

import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { models } from '@/content/services-page'

/** Figma: "<section> How we engage — 3 models" (69:4664). Middle card (retainer) is the featured white card. */
export function Models() {
  return (
    <section aria-labelledby="models-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[880px]">
          <Eyebrow tone="lime">{models.eyebrow}</Eyebrow>
          <h2 id="models-title" className="type-mobile-h2 lg:type-h2">
            {models.title}
          </h2>
          <p className="type-body-l text-paper-muted">{models.intro}</p>
        </div>

        {/* Desktop: each card is a 5-row subgrid, so title, "best for", list, footnote and link line up across cards. */}
        <ul className="grid gap-24 lg:grid-cols-3 lg:gap-y-20">
          {models.items.map((m, i) => {
            const light = Boolean(m.featured)
            return (
              <li
                key={m.name}
                data-reveal
                style={revealDelay(i + 1)}
                className={`flex flex-col gap-20 rounded-md p-32 lg:row-span-5 lg:grid lg:grid-rows-subgrid ${
                  light ? 'bg-white text-ink' : 'border border-white/20 bg-ink2 text-white'
                }`}
              >
                <h3 className="flex flex-col gap-20">
                  <span className={`type-label uppercase ${light ? 'text-ember-text' : 'text-lime'}`}>{m.name}</span>
                  <span className="type-title">{m.title}</span>
                </h3>
                <p className={`type-body-s ${light ? 'text-muted' : 'text-paper-muted'}`}>{m.bestFor}</p>
                <ul className={`border-b ${light ? 'border-ink/20' : 'border-white/20'}`}>
                  {m.points.map((p) => (
                    <li
                      key={p}
                      className={`type-body-s flex items-center gap-[10px] border-t py-[10px] ${
                        light ? 'border-ink/20' : 'border-white/20'
                      }`}
                    >
                      <ShieldCheck
                        aria-hidden="true"
                        size={16}
                        strokeWidth={2}
                        className={`shrink-0 ${light ? 'text-ink' : 'text-lime'}`}
                      />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className={`type-label normal-case ${light ? 'text-muted' : 'text-paper-muted'}`}>{m.footnote}</p>
                {m.link && (
                  <TextLink href={m.link.href} tone="plainDark" className="self-start">
                    {m.link.label}
                  </TextLink>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
