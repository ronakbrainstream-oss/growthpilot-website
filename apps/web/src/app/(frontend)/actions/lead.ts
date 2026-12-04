'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'

import { validateLead, type LeadErrors, type LeadForm, type LeadInput } from '@/lib/leads'
import type { Lead } from '@/payload-types'

export type LeadState = { status: 'idle' | 'error' | 'sent'; errors?: LeadErrors; message?: string }

// Simple per-IP limit (Fast-fill rule 06: honeypot + rate limit, no CAPTCHA). In-memory, so it resets on
// deploy and is per instance — enough for launch; move to Redis/Upstash if spam appears.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 10_000) hits.clear() // keep memory bounded
  return recent.length > MAX_PER_WINDOW
}

const text = (fd: FormData, key: string) => {
  const v = fd.get(key)
  return typeof v === 'string' ? v : ''
}

export async function sendLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real people never see or fill this field. Pretend success so bots learn nothing.
  if (text(formData, 'website')) return { status: 'sent' }

  const input: LeadInput = {
    name: text(formData, 'name').trim(),
    email: text(formData, 'email').trim().toLowerCase(),
    service: text(formData, 'service') || undefined,
    timeline: text(formData, 'timeline') || undefined,
    budget: text(formData, 'budget') || undefined,
    message: text(formData, 'message').trim(),
    company: text(formData, 'company').trim() || undefined,
  }
  const form: LeadForm = text(formData, 'form') === 'contact' ? 'contact' : 'consultation'

  const errors = validateLead(input, form)
  if (Object.keys(errors).length) return { status: 'error', errors, message: 'Please check the highlighted fields.' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  if (rateLimited(ip)) {
    return { status: 'error', message: 'Too many messages from this connection. Please try again in a few minutes.' }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'leads',
      data: {
        ...input,
        // Values were checked against the option lists in validateLead().
        service: input.service as Lead['service'],
        timeline: input.timeline as Lead['timeline'],
        budget: input.budget as Lead['budget'],
        nda: text(formData, 'nda') === 'yes',
        sourcePage: text(formData, 'sourcePage').slice(0, 200) || '/',
        status: 'new',
      },
    })
    return { status: 'sent' }
  } catch (err) {
    console.error('[lead] could not save enquiry', err)
    return { status: 'error', message: 'Sorry, something went wrong on our side. Please try again or email us.' }
  }
}
