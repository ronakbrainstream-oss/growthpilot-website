import Link from 'next/link'
import { ChevronDown, MessageCircle } from 'lucide-react'

import { Button } from '@/components/button/Button'
import { EnquiryButton } from '@/components/enquiry/EnquiryPopup'
import { Logo } from '@/components/logo/Logo'
import { getNavigation } from '@/lib/cms'
import { getCatalogue } from '@/lib/services'
import { MobileMenu } from './MobileMenu'
import { CompanyPanel } from './CompanyPanel'
import { IndustriesPanel } from './IndustriesPanel'
import { MegaMenu } from './MegaMenu'
import { ResourcesPanel } from './ResourcesPanel'
import { ServicesPanel } from './ServicesPanel'

/** Nav href → mega-menu panel. Items without a panel stay plain links. */
const panels: Record<string, () => React.JSX.Element | Promise<React.JSX.Element>> = {
  '/services': ServicesPanel,
  '/industries': IndustriesPanel,
  '/insights': ResourcesPanel,
  '/about': CompanyPanel,
}

type HeaderProps = {
  /** Figma: Header Theme=Dark (default on all live pages) / Theme=Light. */
  theme?: 'dark' | 'light'
}

/**
 * Site header — 97px desktop (20px vertical padding), 48px side padding, bottom border 12% white (dark) / 12% ink (light).
 * Services, Industries, Resources and Company open mega menus (MegaMenu + one panel each); Work is a plain link.
 * "Let's talk" opens the enquiry popup (Contact stays in the Company menu, the footer and the mobile menu).
 * 1024–1279px: the CTA uses its short label and "Let's talk" is hidden (it is in the mobile menu), so the row fits.
 */
export async function Header({ theme = 'dark' }: HeaderProps) {
  const [{ primary, contact, cta }, catalogue] = await Promise.all([getNavigation(), getCatalogue()])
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
            {primary.map((item) =>
              panels[item.href] ? (
                <MegaMenu key={item.href} label={item.label} dark={dark}>
                  {panels[item.href]()}
                </MegaMenu>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`type-ui inline-flex items-center gap-[6px] rounded-sm px-12 py-8 transition-colors
                    duration-[var(--duration-fast)] ease-standard ${dark ? 'hover:bg-white/8' : 'hover:bg-ink/6'}`}
                  >
                    {item.label}
                    {item.hasMenu && (
                      <ChevronDown
                        aria-hidden="true"
                        size={14}
                        strokeWidth={2.25}
                        className="opacity-80"
                      />
                    )}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-16">
          <EnquiryButton
            className={`group type-ui hidden h-56 items-center gap-8 rounded-pill px-20 whitespace-nowrap ring-1 ring-inset
              transition-[box-shadow,background-color,transform] duration-[var(--duration-fast)] ease-standard active:scale-[0.97] xl:inline-flex
              ${dark ? 'ring-white/25 hover:bg-white/8 hover:ring-white/60' : 'ring-ink/20 hover:bg-ink/6 hover:ring-ink/60'}`}
          >
            <MessageCircle
              aria-hidden="true"
              size={18}
              strokeWidth={2}
              className={`transition-transform group-hover:-rotate-12 ${dark ? 'text-lime' : 'text-ink'}`}
            />
            Let’s talk
          </EnquiryButton>
          <div className="hidden lg:block">
            <Button href={cta.href} variant="lime">
              <span className="xl:hidden">{cta.shortLabel}</span>
              <span className="hidden xl:inline">{cta.label}</span>
            </Button>
          </div>
          <MobileMenu dark={dark} items={primary} contact={contact} cta={cta} catalogue={catalogue} />
        </div>
      </div>
    </header>
  )
}
