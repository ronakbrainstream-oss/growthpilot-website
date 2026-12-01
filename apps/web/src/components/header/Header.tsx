import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

import { Button } from '@/components/button/Button'
import { Logo } from '@/components/logo/Logo'
import { getNavigation } from '@/lib/cms'
import { MobileMenu } from './MobileMenu'

type HeaderProps = {
  /** Figma: Header Theme=Dark (default on all live pages) / Theme=Light. */
  theme?: 'dark' | 'light'
}

/**
 * Site header — 97px desktop (20px vertical padding), 48px side padding, bottom border 12% white (dark) / 12% ink (light).
 * Mega menus (Services, Industries, Resources, Company) are wired in a later PR; for now the items link to their hubs.
 */
export async function Header({ theme = 'dark' }: HeaderProps) {
  const { primary, contact, cta } = await getNavigation()
  const dark = theme === 'dark'
  return (
    <header
      className={`${dark ? 'on-dark bg-ink text-white border-white/12' : 'bg-paper text-ink border-ink/12'}
        sticky top-0 z-50 border-b`}
    >
      <a
        href="#main"
        className="type-ui sr-only rounded-sm bg-lime px-16 py-8 text-ink focus:not-sr-only focus:absolute focus:top-8 focus:left-8 focus:z-50"
      >
        Skip to content
      </a>

      <div className="container-site flex h-[63px] items-center justify-between lg:h-[96px]">
        <Logo tone={dark ? 'onDark' : 'onLight'} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`type-ui inline-flex items-center gap-[6px] rounded-sm px-12 py-8 transition-colors
                    duration-[var(--duration-fast)] ease-standard ${dark ? 'hover:bg-white/8' : 'hover:bg-ink/6'}`}
                >
                  {item.label}
                  {item.hasMenu && <ChevronDown aria-hidden="true" size={14} strokeWidth={2.25} className="opacity-80" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-16">
          <Link
            href={contact.href}
            className={`type-ui hidden rounded-sm px-12 py-8 transition-colors duration-[var(--duration-fast)] lg:inline-flex
              ${dark ? 'hover:bg-white/8' : 'hover:bg-ink/6'}`}
          >
            {contact.label}
          </Link>
          <div className="hidden lg:block">
            <Button href={cta.href} variant="lime">
              {cta.label}
            </Button>
          </div>
          <MobileMenu dark={dark} items={primary} contact={contact} cta={cta} />
        </div>
      </div>
    </header>
  )
}
