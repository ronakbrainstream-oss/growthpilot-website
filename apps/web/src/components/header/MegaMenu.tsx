'use client'

import { ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'

/**
 * Header mega-menu shell (Services, Industries, Resources, Company). Figma: "Header — … mega menu (open state)".
 * Disclosure pattern: the trigger is a button (click / Enter / Space) and also opens on mouse hover. Escape (focus
 * returns to the trigger), an outside click or following a link closes it.
 * Hover feel: a short open delay so passing the mouse across the nav doesn't flash panels; once one menu is open,
 * moving to the next swaps instantly. The panel fades and drops in; a click right after hover keeps it open.
 * The panel is positioned against the sticky header; its links are server-rendered (in the HTML while closed).
 */

const OPEN_DELAY = 90
const CLOSE_DELAY = 200

/** The open menu's closer, so opening another menu swaps panels without both showing at once. */
let closeActive: ((instant: boolean) => void) | null = null

export function MegaMenu({
  label,
  dark,
  children,
}: {
  label: string
  dark: boolean
  children: ReactNode
}) {
  const [open, setOpenState] = useState(false)
  // Skip the fade when swapping between menus, so the old panel never shows under the new one.
  const [instant, setInstant] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const openedByHover = useRef(false)

  const close = useCallback((swap: boolean) => {
    clearTimeout(timer.current)
    setInstant(swap)
    setOpenState(false)
  }, [])
  const setOpen = useCallback(
    (next: boolean) => {
      clearTimeout(timer.current)
      if (!next) {
        openedByHover.current = false
        if (closeActive === close) closeActive = null
        close(false)
        return
      }
      const swap = closeActive !== null && closeActive !== close
      if (swap) closeActive?.(true)
      closeActive = close
      setInstant(swap)
      setOpenState(true)
    },
    [close],
  )

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      if (closeActive === close) closeActive = null
    },
    [close],
  )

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
  }, [open, setOpen])

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    if (open) return
    const openNow = () => {
      openedByHover.current = true
      setOpen(true)
    }
    // Another menu already open: swap at once. Otherwise wait a beat, so a passing mouse doesn't open anything.
    if (closeActive && closeActive !== close) openNow()
    else timer.current = setTimeout(openNow, OPEN_DELAY)
  }
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    if (open) timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY)
  }
  // A mouse click on a menu that hover already opened keeps it open (it used to toggle it shut). Keyboard
  // Enter / Space (detail 0) still toggles; mouse users close with Escape, an outside click or by moving away.
  const onClick = (e: React.MouseEvent) => {
    if (open && openedByHover.current && e.detail > 0) return
    openedByHover.current = false
    setOpen(!open)
  }

  return (
    <li ref={rootRef} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onClick}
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
        // Closed panels stay in the HTML but are invisible (not focusable, not read out) once the fade ends.
        inert={!open}
        // Lenis smooth scroll captures the mouse wheel page-wide; this lets a tall panel scroll on its own.
        data-lenis-prevent
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-97px)] overflow-y-auto overscroll-contain border-b
          border-ink/12 bg-white text-ink shadow-[0_24px_48px_-24px_rgb(13_15_12/0.25)]
          transition-[opacity,translate,visibility] ${
            instant
              ? 'duration-0'
              : open
                ? 'duration-[var(--duration-base)] ease-enter'
                : 'duration-[var(--duration-fast)] ease-exit'
          } ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-8 opacity-0'}`}
      >
        <div className="container-site flex flex-col gap-[28px] pt-[36px] pb-32">{children}</div>
      </div>
    </li>
  )
}
