/** Public site origin for absolute URLs in structured data. Placeholder domain until launch. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://growthpilot.ai').replace(/\/$/, '')

export const absoluteUrl = (path: string) => `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
