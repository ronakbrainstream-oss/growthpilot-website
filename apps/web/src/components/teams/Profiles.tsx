import { ShieldCheck } from 'lucide-react'

import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { profiles, profilesCta } from '@/content/dedicated-teams'

/**
 * Figma: "<section> Sample profiles (anonymised)" (71:10164) — three DUMMY profiles with a monogram (no photo until
 * consent), stack, recent work, time-zone overlap and availability.
 */
export function Profiles() {
  return (
    <section aria-labelledby="profiles-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-80">
          <div className="flex flex-col gap-16 lg:max-w-[760px]">
            <Eyebrow tone="ember">{profiles.eyebrow}</Eyebrow>
            <h2 id="profiles-title" className="type-mobile-h2 lg:type-h2">
              {profiles.title}
            </h2>
          </div>
          <Button href={profilesCta.href} variant="primary" className="self-start lg:self-auto">
            {profilesCta.label}
          </Button>
        </div>
        <ul className="grid gap-24 lg:grid-cols-3">
          {profiles.items.map((p, i) => {
            const rows = [
              { label: 'Stack', value: p.stack },
              { label: 'Recently shipped', value: p.shipped },
              { label: 'Time-zone overlap', value: p.overlap },
              { label: 'Available', value: p.available },
            ]
            return (
              <li key={p.initials} data-reveal style={revealDelay(i)} className="flex flex-col gap-16 rounded-md bg-white p-[28px]">
                <div className="flex items-center gap-[14px]">
                  <span aria-hidden="true" className="type-ui grid size-52 shrink-0 place-items-center rounded-full bg-ink text-lime">
                    {p.initials}
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <h3 className="type-title">{p.role}</h3>
                    <span className="type-body-s text-muted">{p.meta}</span>
                  </span>
                </div>
                <dl className="flex flex-col gap-16">
                  {rows.map((r) => (
                    <div key={r.label} className="flex flex-col gap-4 border-t border-ink pt-12">
                      <dt className="type-label text-muted">{r.label}</dt>
                      <dd className="type-body-s m-0">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="type-body-s mt-auto flex items-center gap-[6px] text-ember-text">
                  <ShieldCheck aria-hidden="true" size={16} strokeWidth={2} />
                  {profiles.vetted}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
