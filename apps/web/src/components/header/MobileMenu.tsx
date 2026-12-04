'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'

import { Button } from '@/components/button/Button'
import { engineHref, engines } from '@/content/service-catalogue'
import type { SiteNavigation } from '@/lib/cms'

/** Figma: Header — Mobile ("Book a call" + menu). Full-screen panel below the header on < lg screens. */
type MobileMenuProps = {
  dark?: boolean
  items: SiteNavigation['primary']
  contact: SiteNavigation['contact']
  cta: SiteNavigation['cta']
}

export function MobileMenu({ dark = true, items, contact, cta: headerCta }: MobileMenuProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="flex items-center gap-8 lg:hidden">
      <Link
        href={headerCta.href}
        className="type-ui inline-flex h-[42px] items-center rounded-pill bg-lime px-[14px] whitespace-nowrap text-ink"
      >
        {headerCta.shortLabel}
      </Link>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className={`grid size-44 place-items-center rounded-sm ring-1 ring-inset ${dark ? 'ring-white/25' : 'ring-ink/20'}`}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        // Lenis smooth scroll captures the mouse wheel page-wide; this lets the open panel scroll on its own.
        data-lenis-prevent
        className={`fixed inset-x-0 top-[64px] bottom-0 overflow-y-auto overscroll-contain ${dark ? 'bg-ink text-white' : 'bg-paper text-ink'}`}
      >
        <nav aria-label="Mobile" className="container-site flex flex-col gap-32 py-32">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li
                key={item.href}
                className={`border-b ${dark ? 'border-white/12' : 'border-ink/12'}`}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="type-title block py-16"
                >
                  {item.label}
                </Link>
                {item.href === '/services' && (
                  <ul className="flex flex-col pb-12 pl-16">
                    {engines.map((e) => (
                      <li key={e.key}>
                        <Link
                          href={engineHref(e.key)}
                          onClick={() => setOpen(false)}
                          className={`type-body block py-8 ${dark ? 'text-paper-muted' : 'text-muted'}`}
                        >
                          {e.name} — {e.summary}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li>
              <Link
                href={contact.href}
                onClick={() => setOpen(false)}
                className="type-title block py-16"
              >
                {contact.label}
              </Link>
            </li>
          </ul>
          <Button href={headerCta.href} variant="lime" className="self-start">
            {headerCta.label}
          </Button>
        </nav>
      </div>
    </div>
  )
}
