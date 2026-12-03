'use client'

import { useSyncExternalStore } from 'react'

import { booked, thankYou } from '@/content/next-steps'
import { ENQUIRY_KEY } from '@/lib/leads'

const noop = () => () => {}

function readFirstName() {
  try {
    const v = JSON.parse(sessionStorage.getItem(ENQUIRY_KEY) ?? '{}') as { firstName?: string }
    return (v.firstName ?? '').slice(0, 40)
  } catch {
    return ''
  }
}

/** The visitor's first name from the contact form (this tab only). Renders the generic title on the server. */
export function useFirstName() {
  return useSyncExternalStore(noop, readFirstName, () => '')
}

/** H1 that greets the visitor by first name once the page is in the browser. */
export function GreetingTitle({ kind, id }: { kind: 'thank-you' | 'booked'; id: string }) {
  const name = useFirstName()
  const text = kind === 'thank-you' ? thankYou.title(name) : booked.title(name)
  return (
    <h1 id={id} className="type-mobile-display lg:type-h1">
      {text}
    </h1>
  )
}
