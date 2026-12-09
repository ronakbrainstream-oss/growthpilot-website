/**
 * Careers page (/careers) — no Figma design; built from the About "Careers teaser" and the site's section patterns.
 * DUMMY: every open role, the perks, the hiring steps and the FAQ answers until HR confirms them. Show only roles
 * that are really open; an empty `roles` list shows the "no open roles" note and keeps the general application.
 */

export type Role = {
  /** Stable id sent with an application — keep it when the title changes. */
  slug: string
  title: string
  team: 'Engineering' | 'AI' | 'Marketing' | 'Design' | 'Cloud' | 'Delivery'
  location: string
  type: 'Full-time' | 'Contract' | 'Internship'
  summary: string
}

export const hero = {
  eyebrow: 'Careers',
  title: 'Do the best work of your career — with people who care about the result.',
  intro:
    'Small senior teams, real ownership from day one, and work that ships to clients across India, the UAE and the UK.',
  facts: [
    { value: '60+', label: 'people, all in-house' },
    { value: '3', label: 'offices · hybrid work' },
    { value: '10 days', label: 'from application to offer' },
  ],
}

export const perks = {
  eyebrow: 'Why work here',
  title: 'What you get, in writing.',
  items: [
    { title: 'Real ownership', text: 'You work with the client directly and own the result — not a ticket queue.' },
    { title: 'Learning budget', text: 'A yearly budget for courses and conferences. Certifications are paid by us.' },
    { title: 'Hybrid by default', text: 'Office days are for planning and workshops. Deep work happens wherever it works best.' },
    { title: 'Four engines', text: 'Move across web, marketing, AI and cloud projects as you grow — without changing jobs.' },
    { title: 'Health cover', text: 'Medical insurance for you and your family from your first day.' },
    { title: 'Fair pay, shared openly', text: 'Salary bands are shared before the first interview. No haggling games.' },
  ],
}

export const roles: Role[] = [
  {
    slug: 'senior-full-stack-engineer',
    title: 'Senior full-stack engineer (Next.js)',
    team: 'Engineering',
    location: 'Ahmedabad · hybrid',
    type: 'Full-time',
    summary: 'Build client websites and web apps on Next.js, Node and Postgres. 5+ years.',
  },
  {
    slug: 'ai-engineer',
    title: 'AI engineer — agents and workflows',
    team: 'AI',
    location: 'Ahmedabad or remote (India)',
    type: 'Full-time',
    summary: 'Design, test and ship LLM agents with evals, guardrails and audit trails. 3+ years.',
  },
  {
    slug: 'performance-marketing-lead',
    title: 'Performance marketing lead',
    team: 'Marketing',
    location: 'Dubai · hybrid',
    type: 'Full-time',
    summary: 'Own paid search and social for UAE clients, from tracking to reporting. 5+ years.',
  },
  {
    slug: 'product-designer',
    title: 'Product designer',
    team: 'Design',
    location: 'Ahmedabad · hybrid',
    type: 'Full-time',
    summary: 'Design websites and product flows in Figma, from research to a working design system. 3+ years.',
  },
  {
    slug: 'cloud-devops-engineer',
    title: 'Cloud and DevOps engineer',
    team: 'Cloud',
    location: 'Remote (India)',
    type: 'Full-time',
    summary: 'Run AWS and Vercel set-ups, CI/CD and monitoring for client systems. 4+ years.',
  },
]

/** Option shown in the form for people who don't see their role listed. */
export const GENERAL_APPLICATION = { slug: 'general', title: 'General application — none of the above' }

export const process = {
  eyebrow: 'How we hire',
  title: 'Four steps, about ten days.',
  steps: [
    { title: 'Apply', text: 'Send the short form below. A real person reads every application.', time: 'Reply in 5 working days' },
    { title: 'Intro call', text: '30 minutes with the hiring lead about you, the role and the pay band.', time: '30 min' },
    { title: 'Work sample', text: 'A small paid task or a walk-through of work you have already done — your choice.', time: '2–3 hours' },
    { title: 'Meet the team', text: 'Meet the people you would work with, then a written offer.', time: '1 hour' },
  ],
}

export const faq = {
  title: 'Questions about working here.',
  items: [
    { q: 'Do I need a CV?', a: 'No. A LinkedIn profile or portfolio link and a few lines about what you have built are enough to start.' },
    { q: 'Do you hire remote?', a: 'Some roles are fully remote within India. Client-facing roles in the UAE and UK are hybrid from those offices.' },
    { q: 'Do you sponsor visas?', a: 'Not at the moment. You need the right to work in the country the role is based in.' },
    { q: 'Do you take interns or freshers?', a: 'Yes — through our 12-week student programme each year. Apply with a general application and mention it.' },
    { q: 'What happens to my data?', a: 'We use it only for hiring and delete it 12 months after the process ends, unless you ask us to keep it longer. See the Privacy Policy.' },
  ],
}

export const email = 'careers@growthpilot.ai'
