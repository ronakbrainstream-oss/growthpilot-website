/**
 * Services overview copy — mirrors Figma "Services overview — Desktop 1440 (/services)" (69:4256).
 * DUMMY (Figma dev note 69:4966): proof cards reuse the Work dummy cases; engagement details and
 * FAQ answers need business sign-off. Moves to the CMS later.
 */
import type { EngineKey } from './service-catalogue'

export const hero = {
  eyebrow: 'Services',
  title: 'Four engines. One accountable team.',
  intro:
    'We build what you sell through, grow who finds it, automate the work in between and scale the systems underneath — with one team owning the number.',
}

export const shortAnswer = {
  question: 'What services does growthpilot.ai offer?',
  answer:
    'We offer 36 services in four engines: Build (websites, apps and custom software), Grow (SEO, GEO and paid ads), Automate (AI agents, chatbots and workflows) and Scale (cloud, DevOps, data and security). Most clients start with one engine and one measurable goal, then add a second.',
  updated: { iso: '2026-11-30', label: '30 Nov 2026' },
  reviewer: 'Arjun Mehta, Co-founder',
  facts: [
    { label: 'Engines', value: '4 engines · 36 services' },
    { label: 'First result', value: 'Usually within 4–8 weeks' },
    { label: 'Work models', value: 'Fixed project · retainer · dedicated team' },
  ],
}

export type EngineSection = {
  title: string
  intro: string
  proof: {
    meta: string
    client: string
    metric: string
    metricLabel: string
    href: string
    image: { src: string; alt: string; width: number; height: number }
  }
}

/** Photos: image library v2 (Pexels licence) — see assets/IMAGE-SOURCES.md. */
export const engineSections: Record<EngineKey, EngineSection> = {
  build: {
    title: 'Software your customers actually use.',
    intro: 'From a fast website to a full SaaS product — designed, built, tested and handed over with the code.',
    proof: {
      meta: 'Finance · UK',
      client: 'Meridian Capital',
      metric: '9 → 2 days',
      metricLabel: 'to onboard a client',
      href: '/work/meridian-capital',
      image: {
        src: '/images/cases/meridian-capital.jpg',
        alt: 'Financial reports, a phone and glasses on a white desk',
        width: 1800,
        height: 1202,
      },
    },
  },
  grow: {
    title: 'Qualified buyers, not just traffic.',
    intro: 'Paid, organic and AI search working as one plan — measured against pipeline, not impressions.',
    proof: {
      meta: 'Retail & D2C · UAE',
      client: 'Lumora Skincare',
      metric: '3.2×',
      metricLabel: 'return on ad spend',
      href: '/work/lumora-skincare',
      image: {
        src: '/images/cases/lumora-skincare.jpg',
        alt: 'Skincare bottles and a jade roller on dark fabric',
        width: 1800,
        height: 1352,
      },
    },
  },
  automate: {
    title: 'AI that does the repetitive work.',
    intro:
      'Agents and workflows that answer, qualify, book and update your systems — with a human in the loop where it matters.',
    proof: {
      meta: 'Logistics · UK',
      client: 'Kestrel Logistics',
      metric: '68%',
      metricLabel: 'dispatch tickets resolved by the agent',
      href: '/work/kestrel-logistics',
      image: {
        src: '/images/cases/kestrel-logistics.jpg',
        alt: 'Aerial view of a container port with cranes',
        width: 1800,
        height: 1200,
      },
    },
  },
  scale: {
    title: 'Systems that hold up on your busiest day.',
    intro: 'Cloud, data and security engineered for uptime, cost control and audits you can pass.',
    proof: {
      meta: 'Education · India',
      client: 'Brightside Academy',
      metric: '99.98%',
      metricLabel: 'uptime in exam week',
      href: '/work/brightside-academy',
      image: {
        src: '/images/cases/brightside-academy.jpg',
        alt: 'Server racks with green status lights in a data centre',
        width: 1800,
        height: 1198,
      },
    },
  },
}

export const mapper = {
  eyebrow: 'Not sure where to start?',
  title: 'Start from the problem, not the service.',
  intro: 'Most clients start with one engine and add a second within a year. Here is where people usually begin.',
  columns: ['If your problem is…', 'Start with', 'Typical first project'],
  rows: [
    {
      problem: 'Leads come in, but nobody answers fast enough',
      engine: 'automate',
      project: 'WhatsApp or voice agent that replies and books — 4 to 6 weeks',
    },
    {
      problem: 'Not enough qualified buyers find us',
      engine: 'grow',
      project: 'Search + ads plan tied to pipeline — first results in 60–90 days',
    },
    {
      problem: 'Our website or app is slow, old or hard to change',
      engine: 'build',
      project: 'Rebuild on a modern stack with a CMS your team can use',
    },
    {
      problem: 'The team re-types data between five tools',
      engine: 'automate',
      project: 'Workflow automation across CRM, sheets and email',
    },
    { problem: 'Systems go down when traffic spikes', engine: 'scale', project: 'Cloud move with monitoring and a cost plan' },
    {
      problem: 'We have the idea, not the team',
      engine: 'build',
      project: 'Dedicated team: engineers who work only on your product',
    },
  ] as { problem: string; engine: EngineKey; project: string }[],
}

export const models = {
  eyebrow: 'How we work together',
  title: 'Three ways to work with us. No public price list.',
  intro: 'Every engagement starts with a 15-minute call and a written scope. You choose the shape.',
  items: [
    {
      name: 'Fixed project',
      title: 'A clear outcome, a fixed scope and price.',
      bestFor: 'Best for: a new website, an app, a first AI agent.',
      points: ['Scope signed before we start', 'Weekly demo', 'Code and docs handed over'],
      footnote: 'Typical length · 4–16 weeks',
    },
    {
      name: 'Monthly retainer',
      title: 'One team improving the number every month.',
      bestFor: 'Best for: growth, automation and support after launch.',
      points: ['Monthly plan and report', 'Cancel with 30 days’ notice', 'Same people every month'],
      footnote: 'Typical length · 6+ months',
      featured: true,
    },
    {
      name: 'Dedicated team',
      title: 'Engineers who work only on your product.',
      bestFor: 'Best for: a roadmap bigger than one project.',
      points: ['Hand-picked in 1–2 weeks', 'Your tools, your rituals', 'Scale up or down monthly'],
      footnote: 'Typical team · 2–8 people',
      link: { label: 'How dedicated teams work', href: '/dedicated-teams' },
    },
  ] as {
    name: string
    title: string
    bestFor: string
    points: string[]
    footnote: string
    featured?: boolean
    link?: { label: string; href: string }
  }[],
}

export const process = {
  eyebrow: 'How every engagement runs',
  title: 'Same four steps, whichever engine.',
  image: {
    src: '/images/services/process-workshop.jpg',
    alt: 'Two people planning a project with sticky notes on a whiteboard',
    width: 1800,
    height: 1200,
  },
  steps: [
    {
      title: 'Discover',
      text: 'A 15-min call, then a short workshop. We agree the one number that matters.',
      signOff: 'the one number to move',
      when: 'Week 0–1',
    },
    {
      title: 'Scope',
      text: 'A written plan: what we build, how we measure it, what it costs.',
      signOff: 'the written scope and price',
      when: 'Week 1',
    },
    {
      title: 'Build & launch',
      text: 'Weekly demos. You see working software, not slide decks.',
      signOff: 'each weekly demo',
      when: 'Week 2–10',
    },
    {
      title: 'Measure & improve',
      text: 'We report against the number and keep improving — or hand over cleanly.',
      signOff: 'the monthly report',
      when: 'Ongoing',
    },
  ],
}

/** Answers 2–5 are not in Figma (only item 1 is). Drafted from the fact sheet and Home copy — DUMMY, need sign-off. */
export const faq = {
  eyebrow: 'Questions',
  title: 'Before you book a call.',
  items: [
    {
      q: 'Do I need all four engines?',
      a: 'No. Most clients start with one. We only suggest a second engine when the first one is working and the next bottleneck is clear.',
    },
    {
      q: 'Why no prices on the site?',
      a: 'Because the price depends on the scope, and a number without a scope is a guess. After a 15-minute call we send a written scope and a fixed price within 5 business days, before you commit to anything.',
    },
    {
      q: 'Who owns the code and the data?',
      a: 'You do. The code, IP, data and every account are in your name from day one, and we hand over the code and documentation at the end. We never use client data to train AI models.',
    },
    {
      q: 'Can you work with our in-house team?',
      a: 'Yes. We can run a project end to end, add engineers who work inside your team with your tools and rituals, or build alongside your people and hand over with docs and training.',
    },
    {
      q: 'Which markets do you work in?',
      a: 'We work with businesses in India, the UAE and the UK, with teams in matching time zones. Contracts and invoices are local — in INR, AED or GBP — and every build follows that market’s data and messaging rules.',
    },
  ],
}

export const cta = {
  title: 'Tell us the number you want to move.',
  intro: 'We will tell you which engine moves it first — and whether we are the right team.',
  primary: { label: 'Book a 15-min call', href: '/contact#book' },
  secondary: { label: 'See our work', href: '/work' },
}
