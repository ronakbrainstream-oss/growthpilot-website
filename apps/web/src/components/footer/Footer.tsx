import Link from 'next/link'
import { ArrowUpRight, Check, Mail, Phone, Star } from 'lucide-react'

import { CookieSettingsButton } from '@/components/cookies/CookieConsent'
import { Logo } from '@/components/logo/Logo'
import { getFactSheet, getNavigation } from '@/lib/cms'
import { AskAi } from './AskAi'
import { SocialIcon } from './SocialIcon'

/**
 * Figma: Footer Theme=Light — white, padding 80/48/40, gap 56.
 * Columns (brand 320 + 4 link columns) · big logo on black block (aria-hidden) · trust row · legal row.
 */
export async function Footer() {
  const [{ footerColumns, legal }, company] = await Promise.all([getNavigation(), getFactSheet()])
  const year = new Date().getFullYear()
  return (
    <footer className="bg-white text-ink" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-site flex flex-col gap-48 pt-64 pb-40 lg:gap-56 lg:pt-[80px]">
        {/* Columns */}
        <div className="grid gap-40 md:grid-cols-2 lg:grid-cols-[320px_repeat(4,minmax(0,1fr))]">
          <div className="flex flex-col gap-20">
            <Logo tone="onLight" />
            <p className="type-body-s max-w-[300px] text-muted">{company.tagline}</p>
            <address className="flex flex-col gap-[10px] not-italic">
              <a href={`mailto:${company.email}`} className="type-body-s inline-flex items-center gap-[10px] hover:underline">
                <Mail aria-hidden="true" size={18} /> {company.email}
              </a>
              {company.phone && (
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="type-body-s inline-flex items-center gap-[10px] hover:underline">
                  <Phone aria-hidden="true" size={18} /> {company.phone}
                </a>
              )}
            </address>
            <ul className="flex gap-8" aria-label="Social media">
              {company.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="grid size-36 place-items-center rounded-full ring-1 ring-inset ring-ink/15 transition-colors
                      duration-[var(--duration-fast)] hover:bg-ink hover:text-lime"
                  >
                    <SocialIcon name={s.name} size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-[14px]">
              <h3 className="type-label text-muted">{col.heading}</h3>
              <ul className="flex flex-col gap-[14px]">
                {col.links.map((l) => (
                  <li key={`${l.label}-${l.href}`} className="flex flex-wrap items-center gap-8">
                    <Link href={l.href} className="type-body-s underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                    {l.tag && (
                      <span className="type-label rounded-pill bg-lime px-8 py-[3px] text-ink">{l.tag}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <AskAi companyName={company.name} />

        {/* Big logo on black block — decorative */}
        <div
          aria-hidden="true"
          className="flex items-center gap-16 overflow-hidden rounded-md bg-ink px-24 py-32 md:gap-24 lg:pl-[74px]"
        >
          <span className="grid aspect-square w-[clamp(56px,9vw,132px)] shrink-0 place-items-center rounded-md bg-lime">
            <span className="aspect-square w-1/3 rounded-full bg-ink" />
          </span>
          <span className="font-display text-[clamp(48px,11vw,168px)] leading-none font-semibold tracking-[-0.04em] text-paper">
            growthpilot<span className="font-serif font-normal text-lime italic">.ai</span>
          </span>
        </div>

        {/* Trust row */}
        <div className="flex flex-col gap-16 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-12" aria-label="Ratings">
            {company.ratings.map((r) => {
              const chip = 'type-body-s inline-flex items-center gap-[6px] rounded-pill px-12 py-8 ring-1 ring-inset ring-ink/15'
              const content = (
                <>
                  <span className="font-medium">{r.source}</span> {r.score}
                  <Star aria-hidden="true" size={14} className="fill-star-on-light text-star-on-light" />
                  <span className="sr-only"> out of 5</span>
                </>
              )
              return (
                <li key={r.source}>
                  {/* Link only when the CMS has a profile URL (FactSheet → Proof); otherwise a plain chip. */}
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${r.source}: rated ${r.score} out of 5. Read our reviews (opens in a new tab)`}
                      className={`${chip} transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-paper`}
                    >
                      {content}
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  ) : (
                    <span className={chip}>{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
          <ul className="flex flex-wrap gap-x-20 gap-y-8">
            {company.trust.map((t) => (
              <li key={t} className="type-body-s inline-flex items-center gap-[6px] text-muted">
                <Check aria-hidden="true" size={16} className="text-ink" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Legal row */}
        <div className="flex flex-col gap-12 border-t border-ink/12 pt-24 md:flex-row md:items-center md:justify-between">
          <p className="type-body-s text-muted">© {year} {company.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-16 gap-y-8">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="type-body-s text-muted hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="type-body-s text-muted hover:text-ink hover:underline" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
