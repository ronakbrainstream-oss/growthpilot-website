import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/** Tag used by every cached CMS read that affects the whole site (header, footer, facts). */
export const SITE_TAG = 'site-globals'
/** Tags for cached collection reads (lib/content.ts). */
export const ARTICLES_TAG = 'cms-articles'
export const CASES_TAG = 'cms-cases'
/** Services and service areas: the service pages, area hubs, Services hub, menus, industry pages. */
export const SERVICES_TAG = 'cms-services'

const expire = (tag: string) => {
  try {
    // expire: 0 → the next request gets fresh data (no stale-while-revalidate for editors)
    revalidateTag(tag, { expire: 0 })
  } catch {
    // Called outside a Next.js request (e.g. seed script) — nothing to revalidate.
  }
}

/** After a global is saved in the admin, refresh cached reads so every page shows the change. */
export const revalidateSite: GlobalAfterChangeHook = ({ doc, req }) => {
  if (!req.context?.disableRevalidate) expire(SITE_TAG)
  return doc
}

/** After a collection document is saved or deleted, refresh the pages that list or show it. */
export const revalidateCollection = (tag: string) => {
  const afterChange: CollectionAfterChangeHook = ({ doc, req }) => {
    if (!req.context?.disableRevalidate) expire(tag)
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    if (!req.context?.disableRevalidate) expire(tag)
    return doc
  }
  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}
