'use client'

import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { startTransition, useActionState, useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react'

import { sendApplication, type ApplicationState } from '@/app/(frontend)/actions/application'
import {
  locationOptions,
  normaliseLink,
  roleOptions,
  validateApplication,
  type ApplicationErrors,
} from '@/lib/applications'

const initial: ApplicationState = { status: 'idle' }

const inputBase =
  'type-body-s w-full rounded-md border bg-white px-16 py-[14px] text-ink placeholder:text-muted transition-colors duration-[var(--duration-fast)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink'

const chip =
  'type-ui inline-flex rounded-pill border border-ink bg-white px-16 py-[10px] transition-colors duration-[var(--duration-fast)] peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:bg-ink/5 peer-checked:hover:bg-ink'

/**
 * Careers application — same field style and rules as the Contact form (validate on leave, honeypot, rate limit).
 * No CV upload until a private file store exists: a LinkedIn / GitHub / portfolio link instead.
 * "Apply" on a role card links to ?role=<slug>#apply, which pre-selects the role here.
 */
export function ApplicationForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState(sendApplication, initial)
  const [blurErrors, setBlurErrors] = useState<ApplicationErrors>({})
  const formRef = useRef<HTMLFormElement>(null)
  const params = useSearchParams()
  const roleParam = params.get('role')

  useEffect(() => {
    const select = formRef.current?.elements.namedItem('role') as HTMLSelectElement | null
    if (select && roleParam && roleOptions.some((o) => o.value === roleParam)) select.value = roleParam
  }, [roleParam, state])

  // Sent from onSubmit rather than the form's action, so React doesn't clear what was typed when the server returns
  // an error. The action attribute stays as the no-JavaScript fallback.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    startTransition(() => formAction(data))
  }

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    // Leaving a field by clicking Send: skip, or the new error line pushes the button away mid-click.
    if ((e.relatedTarget as HTMLButtonElement | null)?.type === 'submit') return
    const field = e.target.name as keyof ApplicationErrors
    const value = field === 'link' ? normaliseLink(e.target.value) : e.target.value
    if (!value) return setBlurErrors((prev) => ({ ...prev, [field]: undefined }))
    const all = validateApplication({
      name: field === 'name' ? value : 'ok',
      email: field === 'email' ? value : 'ok@ok.ok',
      role: field === 'role' ? value : roleOptions[0].value,
      location: '',
      link: field === 'link' ? value : 'https://ok.ok',
      message: field === 'message' ? value : 'x'.repeat(20),
    })
    setBlurErrors((prev) => ({ ...prev, [field]: all[field] }))
  }

  if (state.status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start gap-16 rounded-md bg-white p-24 text-ink lg:p-32">
        <span className="grid size-44 place-items-center rounded-full bg-lime">
          <Check aria-hidden="true" size={22} strokeWidth={2.5} />
        </span>
        <h3 className="type-h3">Thanks — your application is in.</h3>
        <p className="type-body text-muted">
          A hiring lead reads every application and replies within 5 working days — yes or no. Questions meanwhile:{' '}
          <a href={`mailto:${email}`} className="text-ink underline underline-offset-4">
            {email}
          </a>
          .
        </p>
        <Link href="/about" className="type-ui underline underline-offset-4">
          Meet the team ↗
        </Link>
      </div>
    )
  }

  const errors: ApplicationErrors = { ...blurErrors, ...(state.status === 'error' ? state.errors : {}) }
  const fieldClass = (key: keyof ApplicationErrors) => `${inputBase} ${errors[key] ? 'border-ember-text' : 'border-ink'}`
  const describedBy = (key: keyof ApplicationErrors) => (errors[key] ? `apply-${key}-error` : undefined)
  const errorText = (key: keyof ApplicationErrors) =>
    errors[key] ? (
      <p id={`apply-${key}-error`} className="type-body-s text-ember-text">
        {errors[key]}
      </p>
    ) : null

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="apply-form-title"
      className="flex flex-col gap-20 rounded-md bg-white p-20 text-ink lg:p-32"
    >
      <div className="flex flex-col gap-4">
        <h3 id="apply-form-title" className="type-h3">
          Apply in two minutes
        </h3>
        <p className="type-body-s text-muted">No CV needed — a link and a few lines about your work are enough.</p>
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

      <div className="grid gap-16 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <label htmlFor="apply-name" className="type-ui">
            Full name <span className="text-ember-text">*</span>
          </label>
          <input
            id="apply-name"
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
          <label htmlFor="apply-email" className="type-ui">
            Email <span className="text-ember-text">*</span>
          </label>
          <input
            id="apply-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="name@example.com"
            onBlur={onBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={fieldClass('email')}
          />
          {errorText('email')}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <label htmlFor="apply-role" className="type-ui">
          Role <span className="text-ember-text">*</span>
        </label>
        <select
          id="apply-role"
          name="role"
          required
          defaultValue=""
          onBlur={onBlur}
          aria-invalid={Boolean(errors.role)}
          aria-describedby={describedBy('role')}
          className={`${fieldClass('role')} appearance-none bg-[length:16px] bg-[right_16px_center] bg-no-repeat pr-48`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230D0F0C' stroke-width='2.25'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Choose a role
          </option>
          {roleOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {errorText('role')}
      </div>

      <fieldset className="flex flex-col gap-8">
        <legend className="mb-8 flex items-baseline gap-8">
          <span className="type-ui">Where are you based?</span>
          <span className="type-body-s text-muted">Optional</span>
        </legend>
        <div className="flex flex-wrap gap-8">
          {locationOptions.map((o) => (
            <label key={o.value} className="cursor-pointer">
              <input type="radio" name="location" value={o.value} className="peer sr-only" />
              <span className={chip}>{o.label}</span>
            </label>
          ))}
        </div>
        {errorText('location')}
      </fieldset>

      <div className="flex flex-col gap-8">
        <label htmlFor="apply-link" className="type-ui">
          LinkedIn, GitHub or portfolio link <span className="text-ember-text">*</span>
        </label>
        <input
          id="apply-link"
          name="link"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          placeholder="linkedin.com/in/yourname"
          onBlur={onBlur}
          aria-invalid={Boolean(errors.link)}
          aria-describedby={describedBy('link')}
          className={fieldClass('link')}
        />
        {errorText('link')}
      </div>

      <div className="flex flex-col gap-8">
        <label htmlFor="apply-message" className="type-ui">
          Something you built that you’re proud of <span className="text-ember-text">*</span>
        </label>
        <textarea
          id="apply-message"
          name="message"
          rows={4}
          required
          placeholder="What it was, your part in it, and what changed because of it."
          onBlur={onBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${fieldClass('message')} min-h-[128px] resize-y`}
        />
        {errorText('message')}
      </div>

      <div className="flex flex-col gap-8">
        <label className="type-body-s flex cursor-pointer items-start gap-12">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-[2px] size-20 shrink-0 accent-ink"
          />
          <span>
            I’ve read the{' '}
            <Link href="/privacy#retention" className="underline underline-offset-4">
              Privacy Policy
            </Link>{' '}
            and agree that growthpilot.ai keeps my application for 12 months after hiring ends.
          </span>
        </label>
        {errorText('consent')}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group type-ui flex h-56 w-full items-center justify-between rounded-pill bg-ink pr-[10px] pl-24 text-white
          transition-[background-color,transform] duration-[var(--duration-fast)] ease-standard hover:bg-ink2 active:scale-[0.99]
          disabled:cursor-wait disabled:opacity-80"
      >
        <span>{pending ? 'Sending…' : 'Send application'}</span>
        <span
          aria-hidden="true"
          className="grid size-36 place-items-center rounded-full bg-lime text-ink transition-transform group-hover:translate-x-4"
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
      </button>
    </form>
  )
}
