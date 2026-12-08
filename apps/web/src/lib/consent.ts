// Cookie consent: one first-party cookie holds the visitor's choice, so the server can read it too.
// Strictly necessary storage needs no consent; analytics and marketing tags must check hasConsent() first.

export type ConsentCategory = 'analytics' | 'marketing'
export type Consent = { v: 1; analytics: boolean; marketing: boolean; date: string }

export const CONSENT_COOKIE = 'gp-consent'
/** Ask again after six months (ICO / EU guidance: re-ask at a reasonable interval). */
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182
/** Fired on window after the visitor saves a choice. detail: Consent. */
export const CONSENT_CHANGE_EVENT = 'gp-consent-change'
/** Fire on window to open the cookie settings popup from anywhere (footer, /cookies page). */
export const OPEN_SETTINGS_EVENT = 'gp-open-cookie-settings'

/** Reads the stored choice; null when the visitor has not chosen yet (or the cookie is from an older format). */
export function parseConsent(raw: string | undefined | null): Consent | null {
  if (!raw) return null
  try {
    const c = JSON.parse(decodeURIComponent(raw)) as Partial<Consent>
    if (c.v !== 1 || typeof c.analytics !== 'boolean' || typeof c.marketing !== 'boolean') return null
    return { v: 1, analytics: c.analytics, marketing: c.marketing, date: String(c.date ?? '') }
  } catch {
    return null
  }
}

export function readConsent(): Consent | null {
  if (typeof document === 'undefined') return null
  const raw = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1)
  return parseConsent(raw)
}

export function saveConsent(choice: Pick<Consent, ConsentCategory>): Consent {
  const consent: Consent = { v: 1, ...choice, date: new Date().toISOString() }
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_CHANGE_EVENT, { detail: consent }))
  return consent
}

/** True only after the visitor opted in to this category. Use before loading any analytics or marketing tag. */
export function hasConsent(category: ConsentCategory): boolean {
  return readConsent()?.[category] === true
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
