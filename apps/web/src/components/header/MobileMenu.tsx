'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  BookOpen,
  Building2,
  ChartColumn,
  ChevronDown,
  FileDown,
  Handshake,
  Menu,
  Newspaper,
  Search,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useId, useMemo, useState } from 'react'

import { Button } from '@/components/button/Button'
import { EnquiryButton } from '@/components/enquiry/EnquiryPopup'
import { engineIcons } from '@/components/services/engine-icons'
import { companyMenu, industriesMenu, resourcesMenu, servicesMenu } from '@/content/navigation'
import { engineHref, serviceHref, type Engine } from '@/content/service-catalogue'
import type { SiteNavigation } from '@/lib/cms'

type Group = {
  icon: LucideIcon
  heading: string
  href?: string
  links: { label: string; href: string; tag?: string }[]
}
type Section = { groups: Group[]; all: { label: string; href: string } }

const industryIcons = { chart: ChartColumn, search: Search, bot: Bot }

/**
 * Same groups and links as the desktop mega menus (Services, Industries, Resources, Company), keyed by the nav
 * item's href like Header's `panels`. One source: content/navigation and the service catalogue.
 */
const buildSections = (engines: Engine[]): Record<string, Section> => ({
  '/services': {
    groups: [
      ...servicesMenu.columns.map((col) => {
        const engine = engines.find((e) => e.key === col.engine)!
        return {
          icon: engineIcons[engine.key],
          heading: col.heading,
          href: engineHref(engine.key),
          links: engine.services.map((s) => ({
            label: s.name,
            href: serviceHref(engine.key, s.slug),
            tag: s.trending ? 'Trending' : undefined,
          })),
        }
      }),
      { icon: Users, heading: servicesMenu.teams.label, links: [...servicesMenu.teams.links] },
    ],
    all: servicesMenu.all,
  },
  '/industries': {
    groups: industriesMenu.columns.map((col) => ({
      icon: industryIcons[col.icon],
      heading: col.heading,
      links: col.links,
    })),
    all: industriesMenu.bottom.all,
  },
  '/insights': {
    groups: [
      { icon: BookOpen, ...resourcesMenu.topics, links: [...resourcesMenu.topics.links] },
      { icon: FileDown, heading: resourcesMenu.playbooks.heading, links: [...resourcesMenu.playbooks.links] },
      { icon: Newspaper, heading: resourcesMenu.latest.heading, links: [...resourcesMenu.latest.links] },
    ],
    all: resourcesMenu.bottom.all,
  },
  '/about': {
    groups: [
      { icon: Building2, ...companyMenu.about, links: [...companyMenu.about.links] },
      { icon: Handshake, heading: companyMenu.work.heading, links: [...companyMenu.work.links] },
    ],
    all: { label: 'About growthpilot.ai', href: companyMenu.about.href },
  },
})

/**
 * Figma: Header — Mobile ("Book a call" + menu). Full-screen panel below the header on < lg screens.
 * Accordion with the same content as the desktop mega menus; one section open at a time. The panel fades and drops
 * in like the mega menu, and each section's height animates open. Closed parts are inert (not focusable).
 */
type MobileMenuProps = {
  dark?: boolean
  items: SiteNavigation['primary']
  contact: SiteNavigation['contact']
  cta: SiteNavigation['cta']
  /** Service areas and services from the CMS (lib/services). */
  catalogue: Engine[]
}

export function MobileMenu({ dark = true, items, contact, cta: headerCta, catalogue }: MobileMenuProps) {
  const sections = useMemo(() => buildSections(catalogue), [catalogue])
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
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

  const rule = dark ? 'border-white/12' : 'border-ink/12'
  const muted = dark ? 'text-paper-muted' : 'text-muted'
  const close = () => setOpen(false)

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
        inert={!open}
        // Lenis smooth scroll captures the mouse wheel page-wide; this lets the open panel scroll on its own.
        data-lenis-prevent
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close()
        }}
        className={`fixed inset-x-0 top-[64px] bottom-0 overflow-y-auto overscroll-contain
          transition-[opacity,translate,visibility] ${
            open
              ? 'visible translate-y-0 opacity-100 duration-[var(--duration-base)] ease-enter'
              : 'invisible -translate-y-8 opacity-0 duration-[var(--duration-fast)] ease-exit'
          } ${dark ? 'bg-ink text-white' : 'bg-paper text-ink'}`}
      >
        <nav aria-label="Mobile" className="container-site flex flex-col gap-32 py-24">
          <ul className="flex flex-col">
            {items.map((item) => {
              const section = sections[item.href]
              if (!section)
                return (
                  <li key={item.href} className={`border-b ${rule}`}>
                    <Link href={item.href} className="type-title block py-16">
                      {item.label}
                    </Link>
                  </li>
                )
              const isOpen = expanded === item.href
              const sectionId = `${panelId}-${item.href.slice(1)}`
              return (
                <li key={item.href} className={`border-b ${rule}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={sectionId}
                    onClick={() => setExpanded(isOpen ? null : item.href)}
                    className="type-title flex w-full items-center justify-between py-16 text-left"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      size={20}
                      strokeWidth={2}
                      className={`opacity-80 transition-transform duration-[var(--duration-base)] ease-standard ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={sectionId}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-[var(--duration-base)] ease-standard ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="flex flex-col gap-24 pt-4 pb-24">
                        {section.groups.map((g) => (
                          <MobileGroup key={g.heading} group={g} muted={muted} rule={rule} />
                        ))}
                        <Link
                          href={section.all.href}
                          className="type-ui inline-flex items-center gap-8 self-start text-lime underline-offset-4 hover:underline"
                        >
                          {section.all.label}
                          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
            <li className={`border-b ${rule}`}>
              <Link href={contact.href} className="type-title block py-16">
                {contact.label}
              </Link>
            </li>
          </ul>
          <div className="flex flex-wrap items-center gap-12">
            <Button href={headerCta.href} variant="lime">
              {headerCta.label}
            </Button>
            <EnquiryButton
              onClick={close}
              className={`type-ui inline-flex h-56 items-center rounded-pill px-24 ring-1 ring-inset ${dark ? 'ring-white/25' : 'ring-ink/20'}`}
            >
              Let’s talk
            </EnquiryButton>
          </div>
        </nav>
      </div>
    </div>
  )
}

function MobileGroup({ group: g, muted, rule }: { group: Group; muted: string; rule: string }) {
  const Icon = g.icon
  const heading = (
    <>
      <Icon aria-hidden="true" size={16} strokeWidth={2} />
      <span className="type-label uppercase">{g.heading}</span>
      {g.href && <ArrowRight aria-hidden="true" size={14} strokeWidth={2} className="ml-auto" />}
    </>
  )
  const headCls = `flex items-center gap-8 border-b ${rule} pb-8 ${muted}`
  return (
    <div className="flex flex-col gap-4">
      {g.href ? (
        <Link href={g.href} className={headCls}>
          {heading}
        </Link>
      ) : (
        <p className={headCls}>{heading}</p>
      )}
      <ul className="flex flex-col">
        {g.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="type-ui flex items-center gap-8 py-8">
              {l.label}
              {l.tag && (
                <span className="type-label rounded-pill bg-lime px-8 py-[3px] text-ink uppercase">{l.tag}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
