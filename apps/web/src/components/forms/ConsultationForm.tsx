'use client'

import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'
import { useActionState, useEffect, useRef, useState, type FocusEvent } from 'react'

import { sendLead, type LeadState } from '@/app/(frontend)/actions/lead'
import { budgetOptions, serviceOptions, timelineOptions, validateLead, type LeadErrors } from '@/lib/leads'

const DRAFT_KEY = 'gp-consultation-draft'
const initial: LeadState = { status: 'idle' }

const inputBase =
  'type-body-s w-full rounded-md border bg-white px-16 py-[14px] text-ink placeholder:text-muted transition-colors duration-[var(--duration-fast)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink'

/** Figma: "<form> Contact form" in the Free consultation section (17:2363) + Fast-fill rules (64:6744). */
export function ConsultationForm({ sourcePage = '/' }: { sourcePage?: string }) {
  const [state, formAction, pending] = useActionState(sendLead, initial)
  const [blurErrors, setBlurErrors] = useState<LeadErrors>({})
  const formRef = useRef<HTMLFormElement>(null)

  // Fast-fill rule 08: keep a draft in this browser so a refresh does not lose the message.
  // Also re-applied after a failed send, because React resets a form after its action runs.
  useEffect(() => {
    if (state.status === 'sent') {
      try {
        sessionStorage.removeItem(DRAFT_KEY)
      } catch {}
      return
    }
    const form = formRef.current
    if (!form) return
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') as Record<string, string>
      for (const [k, v] of Object.entries(saved)) {
        // Inputs, selects and textareas expose .value; a radio group (RadioNodeList) checks the matching option.
        const el = form.elements.namedItem(k) as { value: string } | null
        if (el && typeof v === 'string') el.value = v
      }
    } catch {
      // Storage blocked or corrupt draft — start empty.
    }
  }, [state])

  const saveDraft = () => {
    const form = formRef.current
    if (!form) return
    const data = Object.fromEntries(
      [...new FormData(form).entries()].filter(([k, v]) => typeof v === 'string' && k !== 'website' && k !== 'sourcePage'),
    )
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data))
    } catch {}
  }

  // Fast-fill rule 05: validate a field when the visitor leaves it, not on every key.
  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = e.target.name as keyof LeadErrors
    if (!e.target.value) return setBlurErrors((prev) => ({ ...prev, [field]: undefined }))
    const all = validateLead({
      name: field === 'name' ? e.target.value : 'ok',
      email: field === 'email' ? e.target.value : 'ok@ok.ok',
      message: field === 'message' ? e.target.value : 'long enough text',
    })
    setBlurErrors((prev) => ({ ...prev, [field]: all[field] }))
  }

  if (state.status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start gap-16 rounded-md bg-white p-[28px] text-ink lg:w-[600px]">
        <span className="grid size-44 place-items-center rounded-full bg-lime">
          <Check aria-hidden="true" size={22} strokeWidth={2.5} />
        </span>
        <h3 className="type-h3">Thanks — we have your message.</h3>
        <p className="type-body text-muted">
          A senior strategist will reply within 1 business day. Want to talk sooner?
        </p>
        <Link href="/contact#book" className="type-ui underline underline-offset-4">
          Book a 15-min call ↗
        </Link>
      </div>
    )
  }

  const errors: LeadErrors = { ...blurErrors, ...(state.status === 'error' ? state.errors : {}) }
  const fieldClass = (key: keyof LeadErrors) => `${inputBase} ${errors[key] ? 'border-ember-text' : 'border-ink'}`
  const describedBy = (key: keyof LeadErrors) => (errors[key] ? `${key}-error` : undefined)
  const errorText = (name: keyof LeadErrors) =>
    errors[name] ? (
      <p id={`${name}-error`} className="type-body-s text-ember-text">
        {errors[name]}
      </p>
    ) : null

  return (
    <form
      ref={formRef}
      action={formAction}
      onInput={saveDraft}
      noValidate
      aria-labelledby="form-title"
      className="flex flex-col gap-[14px] rounded-md bg-white p-20 text-ink lg:w-[600px] lg:shrink-0 lg:p-[28px]"
    >
      <div className="flex flex-col gap-4">
        <h3 id="form-title" className="type-h3">
          Send us a message
        </h3>
        <p className="type-body-s text-muted">
          Takes under a minute. <span aria-hidden="true">*</span> Required.
        </p>
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="type-body-s rounded-sm bg-ember/10 px-12 py-8 text-ember-text">
          {state.message}
        </p>
      )}

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="sourcePage" value={sourcePage} />

      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <label htmlFor="lead-name" className="type-ui">
            Full name <span className="text-ember-text">*</span>
          </label>
          <input
            id="lead-name"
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
          <label htmlFor="lead-email" className="type-ui">
            Work email <span className="text-ember-text">*</span>
          </label>
          <input
            id="lead-email"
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

      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <label htmlFor="lead-service" className="type-ui">
            What do you need?
          </label>
          <select id="lead-service" name="service" defaultValue="" className={`${fieldClass('service')} appearance-none pr-40`} style={selectArrow}>
            <option value="">Choose a service</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('service')}
        </div>
        <div className="flex flex-col gap-8">
          <label htmlFor="lead-timeline" className="type-ui">
            When to start? <span className="text-muted">(optional)</span>
          </label>
          <select id="lead-timeline" name="timeline" defaultValue="" className={`${fieldClass('timeline')} appearance-none pr-40`} style={selectArrow}>
            <option value="">Choose a timeline</option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('timeline')}
        </div>
      </div>

      <fieldset className="flex flex-col gap-8">
        <legend className="mb-8 flex items-baseline gap-8">
          <span className="type-ui">Rough budget</span>
          <span className="type-body-s text-muted">Optional · in ₹ INR</span>
        </legend>
        <div className="flex flex-wrap gap-8">
          {budgetOptions.map((o) => (
            <label key={o.value} className="cursor-pointer">
              <input type="radio" name="budget" value={o.value} className="peer sr-only" />
              <span
                className="type-ui inline-flex rounded-pill border border-ink bg-white px-16 py-[10px] transition-colors
                  duration-[var(--duration-fast)] peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3
                  peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:bg-ink/5 peer-checked:hover:bg-ink"
              >
                {o.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-8">
        <label htmlFor="lead-message" className="type-ui">
          Tell us about your project <span className="text-ember-text">*</span>
        </label>
        <textarea
          id="lead-message"
          name="message"
          required
          rows={4}
          placeholder="Your goal, timeline and anything we should know…"
          onBlur={onBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${fieldClass('message')} min-h-[120px] resize-y`}
        />
        {errorText('message')}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group type-ui flex h-56 w-full items-center justify-between rounded-pill bg-ink pr-[10px] pl-24 text-paper
          transition-[background-color,transform] duration-[var(--duration-fast)] ease-standard hover:bg-ink2 active:scale-[0.99]
          disabled:cursor-wait disabled:opacity-80"
      >
        <span>{pending ? 'Sending…' : 'Get my free plan'}</span>
        <span
          aria-hidden="true"
          className="grid size-36 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:translate-x-4"
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
      </button>

      <p className="type-body-s text-muted">
        By sending, you agree to our{' '}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  )
}

// Ink chevron for native selects (Figma "▾"), drawn as an inline SVG so the select stays native and accessible.
const selectArrow = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230D0F0C' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 16px center',
} as const
