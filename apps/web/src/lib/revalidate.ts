import { revalidateTag } from 'next/cache'
import type { GlobalAfterChangeHook } from 'payload'

/** Tag used by every cached CMS read that affects the whole site (header, footer, facts). */
export const SITE_TAG = 'site-globals'

/** After a global is saved in the admin, refresh cached reads so every page shows the change. */
export const revalidateSite: GlobalAfterChangeHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) return doc
  try {
    // expire: 0 → the next request gets fresh data (no stale-while-revalidate for editors)
    revalidateTag(SITE_TAG, { expire: 0 })
  } catch {
    // Called outside a Next.js request (e.g. seed script) — nothing to revalidate.
  }
  return doc
}
