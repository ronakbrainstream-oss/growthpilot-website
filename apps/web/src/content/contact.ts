/**
 * Contact page copy — Figma "Contact — Desktop 1440 (/contact)" (61:4366) and the form states (64:6691).
 * DUMMY values (name, phone, addresses, rating, testimonials) must be replaced before launch.
 */

export const contactHero = {
  label: 'Contact',
  title: 'Tell us what you need. A senior lead replies within one business day.',
  intro:
    'No sales scripts and no auto-responders. A real person reads every message and replies with a clear next step — even if we’re not the right fit.',
  // DUMMY name until the founders confirm who reads enquiries.
  responder: {
    initials: 'AM',
    line: 'Your enquiry goes to Arjun Mehta',
    role: 'Co-founder · reads every new enquiry personally',
  },
  fasterLabel: 'Prefer to talk now?',
}

export type FasterOption = { icon: 'clock' | 'chat' | 'mail'; title: string; text: string; href: string; external?: boolean }

// The booking link and WhatsApp number are DUMMY until the scheduling tool and business number are set up.
export const fasterOptions: FasterOption[] = [
  {
    icon: 'clock',
    title: 'Book a 15-min call',
    text: 'Pick a time that suits you — India, UAE or UK hours',
    href: '#contact-form',
  },
  {
    icon: 'chat',
    title: 'WhatsApp us',
    text: '+91 00000 00000 · replies 9:00–19:00 IST',
    href: 'https://wa.me/910000000000',
    external: true,
  },
  {
    icon: 'mail',
    title: 'hello@growthpilot.ai',
    text: 'For new projects and partnerships',
    href: 'mailto:hello@growthpilot.ai',
  },
]

/** Service chips (one tap, required). Values match serviceOptions in lib/leads.ts. */
export const contactServices = [
  { value: 'build', label: 'Build a product' },
  { value: 'automate', label: 'Automate with AI' },
  { value: 'grow', label: 'Grow — marketing' },
  { value: 'scale', label: 'Scale — cloud & data' },
  { value: 'unsure', label: 'Not sure yet' },
] as const

export const nextSteps = {
  eyebrow: 'What happens next',
  title: 'From message to plan in three steps.',
  steps: [
    {
      when: 'Within 1 business day',
      title: 'We reply',
      text: 'A senior lead reads your message and replies with questions or a time to talk.',
    },
    {
      when: 'At a time that suits you',
      title: '15-minute call',
      text: 'We understand the goal, the numbers and the constraints. No sales script.',
    },
    {
      when: 'Within 3 business days',
      title: 'Written next step',
      text: 'A short plan: what to do first, rough timeline and the right way to work together.',
    },
  ],
}

export type Inbox = { icon: 'rocket' | 'shield' | 'users' | 'megaphone'; title: string; email: string; text: string }

export const inboxes = {
  eyebrow: 'The right inbox',
  title: 'Reach the right team directly.',
  aside: 'Separate inboxes so nothing waits in the wrong queue.',
  items: [
    {
      icon: 'rocket',
      title: 'New projects',
      email: 'hello@growthpilot.ai',
      text: 'Websites, software, marketing, AI and cloud enquiries.',
    },
    {
      icon: 'shield',
      title: 'Existing clients',
      email: 'support@growthpilot.ai',
      text: 'Your account lead replies; urgent issues follow your SLA.',
    },
    {
      icon: 'users',
      title: 'Careers',
      email: 'careers@growthpilot.ai',
      text: 'Open roles and internships. We reply to every applicant.',
    },
    {
      icon: 'megaphone',
      title: 'Partners & press',
      email: 'partners@growthpilot.ai',
      text: 'Technology partners, events and media.',
    },
  ] satisfies Inbox[],
}

export type Office = {
  country: string
  kind: string
  focus: string
  address: string
  /** IANA time zone for the live clock. */
  timeZone: string
  zoneLabel: string
  /** Working days as JS weekday numbers (0 = Sunday) and opening hours in local time. */
  days: number[]
  open: string
  close: string
  hoursLabel: string
  mapsHref: string
}

// DUMMY addresses and map links until the offices are confirmed.
export const offices = {
  eyebrow: 'Offices',
  title: 'Three locations. Your time zone covered.',
  aside: 'Delivery overlaps at least four hours with your working day.',
  items: [
    {
      country: 'India',
      kind: 'Delivery centre',
      focus: 'Engineering, AI, data, design',
      address: 'Street address, city, postcode (DUMMY)',
      timeZone: 'Asia/Kolkata',
      zoneLabel: 'IST · UTC+5:30',
      days: [1, 2, 3, 4, 5],
      open: '09:30',
      close: '18:30',
      hoursLabel: 'Mon–Fri · 9:30–18:30',
      mapsHref: 'https://maps.google.com/?q=India',
    },
    {
      country: 'UAE',
      kind: 'Client office',
      focus: 'Strategy, sales and marketing',
      address: 'Street address, city, postcode (DUMMY)',
      timeZone: 'Asia/Dubai',
      zoneLabel: 'GST · UTC+4',
      days: [0, 1, 2, 3, 4],
      open: '09:00',
      close: '18:00',
      hoursLabel: 'Sun–Thu · 9:00–18:00',
      mapsHref: 'https://maps.google.com/?q=Dubai',
    },
    {
      country: 'UK',
      kind: 'Client office',
      focus: 'Strategy and account leadership',
      address: 'Street address, city, postcode (DUMMY)',
      timeZone: 'Europe/London',
      zoneLabel: 'GMT · UTC+0',
      days: [1, 2, 3, 4, 5],
      open: '09:00',
      close: '17:30',
      hoursLabel: 'Mon–Fri · 9:00–17:30',
      mapsHref: 'https://maps.google.com/?q=London',
    },
  ] satisfies Office[],
}

// DUMMY testimonials and rating until real, approved quotes are collected.
export const contactTrust = {
  quotes: [
    {
      quote: 'They replied the same afternoon with three sharp questions — and a plan two days later.',
      who: 'Omar A. · Owner, real-estate brokerage · UAE',
    },
    {
      quote: 'The first call was with the engineer who later built our platform.',
      who: 'James O. · CEO, e-commerce brand · UK',
    },
  ],
  facts: [
    { label: 'Rating', text: '4.9 average on Clutch, Google and G2' },
    { label: 'NDA', text: 'Mutual NDA before you share details' },
    { label: 'Data', text: 'Used only to reply — never sold' },
  ],
}

// Answer 1 is from Figma; answers 2–6 are drafted copy for sign-off.
export const contactFaq = {
  eyebrow: 'FAQ',
  title: 'Before you get in touch.',
  items: [
    {
      q: 'How fast will you reply?',
      a: 'Within one business day, from a senior lead — usually the same day during India, UAE or UK hours.',
    },
    {
      q: 'Can I speak to an engineer, not a salesperson?',
      a: 'Yes. The first call is with a senior lead who has built what you are asking about. If it gets technical, we bring the engineer who would do the work.',
    },
    {
      q: 'Do you sign an NDA?',
      a: 'Yes. Tick “Send me a mutual NDA” in the form and we send one for e-signature before you share any details.',
    },
    {
      q: 'Is there a minimum project size?',
      a: 'No fixed minimum. Most projects start with a small, fixed first step, so you can see the work before committing to more.',
    },
    {
      q: 'Do you work with startups and larger companies?',
      a: 'Yes. Most clients are SMEs and mid-market companies; we also work with funded startups and with teams inside larger groups.',
    },
    {
      q: 'I’m a freelancer or vendor — who do I contact?',
      a: 'Write to partners@growthpilot.ai with what you offer and a link to your work. Please don’t use the enquiry form — it goes to the sales team.',
    },
  ],
}
