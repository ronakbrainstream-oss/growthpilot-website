import type { CollectionAfterChangeHook } from 'payload'

import { locationOptions, roleOptions } from '@/lib/applications'
import { absoluteUrl } from '@/lib/site'

const label = (list: readonly { value: string; label: string }[], v?: string | null) =>
  list.find((o) => o.value === v)?.label ?? v ?? '—'

/**
 * Emails the hiring inbox when a new application is saved. Recipients: CAREERS_NOTIFY_TO, else LEAD_NOTIFY_TO
 * (comma-separated). Same rules as notifyNewLead: plain text only, and a failed email never blocks saving.
 */
export const notifyNewApplication: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const to = (process.env.CAREERS_NOTIFY_TO || process.env.LEAD_NOTIFY_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!to.length) {
    req.payload.logger.warn('[application] CAREERS_NOTIFY_TO / LEAD_NOTIFY_TO not set — no notification email sent')
    return doc
  }
  const role = label(roleOptions, doc.role)
  const lines = [
    `New application from ${doc.name} <${doc.email}>`,
    '',
    `Role:     ${role}`,
    `Location: ${label(locationOptions, doc.location)}`,
    `Link:     ${doc.link}`,
    '',
    'What they have built:',
    doc.message,
    '',
    `Open in admin: ${absoluteUrl(`/admin/collections/applications/${doc.id}`)}`,
    'Promise on the site: reply within 5 working days.',
  ]
  try {
    await req.payload.sendEmail({
      to,
      replyTo: doc.email,
      subject: `New application: ${doc.name} — ${role}`,
      text: lines.join('\n'),
    })
  } catch (err) {
    req.payload.logger.error({ err }, '[application] notification email failed (application was saved)')
  }
  return doc
}
