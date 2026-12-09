import type { EngineKey } from '../service-catalogue'
import type { DeliverableIcon, IndustryKey, StepIcon } from '../service-details'

/**
 * Per-service copy for the 35 service pages without a Figma design (everything except AI agent development).
 * draftService() in service-details.ts merges it into the shared template.
 *
 * Copy rules (dummy-data clean-up, 8 Dec 2026):
 * - No outcome claims: no percentages, multipliers, revenue, "X clients", ratings or case results.
 * - No client names, testimonials or quotes.
 * - Numbers only where they are our own commitment or a plain fact of the work: timelines (consistent with the
 *   service's row on its engine hub), counts of things delivered, "24/7", "30 days of support", etc.
 * - Plain English, short sentences, UK spelling, markets India / UAE / UK.
 */
export type ServiceCopy = {
  /** H1 — the promise, one sentence, ≤ 75 characters, ends with a full stop. */
  title: string
  /** Hero paragraph, 1–2 sentences, ≤ 220 characters. */
  intro: string
  /** Three hero facts — commitments or plain facts, never results. */
  stats: [Stat, Stat, Stat]
  /** Answer to "What is <service>?" — 2–3 sentences, ≤ 320 characters, self-contained (quoted by AI search). */
  answer: string
  deliverables: { title: string; intro: string; items: [Item, Item, Item, Item, Item, Item] }
  /** Three short examples per industry (≤ 40 characters each). */
  useCases: { title: string; intro: string; items: Record<IndustryKey, [string, string, string]> }
  process: { title: string; intro: string; steps: [Step, Step, Step, Step] }
  /** 8–12 real tools / platforms used for this service. */
  stack: string[]
  cost: { drivers: [Driver, Driver, Driver, Driver, Driver]; note: string }
  fit: { good: [string, string, string]; notFit: [string, string, string] }
  /** Five questions buyers really ask about this service, each answer 1–3 sentences. */
  faq: [Qa, Qa, Qa, Qa, Qa]
  /** The bundle box under "Get more from one team". */
  combo: { title: string; text: string }
  /** Three or four related services (any engine), with one line on why they go together. */
  related: { engine: EngineKey; slug: string; text: string }[]
}

type Stat = { value: string; label: string }
type Item = { icon: DeliverableIcon; title: string; text: string }
type Step = { when: string; title: string; text: string; icon: StepIcon; signOff: string }
type Driver = { title: string; text: string }
type Qa = { q: string; a: string }
