'use client'

import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

/**
 * Header mega-menu shell (Services, Industries, Resources, Company). Figma: "Header — … mega menu (open state)".
 * Disclosure pattern: the trigger is a button (click / Enter / Space) and also opens on mouse hover with a short
 * close delay. Escape (focus returns to the trigger), an outside click or following a link closes it.
 * The panel is positioned against the sticky header; its links are server-rendered (in the HTML while closed).
 */
export function MegaMenu({
  label,
  dark,
  children,
}: {
  label: string
  dark: boolean
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setOpen(false), 150)
  }

  return (
    <li ref={rootRef} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`type-ui inline-flex items-center gap-[6px] rounded-sm px-12 py-8 transition-colors
          duration-[var(--duration-fast)] ease-standard ${
            open ? 'bg-lime text-ink' : dark ? 'hover:bg-white/8' : 'hover:bg-ink/6'
          }`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          size={14}
          strokeWidth={2.25}
          className={`opacity-80 transition-transform duration-[var(--duration-fast)] ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        // Lenis smooth scroll captures the mouse wheel page-wide; this lets a tall panel scroll on its own.
        data-lenis-prevent
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-97px)] overflow-y-auto overscroll-contain border-b border-ink/12 bg-white text-ink shadow-[0_24px_48px_-24px_rgb(13_15_12/0.25)]"
      >
        <div className="container-site flex flex-col gap-[28px] pt-[36px] pb-32">{children}</div>
      </div>
    </li>
  )
}
