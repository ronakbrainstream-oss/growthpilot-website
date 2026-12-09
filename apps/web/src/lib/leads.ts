// Shared by the consultation form (client), the server action and the Leads collection,
// so the options and the rules can never drift apart.

export const serviceOptions = [
  { value: 'build', label: 'Build — website, app or software' },
  { value: 'grow', label: 'Grow — ads, SEO and content' },
  { value: 'automate', label: 'Automate — AI agents and workflows' },
  { value: 'scale', label: 'Scale — cloud and data' },
  { value: 'team', label: 'A dedicated team' },
  { value: 'unsure', label: 'Not sure yet' },
] as const

export const timelineOptions = [
  { value: 'now', label: 'Immediately' },
  { value: 'month', label: 'This month' },
  { value: 'quarter', label: '1–3 months' },
  { value: 'exploring', label: 'Just exploring' },
] as const

// DUMMY bands until sales confirms (Figma "Fast-fill rules" rule 10). Used for routing only.
// Currency follows the visitor's country later (AED / £ / USD); INR is the default for now.
export const budgetOptions = [
  { value: 'inr-under-5l', label: 'Under ₹5L' },
  { value: 'inr-5-15l', label: '₹5–15L' },
  { value: 'inr-15-40l', label: '₹15–40L' },
  { value: 'inr-40l-plus', label: '₹40L+' },
  { value: 'unsure', label: 'Not sure yet' },
] as const

export type LeadInput = {
  name: string
  email: string
  phone?: string
  service?: string
  timeline?: string
  budget?: string
  message: string
  company?: string
}

/**
 * Which form sent the lead. The Contact page form (Figma 61:4448) asks for the service and makes the message
 * optional; the Home consultation form keeps the message required.
 */
export type LeadForm = 'consultation' | 'contact' | 'popup'

export type LeadErrors = Partial<Record<keyof LeadInput, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** Optional phone: digits with spaces, dashes, brackets and a leading +; 7–15 digits (E.164 maximum). */
const PHONE = /^\+?[\d\s()-]+$/
const inList = (list: readonly { value: string }[], v?: string) => !v || list.some((o) => o.value === v)

/** Plain-words errors shown under each field (Fast-fill rule 05). */
export function validateLead(input: LeadInput, form: LeadForm = 'consultation'): LeadErrors {
  const errors: LeadErrors = {}
  if (input.name.trim().length < 2) errors.name = 'Please enter your name.'
  else if (input.name.length > 120) errors.name = 'Please keep your name under 120 characters.'
  if (!EMAIL.test(input.email.trim())) errors.email = 'Please enter a valid email, like name@company.com.'
  const phone = (input.phone ?? '').trim()
  const digits = phone.replace(/\D/g, '').length
  if (phone && (!PHONE.test(phone) || digits < 7 || digits > 15))
    errors.phone = 'Please enter a valid phone number, like +91 98765 43210.'
  if (form === 'contact' && !input.service) errors.service = 'Please choose what you need.'
  else if (!inList(serviceOptions, input.service)) errors.service = 'Please choose a service from the list.'
  if (!inList(timelineOptions, input.timeline)) errors.timeline = 'Please choose a timeline from the list.'
  if (!inList(budgetOptions, input.budget)) errors.budget = 'Please choose a budget from the list.'
  const message = input.message.trim()
  if ((form === 'consultation' || form === 'popup') && message.length < 10)
    errors.message = 'Please tell us a little more (at least 10 characters).'
  else if (input.message.length > 5000) errors.message = 'Please keep it under 5,000 characters.'
  if ((input.company ?? '').length > 120) errors.company = 'Please keep the company name under 120 characters.'
  return errors
}

/** Fast-fill rule 04: guess the company from a work email domain (priya@northpeak.co → Northpeak). */
const FREE_MAIL = /^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|gmx|zoho|rediffmail|mail|yandex)\./i
export function companyFromEmail(email: string): string {
  const domain = email.trim().toLowerCase().split('@')[1]
  if (!domain || !domain.includes('.') || FREE_MAIL.test(domain)) return ''
  const name = domain.split('.')[0]
  return name.charAt(0).toUpperCase() + name.slice(1)
}

/** sessionStorage key: the contact form saves { firstName, service } here for the /contact/thank-you greeting. */
export const ENQUIRY_KEY = 'gp-enquiry'
