'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

import { normaliseLink, validateApplication, type ApplicationErrors, type ApplicationInput } from '@/lib/applications'
import { rateLimited } from '@/lib/rate-limit'
import type { Application } from '@/payload-types'

export type ApplicationState = { status: 'idle' | 'error' | 'sent'; errors?: ApplicationErrors; message?: string }

const text = (fd: FormData, key: string) => {
  const v = fd.get(key)
  return typeof v === 'string' ? v : ''
}

export async function sendApplication(_prev: ApplicationState, formData: FormData): Promise<ApplicationState> {
  // Honeypot: real people never see or fill this field. Pretend success so bots learn nothing.
  if (text(formData, 'website')) return { status: 'sent' }

  const input: ApplicationInput = {
    name: text(formData, 'name').trim(),
    email: text(formData, 'email').trim().toLowerCase(),
    role: text(formData, 'role'),
    location: text(formData, 'location'),
    link: normaliseLink(text(formData, 'link')),
    message: text(formData, 'message').trim(),
  }
  const errors = validateApplication(input, text(formData, 'consent') === 'yes')
  if (Object.keys(errors).length) return { status: 'error', errors, message: 'Please check the highlighted fields.' }

  if (await rateLimited('application')) {
    return { status: 'error', message: 'Too many applications from this connection. Please try again in a few minutes.' }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'applications',
      data: {
        ...input,
        // Checked against the option list in validateApplication().
        location: (input.location || undefined) as Application['location'],
        status: 'new',
      },
    })
    return { status: 'sent' }
  } catch (err) {
    console.error('[application] could not save application', err)
    return { status: 'error', message: 'Sorry, something went wrong on our side. Please try again or email us.' }
  }
}
