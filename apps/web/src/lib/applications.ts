// Shared by the careers form (client), its server action and the Applications collection.
import { GENERAL_APPLICATION, roles } from '@/content/careers'

export const locationOptions = [
  { value: 'india', label: 'India' },
  { value: 'uae', label: 'UAE' },
  { value: 'uk', label: 'UK' },
  { value: 'other', label: 'Somewhere else' },
] as const

/** Every role a visitor can apply for: the open roles plus a general application. */
export const roleOptions = [...roles.map((r) => ({ value: r.slug, label: r.title })), {
  value: GENERAL_APPLICATION.slug,
  label: GENERAL_APPLICATION.title,
}]

export type ApplicationInput = {
  name: string
  email: string
  role: string
  location: string
  link: string
  message: string
}

export type ApplicationErrors = Partial<Record<keyof ApplicationInput | 'consent', string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** https:// link only, so nothing else (javascript:, data:) ever reaches the admin as a clickable link. */
export function isWebLink(value: string) {
  try {
    const url = new URL(value)
    return (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname.includes('.')
  } catch {
    return false
  }
}

/** Adds https:// to a bare domain ("linkedin.com/in/x"), so people don't have to type it. */
export function normaliseLink(value: string) {
  const v = value.trim()
  if (!v) return ''
  return /^https?:\/\//i.test(v) ? v : `https://${v}`
}

export function validateApplication(input: ApplicationInput, consent = true): ApplicationErrors {
  const errors: ApplicationErrors = {}
  if (input.name.trim().length < 2) errors.name = 'Please enter your name.'
  else if (input.name.length > 120) errors.name = 'Please keep your name under 120 characters.'
  if (!EMAIL.test(input.email.trim())) errors.email = 'Please enter a valid email, like name@example.com.'
  if (!roleOptions.some((o) => o.value === input.role)) errors.role = 'Please choose a role.'
  if (input.location && !locationOptions.some((o) => o.value === input.location))
    errors.location = 'Please choose a location from the list.'
  if (!input.link) errors.link = 'Please add a LinkedIn, GitHub or portfolio link.'
  else if (input.link.length > 300 || !isWebLink(input.link)) errors.link = 'Please enter a full link, like linkedin.com/in/yourname.'
  const message = input.message.trim()
  if (message.length < 20) errors.message = 'Tell us a little more (at least 20 characters).'
  else if (input.message.length > 3000) errors.message = 'Please keep it under 3,000 characters.'
  if (!consent) errors.consent = 'Please confirm you have read how we use your data.'
  return errors
}
