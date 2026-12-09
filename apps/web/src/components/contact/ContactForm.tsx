'use client'

import { ArrowRight, Check, Minus, Plus } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useRef, useState, type FocusEvent } from 'react'

import { sendLead, type LeadState } from '@/app/(frontend)/actions/lead'
import { contactServices } from '@/content/contact'
import { budgetOptions, companyFromEmail, ENQUIRY_KEY, validateLead, type LeadErrors } from '@/lib/leads'

const DRAFT_KEY = 'gp-contact-draft'
const initial: LeadState = { status: 'idle' }
const SERVICES = contactServices.map((s) => s.value) as string[]

const inputBase =
  'type-body-s w-full rounded-md border bg-white px-16 py-[14px] text-ink placeholder:text-muted transition-colors duration-[var(--duration-fast)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink'

const chip =
  'type-ui inline-flex rounded-pill border border-ink bg-white px-16 py-[10px] transition-colors duration-[var(--duration-fast)] peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:bg-ink/5 peer-checked:hover:bg-ink'

/** Pre-selects the service from ?service=… or from the page the visitor came from (Fast-fill rule 02). */
function serviceFromContext(): string | undefined {
  const fromQuery = new URLSearchParams(window.location.search).get('service') ?? ''
  if (SERVICES.includes(fromQuery)) return fromQuery
  try {
    const ref = new URL(document.referrer)
    if (ref.origin !== window.location.origin) return undefined
    const engine = ref.pathname.match(/^\/services\/([a-z]+)/)?.[1]
    if (engine && SERVICES.includes(engine)) return engine
  } catch {}
  return undefined
}

/**
 * Figma: "<form> Enquiry form (3 required fields)" (61:4448) + expanded state and fast-fill rules (64:6691).
 * Required: service chip, name, work email. Company, budget and NDA sit behind the "Add company…" disclosure.
 * The file upload in the design waits for a private file store (not built yet).
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendLead, initial)
  const [blurErrors, setBlurErrors] = useState<LeadErrors>({})
  const [detailsOpen, setDetailsOpen] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const router = useRouter()

  // Restore the draft (rule 08) — also after a failed send, because React resets a form after its action runs —
  // then pre-select the service if the visitor has not chosen one.
  useEffect(() => {
    if (state.status === 'sent') {
      // Figma "Thank-you — Desktop 1440": the page greets the visitor by first name. The name stays in this tab's
      // sessionStorage (never in the URL), and the page falls back to a plain "Thanks." without it.
      try {
        const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') as Record<string, string>
        const firstName = (draft.name ?? '').trim().split(/\s+/)[0]
        sessionStorage.setItem(ENQUIRY_KEY, JSON.stringify({ firstName, service: draft.service ?? '' }))
        sessionStorage.removeItem(DRAFT_KEY)
      } catch {}
      router.push('/contact/thank-you')
      return
    }
    const form = formRef.current
    if (!form) return
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') as Record<string, string>
      for (const [k, v] of Object.entries(saved)) {
        const el = form.elements.namedItem(k)
        if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = v === 'yes'
        else if (el && typeof v === 'string') (el as { value: string }).value = v
      }
    } catch {}
    const service = form.elements.namedItem('service') as RadioNodeList | null
    if (service && !service.value) {
      const guess = serviceFromContext()
      if (guess) service.value = guess
    }
  }, [state, router])

  const saveDraft = () => {
    const form = formRef.current
    if (!form) return
    const data = Object.fromEntries(
      [...new FormData(form).entries()].filter(([k, v]) => typeof v === 'string' && !['website', 'form'].includes(k)),
    )
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data))
    } catch {}
  }

  // Rule 05: validate a field when the visitor leaves it. Rule 04: fill the company from the email domain.
  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Leaving a field by clicking Send: skip, or the new error line pushes the button away mid-click.
    if ((e.relatedTarget as HTMLButtonElement | null)?.type === 'submit') return
    const field = e.target.name as keyof LeadErrors
    const value = e.target.value
    if (field === 'email') {
      const company = formRef.current?.elements.namedItem('company') as HTMLInputElement | null
      if (company && !company.value) {
        company.value = companyFromEmail(value)
        saveDraft() // set from code, so no input event saves it
      }
    }
    if (!value) return setBlurErrors((prev) => ({ ...prev, [field]: undefined }))
    const all = validateLead(
      {
        name: field === 'name' ? value : 'ok',
        email: field === 'email' ? value : 'ok@ok.ok',
        message: field === 'message' ? value : '',
        company: field === 'company' ? value : '',
        service: 'unsure',
      },
      'contact',
    )
    setBlurErrors((prev) => ({ ...prev, [field]: all[field] }))
  }

  if (state.status === 'sent') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-16 rounded-md bg-white p-24 text-ink lg:w-[664px] lg:max-w-full xl:w-auto xl:min-w-0 xl:flex-[0_1_664px] lg:p-[28px]"
      >
        <span className="grid size-44 place-items-center rounded-full bg-lime">
          <Check aria-hidden="true" size={22} strokeWidth={2.5} />
        </span>
        <h2 className="type-h3">Thanks — your enquiry is with us.</h2>
        <p className="type-body text-muted">
          A senior lead will reply by email within one business day with a few questions and a time to talk.
        </p>
        <Link href="/services" className="type-ui underline underline-offset-4">
          Meanwhile, see how we work ↗
        </Link>
      </div>
    )
  }

  const errors: LeadErrors = { ...blurErrors, ...(state.status === 'error' ? state.errors : {}) }
  const fieldClass = (key: keyof LeadErrors) => `${inputBase} ${errors[key] ? 'border-ember-text' : 'border-ink'}`
  const describedBy = (key: keyof LeadErrors) => (errors[key] ? `contact-${key}-error` : undefined)
  const errorText = (key: keyof LeadErrors) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="type-body-s text-ember-text">
        {errors[key]}
      </p>
    ) : null
  // Errors returned by the server for fields inside the closed panel open it, so the message is visible.
  const showDetails = detailsOpen || Boolean(errors.company || errors.budget)

  return (
    <form
      id="contact-form"
      ref={formRef}
      action={formAction}
      onInput={saveDraft}
      noValidate
      aria-labelledby="contact-form-title"
      className="flex scroll-mt-[120px] flex-col gap-[14px] rounded-md bg-white p-20 text-ink lg:w-[664px] lg:max-w-full xl:w-auto xl:min-w-0 xl:flex-[0_1_664px] lg:p-[28px]"
    >
      <div className="flex flex-col gap-4">
        <h2 id="contact-form-title" className="type-h3">
          Send us a message
        </h2>
        <p className="type-body-s text-muted">3 quick fields — about 30 seconds. Everything else is optional.</p>
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="type-body-s rounded-sm bg-ember/10 px-12 py-8 text-ember-text">
          {state.message}
        </p>
      )}

      {/* Honeypot — hidden from people and assistive tech (rule 06). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="form" value="contact" />
      <input type="hidden" name="sourcePage" value="/contact" />

      <fieldset
        className="flex flex-col gap-12"
        aria-describedby={errors.service ? 'contact-service-error' : 'contact-service-hint'}
      >
        <legend className="mb-12 flex w-full flex-wrap items-baseline justify-between gap-x-12 gap-y-4">
          <span className="type-ui">
            What do you need? <span className="text-ember-text">*</span>
          </span>
          <span id="contact-service-hint" className="type-body-s text-muted">
            Pre-selected from the page you came from
          </span>
        </legend>
        <div className="flex flex-wrap gap-8">
          {contactServices.map((s) => (
            <label key={s.value} className="cursor-pointer">
              <input type="radio" name="service" value={s.value} required className="peer sr-only" />
              <span className={chip}>{s.label}</span>
            </label>
          ))}
        </div>
        {errorText('service')}
      </fieldset>

      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <label htmlFor="contact-name" className="type-ui">
            Full name <span className="text-ember-text">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            onBlur={onBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className={fieldClass('name')}
          />
          {errorText('name')}
        </div>
        <div className="flex flex-col gap-8">
          <label htmlFor="contact-email" className="type-ui">
            Work email <span className="text-ember-text">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            onBlur={onBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={fieldClass('email')}
          />
          {errorText('email')}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <label htmlFor="contact-message" className="type-ui">
          In one line, what should we solve? <span className="text-muted">(optional)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder="e.g. Answer every WhatsApp lead in under a minute"
          onBlur={onBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${fieldClass('message')} min-h-[112px] resize-y`}
        />
        {errorText('message')}
      </div>

      <button
        type="button"
        aria-expanded={showDetails}
        aria-controls="contact-details"
        onClick={() => setDetailsOpen(!showDetails)}
        className="type-ui flex items-center gap-12 border-y border-ink py-16 text-left"
      >
        {showDetails ? (
          <Minus aria-hidden="true" size={16} strokeWidth={2.25} />
        ) : (
          <Plus aria-hidden="true" size={16} strokeWidth={2.25} />
        )}
        <span className="flex-1">Add company, budget or request an NDA</span>
        <span className="type-body-s text-muted">Optional</span>
      </button>

      {/* Hidden, not unmounted, so the fields keep their values and are still sent. */}
      <div id="contact-details" hidden={!showDetails} className="flex-col gap-20 [&:not([hidden])]:flex">
        <div className="flex flex-col gap-8">
          <label htmlFor="contact-company" className="type-ui">
            Company <span className="text-muted">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            onBlur={onBlur}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy('company')}
            className={fieldClass('company')}
          />
          {errorText('company')}
        </div>

        <fieldset className="flex flex-col gap-8">
          <legend className="mb-8 flex items-baseline gap-8">
            <span className="type-ui">Budget</span>
            <span className="type-body-s text-muted">Optional · in ₹ INR</span>
          </legend>
          <div className="flex flex-wrap gap-8">
            {budgetOptions.map((o) => (
              <label key={o.value} className="cursor-pointer">
                <input type="radio" name="budget" value={o.value} className="peer sr-only" />
                <span className={chip}>{o.label}</span>
              </label>
            ))}
          </div>
          {errorText('budget')}
        </fieldset>

        <label className="type-body-s flex cursor-pointer items-center gap-12">
          <input type="checkbox" name="nda" value="yes" className="size-20 shrink-0 accent-ink" />
          Send me a mutual NDA before I share details
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group type-ui flex h-56 w-full items-center justify-between rounded-pill bg-ink pr-[10px] pl-24 text-white
          transition-[background-color,transform] duration-[var(--duration-fast)] ease-standard hover:bg-ink2 active:scale-[0.99]
          disabled:cursor-wait disabled:opacity-80"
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
        We reply within one business day. Your details are used only to answer you — see our{' '}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  )
}
