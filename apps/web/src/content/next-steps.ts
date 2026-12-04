/**
 * Thank-you + Call booked copy — Figma "Thank-you — Desktop 1440" and "Call booked — Desktop 1440".
 * DUMMY (dummy-data register): reference numbers, slot times, booking details, phone numbers, reading cards.
 * The visitor's first name comes from the contact form (sessionStorage), never from the URL.
 * LAUNCH CHECK: no booking tool yet (Cal.com / HubSpot meetings) — slot buttons go to /contact#book, and
 * /contact/booked shows sample booking details until the tool redirects here with the real ones.
 */
export const host = {
  initials: 'AM',
  name: 'Arjun Mehta',
  role: 'Co-founder',
}

export const whatsapp = 'https://wa.me/910000000000'

export const thankYou = {
  eyebrow: 'Enquiry received',
  title: (name: string) => (name ? `Thanks, ${name}. Arjun has your brief.` : 'Thanks. Arjun has your brief.'),
  intro: 'Arjun will reply by email within one business day with a few questions and two times to talk. A copy of your enquiry is on its way to your inbox.',
  hostNote: 'Reads every enquiry himself. Mon–Fri, 09:00–18:00 in your time zone.',
  facts: [
    { label: 'Reply target', value: '1 business day' },
    { label: 'Confidential', value: 'NDA before any detail' },
    { label: 'No spam', value: 'No sales sequences' },
  ],
  book: {
    eyebrow: 'Skip the wait',
    title: 'Pick a 15-min slot now',
    text: 'Same person, same brief — no need to repeat yourself. Times are in your time zone.',
    times: ['09:30', '10:00', '11:30', '14:00', '15:30', '16:30'],
    whatsapp: 'Prefer chat? Message Arjun on WhatsApp',
  },
  steps: {
    title: 'Three steps. Everything in writing.',
    intro: 'No pitch deck, no pressure. You get a clear answer on fit, scope and cost within a week.',
    items: [
      { when: 'Within 1 business day', title: 'Arjun replies', text: 'He reads your brief, asks 2–3 sharp questions and offers two call times.', get: 'Email reply' },
      { when: 'Within 2 days', title: '30-min discovery call', text: 'We sign your NDA first if you asked for one. Then we map goals, systems and constraints.', get: 'Call notes, same day' },
      { when: 'Within 5 business days', title: 'Written scope', text: 'Options with timeline and cost — fixed project, monthly retainer or dedicated team.', get: 'Scope document' },
    ],
  },
  missed: { title: 'Missed something?', text: 'Reply to the confirmation email — it goes straight to Arjun.' },
}

export const booked = {
  eyebrow: 'Call booked · invite sent',
  title: (name: string) => (name ? `You’re booked, ${name}. Tuesday at 11:30.` : 'You’re booked. Tuesday at 11:30.'),
  intro: 'A calendar invite with the video link is on its way to your inbox. Arjun will have read your brief before you join — no need to repeat yourself.',
  hostNote: 'Co-founder. Runs the call and sends the written next step the same day.',
  facts: [
    { label: 'Duration', value: '15 minutes' },
    { label: 'Where', value: 'Video link in the invite' },
    { label: 'Confidential', value: 'NDA sent for e-sign' },
  ],
  // Sample booking — replaced by the booking tool's redirect data.
  call: {
    weekday: 'Tue',
    day: '2',
    month: 'Dec',
    time: '11:30 – 11:45',
    date: 'Tuesday, 2 December 2026',
    timezone: 'Your time zone (GMT+5:30)',
    rows: [
      { label: 'Host', value: 'Arjun Mehta' },
      { label: 'Where', value: 'Google Meet · link in invite' },
      { label: 'Reference', value: 'GP-26-0427' },
    ],
    calendars: ['Google', 'Outlook', 'Apple (.ics)'],
    policy: 'Free to change up to 2 hours before.',
  },
  prepare: {
    title: 'Fifteen minutes, used well.',
    intro: 'Nothing to prepare is required. If you have two minutes, these three things make the call twice as useful.',
    items: [
      { title: 'Your goal in one line', text: 'e.g. “Answer every WhatsApp lead in under a minute.”' },
      { title: 'The tools you use today', text: 'CRM, website platform, WhatsApp or helpdesk — names are enough.' },
      { title: 'Timeline and who decides', text: 'Rough is fine. “Not sure yet” is a real answer.' },
    ],
    agenda: [
      { time: '0–3 min', title: 'Your goal', text: 'You talk, Arjun listens.' },
      { time: '3–10 min', title: 'Fit and approach', text: 'Honest view: is this a build, a retainer or a team — or not for us?' },
      { time: '10–15 min', title: 'The next step', text: 'What you get in writing, and when.' },
    ],
    files: 'Want to share files first? Reply to the invite email — decks, screenshots or a short Loom are all fine (max 25 MB).',
  },
}

export const reading = [
  { eyebrow: 'Case study · Real estate', title: 'Northpeak: every WhatsApp property lead answered and qualified in under a minute', meta: '8 min read', href: '/work/northpeak-realty' },
  { eyebrow: 'Playbook · PDF', title: 'AI agent readiness: 24 questions to answer before you build anything', meta: '12 pages · no email needed', href: '/insights#ai-agent-readiness' },
  { eyebrow: 'How we engage', title: 'Fixed project, monthly retainer or dedicated team — what each one includes', meta: '6 min read', href: '/about#how-we-work' },
]

export const noEmail = {
  title: 'No email from us in 10 minutes?',
  text: 'Check spam or promotions, then write to hello@growthpilot.ai with your name. We will find your enquiry.',
  phones: [
    { label: 'India', value: '+91 00000 00000' },
    { label: 'UAE', value: '+971 0 000 0000' },
    { label: 'UK', value: '+44 0000 000000' },
  ],
}
