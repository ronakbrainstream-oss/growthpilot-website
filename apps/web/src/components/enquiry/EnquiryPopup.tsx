'use client'

import { ArrowRight, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from 'react'

import { sendLead, type LeadState } from '@/app/(frontend)/actions/lead'
import {
  ENQUIRY_POPUP_DELAY_MS,
  ENQUIRY_POPUP_EXCLUDED,
  ENQUIRY_POPUP_SNOOZE_DAYS,
  enquiryPopup as c,
} from '@/content/enquiry-popup'
import { CONSENT_CHANGE_EVENT, readConsent } from '@/lib/consent'
import { ENQUIRY_KEY, validateLead, type LeadErrors } from '@/lib/leads'

/** Fire on window to open the popup from any button (see <EnquiryButton>). */
export const OPEN_ENQUIRY_EVENT = 'gp-open-enquiry'
const SEEN_KEY = 'gp-enquiry-popup-seen' // sessionStorage: auto-opened once this visit
const SNOOZE_KEY = 'gp-enquiry-popup-closed' // localStorage: when the visitor last closed it

const initial: LeadState = { status: 'idle' }

const field =
  'type-body w-full border-0 border-b bg-transparent px-0 pt-8 pb-12 text-ink placeholder:text-muted transition-colors duration-[var(--duration-fast)] focus:border-ink focus-visible:outline-none'

function snoozed() {
  try {
    const at = Number(localStorage.getItem(SNOOZE_KEY) ?? 0)
    return Date.now() - at < ENQUIRY_POPUP_SNOOZE_DAYS * 864e5
  } catch {
    return false
  }
}

/**
 * Enquiry popup: brand promise, team and numbers on the left, a 4-field form and client logos on the right.
 * Opens (a) from any <EnquiryButton>, or (b) by itself once per visit — after 30 s or on exit intent — but only
 * once the cookie choice is made (never on top of the cookie bar), never on the pages in ENQUIRY_POPUP_EXCLUDED,
 * and not again for 7 days after the visitor closes it. Leads save to the Leads collection like the other forms.
 */
export function EnquiryPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  const [state, formAction, pending] = useActionState(sendLead, initial)
  const [blurErrors, setBlurErrors] = useState<LeadErrors>({})

  const open = useCallback(() => {
    const d = dialogRef.current
    if (d && !d.open) d.showModal()
  }, [])

  const close = () => {
    try {
      localStorage.setItem(SNOOZE_KEY, String(Date.now()))
    } catch {}
    dialogRef.current?.close()
  }

  // Manual triggers: <EnquiryButton>, or a link ending in #enquiry.
  useEffect(() => {
    if (window.location.hash === '#enquiry') open()
    window.addEventListener(OPEN_ENQUIRY_EVENT, open)
    return () => window.removeEventListener(OPEN_ENQUIRY_EVENT, open)
  }, [open])

  // Automatic trigger: once per visit, after the delay or on exit intent.
  useEffect(() => {
    if (ENQUIRY_POPUP_EXCLUDED.some((re) => re.test(pathname))) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const autoOpen = () => {
      try {
        if (sessionStorage.getItem(SEEN_KEY) || snoozed()) return
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        return
      }
      cleanup()
      open()
    }
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) autoOpen()
    }
    const arm = () => {
      if (!readConsent()) return // the cookie bar is still showing — wait for the choice
      if (timer) return
      timer = setTimeout(autoOpen, ENQUIRY_POPUP_DELAY_MS)
      if (window.matchMedia('(pointer: fine)').matches)
        document.documentElement.addEventListener('mouseleave', onLeave)
    }
    const cleanup = () => {
      clearTimeout(timer)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener(CONSENT_CHANGE_EVENT, arm)
    }
    arm()
    window.addEventListener(CONSENT_CHANGE_EVENT, arm)
    return cleanup
  }, [pathname, open])

  // Sent: same hand-off as the Contact form — greet by first name on /contact/thank-you.
  useEffect(() => {
    if (state.status !== 'sent') return
    try {
      const name =
        (formRef.current?.elements.namedItem('name') as HTMLInputElement | null)?.value ?? ''
      sessionStorage.setItem(
        ENQUIRY_KEY,
        JSON.stringify({ firstName: name.trim().split(/\s+/)[0], service: '' }),
      )
    } catch {}
    dialogRef.current?.close()
    router.push('/contact/thank-you')
  }, [state, router])

  // onSubmit (not the form action) so React keeps what was typed when the server returns an error.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    startTransition(() => formAction(data))
  }

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Leaving a field by clicking Send: skip, or the new error line pushes the button away mid-click.
    // The submit checks every field anyway.
    if ((e.relatedTarget as HTMLButtonElement | null)?.type === 'submit') return
    const key = e.target.name as keyof LeadErrors
    const value = e.target.value
    if (!value) return setBlurErrors((prev) => ({ ...prev, [key]: undefined }))
    const all = validateLead(
      {
        name: key === 'name' ? value : 'ok',
        email: key === 'email' ? value : 'ok@ok.ok',
        phone: key === 'phone' ? value : '',
        message: key === 'message' ? value : 'long enough',
      },
      'popup',
    )
    setBlurErrors((prev) => ({ ...prev, [key]: all[key] }))
  }

  const errors: LeadErrors = { ...blurErrors, ...(state.status === 'error' ? state.errors : {}) }
  const cls = (key: keyof LeadErrors) =>
    `${field} ${errors[key] ? 'border-ember-text' : 'border-ink/40'}`
  const err = (key: keyof LeadErrors) =>
    errors[key] ? (
      <p id={`popup-${key}-error`} className="type-body-s mt-4 text-ember-text">
        {errors[key]}
      </p>
    ) : null
  const aria = (key: keyof LeadErrors) => ({
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `popup-${key}-error` : undefined,
  })

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-popup-title"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault() // Esc: close through close() so the snooze is saved
        close()
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-24px)] max-w-[1120px] overflow-visible bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-[3px] open:motion-safe:animate-[popup-in_var(--duration-base)_var(--ease-enter)]"
    >
      <div className="relative">
        <div className="grid max-h-[calc(100dvh-24px)] overflow-y-auto rounded-md bg-white [scrollbar-width:thin] lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:overflow-hidden">
          {/* Left — promise, team, numbers */}
          <div className="on-dark relative overflow-hidden bg-ink p-24 text-white md:p-40 lg:p-48">
            {/* Decorative dot grid, as in the reference */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 right-8 h-[180px] w-[200px] opacity-40 [background-image:radial-gradient(var(--color-lime)_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom_left,black,transparent_75%)]"
            />
            <div className="relative flex h-full flex-col gap-20 lg:gap-24">
              <span className="hidden lg:block">
                <LogoMark />
              </span>
              <h2 id="enquiry-popup-title" className="type-mobile-h2 lg:type-h3 pr-40 lg:pr-0">
                {c.titleLines[0]} <span className="block text-lime">{c.titleLines[1]}</span>
              </h2>
              <div className="hidden items-center gap-12 sm:flex">
                <div className="flex -space-x-[10px]" aria-hidden="true">
                  {c.avatars.map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={44}
                      height={44}
                      className="size-44 rounded-full border-[3px] border-ink object-cover"
                    />
                  ))}
                </div>
                <p className="type-ui">{c.proof}</p>
              </div>
              <p className="type-body-l text-paper-muted">{c.intro}</p>
              <dl className="mt-auto hidden grid-cols-2 sm:grid">
                {c.stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex flex-col-reverse justify-end gap-4 py-20 ${i % 2 ? 'border-l border-white/20 pl-24' : 'pr-24'} ${i > 1 ? 'border-t border-white/20' : ''}`}
                  >
                    <dt className="type-body-s text-paper-muted">{s.label}</dt>
                    <dd className="type-mobile-h2 m-0 text-lime">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right — form + client logos */}
          <div className="flex flex-col gap-28 p-24 text-ink md:p-40 lg:max-h-[calc(100dvh-24px)] lg:overflow-y-auto lg:[scrollbar-width:thin] lg:p-48">
            <div className="flex flex-col gap-8 pr-40">
              <p className="type-title">{c.formTitle}</p>
              <p className="type-body-s text-muted">{c.formIntro}</p>
            </div>

            <form
              ref={formRef}
              action={formAction}
              onSubmit={onSubmit}
              noValidate
              className="flex flex-col gap-24"
            >
              {state.status === 'error' && state.message && (
                <p
                  role="alert"
                  className="type-body-s rounded-sm bg-ember/10 px-12 py-8 text-ember-text"
                >
                  {state.message}
                </p>
              )}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Leave this empty
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <input type="hidden" name="form" value="popup" />
              <input type="hidden" name="sourcePage" value={`${pathname} (popup)`} />

              <div className="grid gap-24 sm:grid-cols-2">
                <Field label="Full name" required htmlFor="popup-name">
                  <input
                    id="popup-name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    onBlur={onBlur}
                    {...aria('name')}
                    className={cls('name')}
                  />
                  {err('name')}
                </Field>
                <Field label="Phone number" htmlFor="popup-phone">
                  <input
                    id="popup-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    onBlur={onBlur}
                    {...aria('phone')}
                    className={cls('phone')}
                  />
                  {err('phone')}
                </Field>
              </div>
              <Field label="Work email" required htmlFor="popup-email">
                <input
                  id="popup-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="name@company.com"
                  onBlur={onBlur}
                  {...aria('email')}
                  className={cls('email')}
                />
                {err('email')}
              </Field>
              <Field label="Tell us about your project" required htmlFor="popup-message">
                <textarea
                  id="popup-message"
                  name="message"
                  rows={2}
                  required
                  placeholder="e.g. Answer every WhatsApp lead in under a minute"
                  onBlur={onBlur}
                  {...aria('message')}
                  className={`${cls('message')} min-h-[72px] resize-y`}
                />
                {err('message')}
              </Field>

              <div className="flex flex-col gap-12 sm:flex-row sm:items-center sm:gap-20">
                <button
                  type="submit"
                  disabled={pending}
                  className="group type-ui inline-flex h-56 shrink-0 items-center justify-between gap-16 rounded-pill bg-ink pr-[10px] pl-24 text-white transition-[background-color,transform] duration-[var(--duration-fast)] ease-standard hover:bg-ink2 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
                >
                  <span>{pending ? 'Sending…' : 'Send enquiry'}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-36 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:translate-x-4"
                  >
                    <ArrowRight size={16} strokeWidth={2.25} />
                  </span>
                </button>
                <p className="type-body-s text-muted">
                  Used only to reply to you —{' '}
                  <Link href="/privacy" className="underline underline-offset-4">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>

            <div className="flex flex-col gap-16">
              <p className="type-label flex items-center gap-16 text-muted before:h-px before:flex-1 before:bg-ink/15 after:h-px after:flex-1 after:bg-ink/15">
                {c.clientsLabel}
              </p>
              <ul className="grid grid-cols-2 items-center gap-x-16 gap-y-20 sm:grid-cols-3">
                {c.clients.map((l) => (
                  <li key={l.name} className="flex justify-center">
                    <Image
                      src={l.logo}
                      alt={l.name}
                      width={l.width}
                      height={l.height}
                      className="h-[22px] w-auto"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-12 right-12 grid size-40 place-items-center rounded-full bg-white text-ink shadow-[0_4px_16px_rgba(13,15,12,0.18)] ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-lime lg:top-16 lg:right-16"
        >
          <X aria-hidden="true" size={18} strokeWidth={2.25} />
        </button>
      </div>
    </dialog>
  )
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={htmlFor} className="type-ui">
        {label}{' '}
        {required ? (
          <span className="text-ember-text">*</span>
        ) : (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
    </div>
  )
}

/** Brand mark without the link (the header logo already links home). */
function LogoMark() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-[10px]">
      <span className="grid size-36 place-items-center rounded-[10px] bg-lime">
        <span className="size-12 rounded-full bg-ink" />
      </span>
      <span className="font-display text-[24px] leading-none font-semibold tracking-[-0.02em] text-paper">
        growthpilot<span className="font-serif font-normal text-lime italic">.ai</span>
      </span>
    </span>
  )
}

/** Opens the enquiry popup. Use for "Let's talk" style buttons. */
export function EnquiryButton({
  className = '',
  children,
  onClick,
}: {
  className?: string
  children: ReactNode
  /** Runs before the popup opens — e.g. the mobile menu closes itself. */
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.()
        window.dispatchEvent(new Event(OPEN_ENQUIRY_EVENT))
      }}
      className={className}
    >
      {children}
    </button>
  )
}
