/**
 * Dedicated teams page copy — Figma "Dedicated teams — Desktop 1440 (/dedicated-teams)" (71:9931).
 * Copy is from Figma. DUMMY (see docs/generated/dummy-data-register.md): vetting funnel numbers, sample profiles,
 * the SaaS NDA case + CTO quote, and FAQ answers 2–4. BUSINESS SIGN-OFF NEEDED: the commitments strip, hours and
 * contract terms become contract terms — legal + finance must confirm before launch (Figma dev note 02).
 */

/** LAUNCH CHECK: Figma's dev note asks for a short team form (stack, roles, seniority, time zone, start date). Until it
 * exists, the "named profiles" CTA opens the Contact form with a topic. */
export const profilesCta = { label: 'Get named profiles in 2 days', href: '/contact?topic=team-profiles#contact-form' }
export const callCta = { label: 'Book a 15-min call', href: '/contact#book' }

export const hero = {
  eyebrow: 'Dedicated teams',
  title: 'Engineers who work only on your product.',
  intro: 'Hand-picked, vetted and managed by us — directed by you. A team that ships in week one, not month three.',
  image: {
    src: '/images/teams/dedicated-hero.jpg',
    alt: 'Three colleagues leaning over a laptop at a shared desk, planning work together',
    width: 1800,
    height: 1200,
  },
  commitments: [
    { value: '2 days', label: 'Named profiles to interview' },
    { value: 'Week 1', label: 'First merged pull request' },
    { value: '10 days', label: 'Replacement if someone isn’t right' },
    { value: '30 days', label: 'Notice to scale down or exit' },
  ],
}

export const shortAnswer = {
  question: 'What is a dedicated development team?',
  answer:
    'A dedicated team is a group of engineers who work only on your product, directed by you and managed by us. We handle hiring, HR, laptops, security and replacements; you set priorities and review the work. You interview named profiles within 2 days, and the first code is merged in week one.',
  facts: [
    { label: 'Profiles', value: 'Named, within 2 days' },
    { label: 'Team size', value: '1–8+ people' },
    { label: 'Terms', value: '30-day notice · 10-day replacement' },
  ],
}

export type Seat = 'Lead' | 'Eng' | 'QA' | 'PM' | 'UX'

export const pods = {
  eyebrow: 'Pick a shape',
  title: 'Three team shapes. Change it any month.',
  intro: 'Start small and grow, or bring in a full pod for a big roadmap. Every pod has a lead who owns quality.',
  items: [
    {
      name: 'Starter pod',
      size: '1–2 engineers',
      makeup: '+ a part-time tech lead',
      seats: ['Lead', 'Eng'] as Seat[],
      bestFor: 'A clear backlog that needs more hands.',
      featured: false,
    },
    {
      name: 'Product pod',
      size: '3–5 people',
      makeup: 'Lead · 2–3 engineers · QA',
      seats: ['Lead', 'Eng', 'Eng', 'Eng', 'QA'] as Seat[],
      bestFor: 'A product roadmap you want shipped every two weeks.',
      featured: true,
    },
    {
      name: 'Scale pod',
      size: '6–8+ people',
      makeup: '+ product manager and designer',
      seats: ['PM', 'Lead', 'Eng', 'Eng', 'Eng', 'Eng', 'QA', 'UX'] as Seat[],
      bestFor: 'Several streams, one release plan.',
      featured: false,
    },
  ],
  hoursLabel: 'Then pick the hours',
  hoursIntro: 'Every engineer in any pod can be full-time or part-time. Switch at the start of any month.',
  hours: [
    { name: 'Full-time', title: '8 hours a day', detail: 'About 160 hours a month · minimum 1 month', bestFor: 'Best for a roadmap that never stops.' },
    { name: 'Part-time', title: '4 hours a day', detail: 'About 80 hours a month · minimum 1 month', bestFor: 'Best for steady work on a smaller budget.' },
    { name: 'Hour bank', title: 'From 40 hours', detail: 'Paid upfront · use within 2 months', bestFor: 'Best for fixes, updates and small features.' },
  ],
}

export type RoleIcon = 'bot' | 'code' | 'phone' | 'blocks' | 'chart' | 'clipboard' | 'target' | 'users'

export const roles = {
  eyebrow: 'Roles we staff',
  title: 'Eight roles, one standard.',
  items: [
    { name: 'AI engineers', stack: 'LLMs, agents, RAG, evaluation', icon: 'bot' },
    { name: 'Full-stack engineers', stack: 'React, Node, Python, .NET', icon: 'code' },
    { name: 'Mobile engineers', stack: 'iOS, Android, React Native, Flutter', icon: 'phone' },
    { name: 'Cloud & DevOps engineers', stack: 'AWS, Azure, GCP, CI/CD', icon: 'blocks' },
    { name: 'Data engineers', stack: 'Pipelines, warehouses, BI', icon: 'chart' },
    { name: 'QA engineers', stack: 'Manual, automation, performance', icon: 'clipboard' },
    { name: 'Product designers', stack: 'Research, UX, UI systems', icon: 'target' },
    { name: 'Product managers', stack: 'Roadmaps, discovery, delivery', icon: 'users' },
  ] as { name: string; stack: string; icon: RoleIcon }[],
}

/** DUMMY funnel numbers. Bar widths follow Figma (784 → 420 of 1344). */
export const vetting = {
  eyebrow: 'How we vet',
  title: '7 in 100 engineers make it through.',
  intro: 'Every engineer passes the same four stages, reviewed by a senior engineer who has done the job — not a recruiter.',
  stages: [
    { count: '100', name: 'Applications', text: 'CV and portfolio screened against real project needs', width: 784 },
    { count: '38', name: 'Technical test', text: 'Take-home task from a real codebase, reviewed line by line', width: 660 },
    { count: '15', name: 'Live pairing', text: '90 minutes building and debugging with a senior engineer', width: 540 },
    { count: '9', name: 'Communication check', text: 'Written and spoken English, estimating, saying “I don’t know”', width: 460 },
    { count: '7', name: 'Reference + trial project', text: 'Two references and a paid one-week trial project', width: 420 },
  ],
}

/** DUMMY, anonymised by design: monogram, no photo, no full name. Real profiles only after NDA. */
export const profiles = {
  eyebrow: 'What a profile looks like',
  title: 'You see real work, not a CV.',
  items: [
    {
      initials: 'AK',
      role: 'Senior AI engineer',
      meta: '8 years · India',
      stack: 'Python · LangChain · AWS · evaluation',
      shipped: 'Shipped 4 production agents, incl. a WhatsApp booking assistant for 6 clinics',
      overlap: 'UK overlap 09:00–14:00 · UAE overlap full day',
      available: 'Full-time · from 5 January',
    },
    {
      initials: 'SR',
      role: 'Full-stack lead',
      meta: '11 years · India',
      stack: 'React · Node · PostgreSQL · Next.js',
      shipped: 'Led a 5-person pod that rebuilt a billing platform with zero downtime',
      overlap: 'UK overlap 09:00–14:30',
      available: 'Part-time · available now',
    },
    {
      initials: 'MD',
      role: 'Cloud & DevOps engineer',
      meta: '7 years · UAE',
      stack: 'AWS · Terraform · Kubernetes · CI/CD',
      shipped: 'Cut hosting cost 41% for an education platform during exam season',
      overlap: 'UAE + India full day · UK mornings',
      available: 'Full-time or part-time · now',
    },
  ],
  vetted: 'Passed all 5 stages',
}

export const firstThirtyDays = {
  eyebrow: 'From call to shipping',
  title: 'Your first 30 days.',
  steps: [
    { when: 'Day 1–2', title: 'Profiles', text: '2–3 named profiles that match your stack and time zone.', signOff: 'the 2–3 profiles to interview' },
    { when: 'Day 3–5', title: 'Interviews', text: 'You interview and pick. We handle contract and NDA the same day.', signOff: 'who joins the team' },
    { when: 'Week 1', title: 'First merged PR', text: 'Access set up, first small task merged — so you see their work early.', signOff: 'the first merged PR', highlight: true },
    { when: 'Week 2', title: 'First demo', text: 'Working software shown in your sprint review.', signOff: 'the first demo' },
    { when: 'Day 30', title: 'Keep or swap', text: 'A joint review. Not the right fit? Replacement free, within 10 working days.', signOff: 'keep or swap' },
  ],
}

/** Overlap bars: share of the client's working day covered by the India team (Figma track 604, fill 560 / 560 / 308). DUMMY — confirm against real shifts. */
export const workingModel = {
  eyebrow: 'How it runs',
  title: 'You direct the work. We carry everything else.',
  youOwn: ['Roadmap and priorities', 'Daily direction and code review', 'Your repos, tools and rituals'],
  weOwn: ['Hiring, HR and payroll', 'Laptops, security and access hygiene', 'Replacements, leave cover and quality reviews'],
  overlapLabel: 'Working-hours overlap (team in India)',
  overlap: [
    { market: 'UAE clients', text: 'Full working day', share: 560 / 604 },
    { market: 'India clients', text: 'Full working day', share: 560 / 604 },
    { market: 'UK clients', text: '4–5 hours every morning', share: 308 / 604 },
  ],
  tools: ['Jira or Linear', 'GitHub / GitLab', 'Slack or Teams', 'Your CI/CD'],
}

export const contracts = {
  eyebrow: 'The small print, up front',
  title: 'Contracts that work in your market.',
  intro: 'Most team pages hide this. We put it on the page because it is in the contract.',
  terms: [
    { title: 'Local contracting', text: 'Invoiced in INR, AED or GBP through a local entity. VAT/GST handled. No USD surprises.' },
    { title: 'Your IP from day one', text: 'Code lives in your repos from the first commit. IP assigned in the contract, not at the end.' },
    { title: 'Data & security', text: 'NDA before any detail. Encrypted laptops, access you can revoke, DPA for DPDP, PDPL or UK GDPR.' },
    { title: 'Replace or exit', text: 'Replacement within 10 working days. Scale down or exit with 30 days’ notice and a full handover pack.' },
  ],
}

/** DUMMY case + quote (Figma dev note 03). */
export const podCase = {
  eyebrow: 'A product pod in practice',
  client: 'SaaS company · UK · under NDA',
  metrics: [
    { value: '4×', label: 'faster releases' },
    { value: '0 hrs', label: 'downtime at cut-over' },
    { value: '22 mo', label: 'and counting' },
  ],
  summary: 'A lead, three engineers and QA rebuilt the billing platform, then stayed on as the core product team.',
  quote: '“It doesn’t feel like an outsourced team. They argue with our roadmap — in a good way — and they ship every two weeks.”',
  author: 'CTO, SaaS company (name withheld under NDA)',
}

/** LAUNCH CHECK: /work/saas-billing-platform and /insights/* are not built yet (404). */
export const related = [
  { kind: 'Service', title: 'All services and the four engines', href: '/services' },
  { kind: 'Case study', title: 'A 5-person pod that shipped 4× faster', href: '/work/saas-billing-platform' },
  { kind: 'Engine', title: 'Build — software your customers use', href: '/services/build' },
  { kind: 'Company', title: 'Retainer, project or dedicated team? How we engage', href: '/about#how-we-work' },
]

/** Answer 1 from Figma; answers 2–4 are DUMMY drafts. */
export const faq = {
  title: 'Before you build a team.',
  items: [
    {
      q: 'Is there a trial?',
      a: 'Yes. The first 30 days end in a joint review. If the fit is wrong, we replace the person free — or you leave with nothing owed beyond the days worked.',
    },
    {
      q: 'Is there a minimum term?',
      a: 'One month. After that you can scale up any month, or scale down or exit with 30 days’ notice and a full handover pack.',
    },
    {
      q: 'Why no hourly rates on the site?',
      a: 'The price depends on seniority, stack and hours. After a 15-minute call we send a written monthly price with the named profiles — no rate card that hides who actually does the work.',
    },
    {
      q: 'Can the team work inside our company tools and name?',
      a: 'Yes. They use your email, repos, tracker and chat, join your rituals and can introduce themselves as part of your team. The contract, HR and payroll stay with us.',
    },
  ],
}

export const cta = {
  title: 'Meet your next engineers this week.',
  intro: 'Tell us the stack and the time zone. Named profiles in 2 days — interview them before you commit to anything.',
}
