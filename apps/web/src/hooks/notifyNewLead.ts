import type { CollectionAfterChangeHook } from 'payload'

import { budgetOptions, serviceOptions, timelineOptions } from '@/lib/leads'
import { absoluteUrl } from '@/lib/site'

const label = (list: readonly { value: string; label: string }[], v?: string | null) =>
  list.find((o) => o.value === v)?.label ?? '—'

/**
 * Emails the sales inbox when a new lead is saved. Recipients come from LEAD_NOTIFY_TO (comma-separated).
 * Uses Payload's email adapter: until one is configured (Resend / SMTP — see docs/09-integrations.md) Payload
 * prints the email to the server log instead of sending it. A failed email never blocks saving the lead.
 * Plain text only, so nothing a visitor typed can render as HTML in the inbox.
 */
export const notifyNewLead: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const to = (process.env.LEAD_NOTIFY_TO ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!to.length) {
    req.payload.logger.warn('[lead] LEAD_NOTIFY_TO is not set — no notification email sent')
    return doc
  }
  const lines = [
    `New enquiry from ${doc.name} <${doc.email}>`,
    '',
    `Company:  ${doc.company || '—'}`,
    `Phone:    ${doc.phone || '—'}`,
    `Service:  ${label(serviceOptions, doc.service)}`,
    `Timeline: ${label(timelineOptions, doc.timeline)}`,
    `Budget:   ${label(budgetOptions, doc.budget)}`,
    `NDA:      ${doc.nda ? 'Yes' : 'No'}`,
    `Page:     ${doc.sourcePage || '/'}`,
    '',
    'Message:',
    doc.message || '—',
    '',
    `Open in admin: ${absoluteUrl(`/admin/collections/leads/${doc.id}`)}`,
    'Promise on the site: reply within one business day.',
  ]
  try {
    await req.payload.sendEmail({
      to,
      replyTo: doc.email,
      subject: `New lead: ${doc.name}${doc.company ? ` (${doc.company})` : ''}`,
      text: lines.join('\n'),
    })
  } catch (err) {
    req.payload.logger.error({ err }, '[lead] notification email failed (lead was saved)')
  }
  return doc
}
