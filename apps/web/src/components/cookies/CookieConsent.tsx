'use client'

import { Cookie, X } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { cookieCategories } from '@/content/legal'
import {
  CONSENT_CHANGE_EVENT,
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentCategory,
} from '@/lib/consent'

type Choice = Record<ConsentCategory, boolean>

// The consent cookie as an external store: 'unset' shows the bar; the server renders 'server' (no bar, no flash).
const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
}
const consentState = () => (readConsent() ? 'set' : 'unset')
const serverState = () => 'server'

const btn =
  'type-ui inline-flex h-48 items-center justify-center rounded-pill px-20 whitespace-nowrap transition-[background-color,box-shadow,transform] duration-[var(--duration-fast)] ease-standard active:scale-[0.97]'

/**
 * Cookie bar (first visit) + "Cookie settings" popup. No design in Figma; follows the site's ink / lime style.
 * UK GDPR / PECR and EU ePrivacy: nothing optional runs before opt-in, "Reject" is as easy as "Accept",
 * and the choice can be changed any time from the footer or /cookies (both fire OPEN_SETTINGS_EVENT).
 * The site sets no analytics or marketing cookies today — tags added later must check hasConsent() first.
 */
export function CookieConsent() {
  const barOpen = useSyncExternalStore(subscribe, consentState, serverState) === 'unset'
  const [choice, setChoice] = useState<Choice>({ analytics: false, marketing: false })
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openSettings = useCallback(() => {
    const saved = readConsent()
    setChoice({ analytics: saved?.analytics ?? false, marketing: saved?.marketing ?? false })
    dialogRef.current?.showModal()
  }, [])

  useEffect(() => {
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings)
  }, [openSettings])

  const save = (next: Choice) => {
    saveConsent(next)
    dialogRef.current?.close()
  }
  const all = { analytics: true, marketing: true }
  const none = { analytics: false, marketing: false }

  return (
    <>
      {barOpen && (
        <section
          aria-labelledby="cookie-bar-title"
          className="on-dark fixed inset-x-12 bottom-12 z-40 mx-auto max-w-[1100px] rounded-md bg-ink p-20 text-white shadow-[0_16px_48px_rgba(13,15,12,0.35)] ring-1 ring-white/15 motion-safe:animate-[cookie-in_var(--duration-base)_var(--ease-standard)] md:inset-x-24 md:bottom-24 lg:p-24"
        >
          <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-32">
            <div className="flex flex-1 gap-16">
              <span aria-hidden="true" className="hidden size-44 shrink-0 place-items-center rounded-full bg-lime text-ink sm:grid">
                <Cookie size={22} strokeWidth={2} />
              </span>
              <div className="flex flex-col gap-4">
                <h2 id="cookie-bar-title" className="type-ui">
                  Cookies, only with your OK
                </h2>
                <p className="type-body-s text-paper-muted">
                  We use essential cookies to run this site. With your consent we’d also use analytics and marketing
                  cookies to see what helps and to measure our ads. Read the{' '}
                  <Link href="/cookies" className="text-white underline underline-offset-4">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap lg:shrink-0">
              <button type="button" onClick={openSettings} className={`${btn} text-white underline-offset-4 hover:underline sm:order-first`}>
                Manage settings
              </button>
              <button type="button" onClick={() => save(none)} className={`${btn} ring-1 ring-inset ring-white/40 hover:ring-white`}>
                Reject all
              </button>
              <button type="button" onClick={() => save(all)} className={`${btn} bg-lime text-ink hover:bg-[#c8f52e]`}>
                Accept all
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-settings-title"
        data-lenis-prevent
        className="m-auto w-[calc(100%-24px)] max-w-[600px] overflow-hidden rounded-md bg-white p-0 text-ink backdrop:bg-ink/60 backdrop:backdrop-blur-[2px] open:flex open:max-h-[calc(100dvh-24px)] open:flex-col"
        onClick={(e) => {
          // Click on the backdrop (outside the panel) closes without saving.
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className="flex items-start justify-between gap-16 border-b border-ink/12 p-20 lg:px-28 lg:pt-28">
          <div className="flex flex-col gap-4">
            <h2 id="cookie-settings-title" className="type-title">
              Cookie settings
            </h2>
            <p className="type-body-s text-muted">Choose which cookies we may use. You can change this any time.</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close cookie settings"
            className="grid size-40 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-ink/15 hover:bg-ink hover:text-lime"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <ul className="flex flex-col overflow-y-auto px-20 lg:px-28">
          {cookieCategories.map((c) => {
            const locked = c.key === 'necessary'
            const checked = locked ? true : choice[c.key]
            const id = `cookie-${c.key}`
            return (
              <li key={c.key} className="flex gap-16 border-b border-ink/12 py-20 last:border-b-0">
                <div className="flex flex-1 flex-col gap-4">
                  <label htmlFor={id} className="type-ui">
                    {c.name}
                  </label>
                  <p id={`${id}-desc`} className="type-body-s text-muted">
                    {c.description}
                  </p>
                </div>
                <span className="flex shrink-0 flex-col items-end gap-4">
                  <input
                    id={id}
                    type="checkbox"
                    role="switch"
                    checked={checked}
                    disabled={locked}
                    aria-describedby={`${id}-desc`}
                    onChange={(e) => !locked && setChoice((prev) => ({ ...prev, [c.key]: e.target.checked }))}
                    className="peer relative h-28 w-48 cursor-pointer appearance-none rounded-pill bg-ink/20 transition-colors duration-[var(--duration-fast)]
                      before:absolute before:top-4 before:left-4 before:size-20 before:rounded-full before:bg-white before:shadow before:transition-transform before:duration-[var(--duration-fast)]
                      checked:bg-ink checked:before:translate-x-20 checked:before:bg-lime
                      focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <span className="type-body-s text-muted" aria-hidden="true">
                    {locked ? 'Always on' : checked ? 'On' : 'Off'}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>

        <div className="flex flex-col gap-8 border-t border-ink/12 p-20 sm:flex-row sm:justify-end lg:px-28 lg:pb-28">
          <button type="button" onClick={() => save(none)} className={`${btn} ring-1 ring-inset ring-ink/20 hover:ring-ink/60`}>
            Reject all
          </button>
          <button type="button" onClick={() => save(choice)} className={`${btn} ring-1 ring-inset ring-ink/20 hover:ring-ink/60`}>
            Save my choices
          </button>
          <button type="button" onClick={() => save(all)} className={`${btn} bg-ink text-white hover:bg-ink2`}>
            Accept all
          </button>
        </div>
      </dialog>
    </>
  )
}

/** Opens the cookie settings popup — for the footer and the /cookies page. */
export function CookieSettingsButton({ className = '', children = 'Cookie settings' }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} className={className}>
      {children}
    </button>
  )
}
