'use client'

import { useState } from 'react'

/**
 * Figma: newsletter field + Subscribe (one field, double opt-in — dev note 04). LAUNCH CHECK: no newsletter provider
 * yet, so nothing is saved; the form says so plainly instead of pretending to subscribe.
 */
export function NewsletterForm() {
  const [done, setDone] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
      className="flex flex-col gap-12"
    >
      <div className="flex flex-col gap-12 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Work email
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@company.com"
          className="type-body-s w-full rounded-pill border border-white bg-transparent px-20 py-[14px] text-white placeholder:text-paper-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime"
        />
        <button type="submit" className="type-ui shrink-0 rounded-pill bg-lime px-24 py-[14px] text-ink hover:bg-white">
          Subscribe
        </button>
      </div>
      {done && (
        <p role="status" className="type-body-s text-lime">
          Sign-ups open soon — nothing was saved yet. Email hello@growthpilot.ai to be added to the first issue.
        </p>
      )}
    </form>
  )
}
