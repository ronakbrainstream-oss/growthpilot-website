/**
 * Privacy Policy, Terms of Use and Cookie Policy (/privacy, /terms, /cookies). No Figma design.
 * DRAFT — LEGAL REVIEW REQUIRED BEFORE LAUNCH (open question 6). Written for the three markets on the site:
 * India (DPDP Act 2023), the UAE (PDPL, Federal Decree-Law 45/2021) and the UK (UK GDPR, Data Protection Act 2018, PECR).
 * Entity names, addresses and the grievance officer are DUMMY until the company confirms them.
 */

export type LegalBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } }
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] }
export type LegalDoc = {
  eyebrow: string
  title: string
  intro: string
  /** ISO date of the last change — shown on the page and used as dateModified. */
  updated: string
  sections: LegalSection[]
}

const UPDATED = '2026-12-08'
const PRIVACY_EMAIL = 'privacy@growthpilot.ai'
const LEGAL_EMAIL = 'legal@growthpilot.ai'

// DUMMY — same entities as the About page; addresses and company numbers to confirm.
const entities = [
  ['GrowthPilot Technologies Pvt. Ltd.', 'India', 'Address to confirm (DUMMY)'],
  ['GrowthPilot FZ-LLC', 'UAE', 'Address to confirm (DUMMY)'],
  ['GrowthPilot Ltd', 'United Kingdom', 'Address to confirm (DUMMY)'],
]

/** Categories in the cookie settings popup. `necessary` cannot be switched off. */
export const cookieCategories = [
  {
    key: 'necessary',
    name: 'Strictly necessary',
    description: 'Keep the site secure and working, and remember your cookie choice. These can’t be switched off.',
  },
  {
    key: 'analytics',
    name: 'Analytics',
    description: 'Count visits and see which pages help, so we can improve the site. No data is sold or used for ads.',
  },
  {
    key: 'marketing',
    name: 'Marketing',
    description: 'Measure our ads on Google, LinkedIn and Meta and show you relevant ads on other sites.',
  },
] as const

/** Every cookie and browser-storage item the site uses. Add a row before adding any new tag. */
export const cookieTable = {
  head: ['Name', 'Category', 'Set by', 'Purpose', 'Expires'],
  rows: [
    ['gp-consent', 'Strictly necessary', 'growthpilot.ai', 'Remembers your cookie choice', '6 months'],
    ['payload-token', 'Strictly necessary', 'growthpilot.ai', 'Keeps staff signed in to the admin area (staff only)', 'Session / 2 hours'],
    ['gp-contact-draft, gp-enquiry', 'Strictly necessary', 'growthpilot.ai (session storage)', 'Keeps what you typed in the contact form if you leave the page, and greets you by name on the thank-you page', 'When you close the tab'],
    ['gp-enquiry-popup-seen, gp-enquiry-popup-closed', 'Strictly necessary', 'growthpilot.ai (session / local storage)', 'Stops the enquiry popup opening again this visit, or for 7 days after you close it', 'Visit / 7 days'],
    ['_ga, _ga_*', 'Analytics', 'Google Analytics', 'Not in use yet — only after you opt in', '13 months'],
    ['_gcl_au, li_fat_id, _fbp', 'Marketing', 'Google Ads, LinkedIn, Meta', 'Not in use yet — only after you opt in', '3 months'],
  ],
}

export const privacy: LegalDoc = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  intro:
    'What we collect when you use this site or talk to us, why, how long we keep it, and the rights you have over it. Plain words first; the detail follows.',
  updated: UPDATED,
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      blocks: [
        'growthpilot.ai is run by the companies below. The company you deal with is the controller (in India, the data fiduciary) of your personal data.',
        { table: { head: ['Company', 'Country', 'Registered address'], rows: entities } },
        `Questions about privacy go to ${PRIVACY_EMAIL}. We reply within 30 days, usually much sooner.`,
      ],
    },
    {
      id: 'what-we-collect',
      title: 'What we collect',
      blocks: [
        { list: [
          'Enquiries: your name, work email, company, the service you need, budget band, your message and whether you asked for an NDA.',
          'Job applications: your name, email, the role, your location, a LinkedIn or portfolio link and what you tell us about your work.',
          'Calls you book: the time, your name and email, and anything you add to the booking.',
          'Technical data: the page you sent a form from and your IP address (kept briefly to stop spam).',
          'With your consent only: analytics and marketing cookies (see the Cookie Policy).',
        ] },
        'We don’t ask for sensitive data (health, religion, financial account details). Please don’t send it in a form.',
      ],
    },
    {
      id: 'why',
      title: 'Why we use it',
      blocks: [
        { table: {
          head: ['Purpose', 'Legal basis (UK GDPR)'],
          rows: [
            ['Replying to your enquiry and preparing a proposal', 'Steps before a contract, at your request'],
            ['Running a project you sign with us', 'Contract'],
            ['Reviewing your job application', 'Steps before a contract; legitimate interests'],
            ['Stopping spam and keeping the site secure', 'Legitimate interests'],
            ['Analytics and marketing cookies', 'Consent — you can withdraw it at any time'],
            ['Keeping invoices and tax records', 'Legal obligation'],
          ],
        } },
        'In India and the UAE we rely on your consent, given when you send a form, and on the legitimate uses the law allows. You can withdraw consent at any time; it does not affect what we did before.',
        'We never sell your data and never use it to train AI models.',
      ],
    },
    {
      id: 'sharing',
      title: 'Who we share it with',
      blocks: [
        'Only with service providers who process data for us under a written contract, and only what they need:',
        { list: [
          'Hosting and database: Vercel and Neon (servers in the EU / India — region to confirm).',
          'Email delivery for form alerts (provider to confirm).',
          'CRM and booking tools, once chosen (HubSpot or Zoho; Cal.com or HubSpot Meetings).',
          'Our own companies in India, the UAE and the UK, so the right team can answer you.',
        ] },
        'We may also share data when the law requires it, for example with a regulator or a court.',
      ],
    },
    {
      id: 'transfers',
      title: 'International transfers',
      blocks: [
        'Our team works across India, the UAE and the UK, so your data may move between these countries. Where UK or EU data leaves those regions we use the UK International Data Transfer Agreement or the EU Standard Contractual Clauses, plus access controls and encryption.',
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      blocks: [
        { list: [
          'Enquiries that don’t become a project: 24 months from our last contact.',
          'Client project and billing records: as long as the contract runs, then 8 years for tax and legal claims.',
          'Job applications: 12 months after the hiring process ends, unless you ask us to keep them longer.',
          'Spam-protection logs: up to 30 days.',
        ] },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      blocks: [
        'Depending on where you live, you can ask us to:',
        { list: [
          'show you the data we hold about you and give you a copy;',
          'correct it or complete it;',
          'delete it;',
          'stop or limit using it, or object to how we use it;',
          'move it to another provider (portability);',
          'withdraw consent at any time;',
          'in India, name someone to act for you (nomination) and use our grievance process.',
        ] },
        `Email ${PRIVACY_EMAIL} to use any of these. If you are unhappy with our answer you can complain to the UK Information Commissioner’s Office (ico.org.uk), the UAE Data Office, or the Data Protection Board of India.`,
      ],
    },
    {
      id: 'security',
      title: 'How we protect it',
      blocks: [
        'Encryption in transit (HTTPS) and at rest, staff access only on a need-to-know basis with two-factor sign-in, and logged access to client data. No system is perfectly secure; if a breach affects you, we tell you and the regulator as the law requires.',
      ],
    },
    {
      id: 'children',
      title: 'Children',
      blocks: ['This site is for businesses and job seekers aged 18 or over. We don’t knowingly collect data from children.'],
    },
    {
      id: 'grievance',
      title: 'Grievance officer (India)',
      blocks: [
        `Name to confirm (DUMMY), GrowthPilot Technologies Pvt. Ltd. — ${PRIVACY_EMAIL}. We acknowledge a grievance within 48 hours and resolve it within 30 days.`,
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: ['When we change this policy we update the date at the top. If a change matters to how we use your data, we tell you before it applies.'],
    },
  ],
}

export const terms: LegalDoc = {
  eyebrow: 'Legal',
  title: 'Terms of Use',
  intro:
    'The rules for using this website. Work we do for clients is covered by a separate signed agreement, not by these terms.',
  updated: UPDATED,
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      blocks: [
        'By using growthpilot.ai you agree to these terms. If you don’t agree, please don’t use the site. “We” means the GrowthPilot company that serves your country (listed in the Privacy Policy).',
      ],
    },
    {
      id: 'use',
      title: 'Using the site',
      blocks: [
        'You may browse, share links and download our free resources for your own business use. You must not:',
        { list: [
          'copy, resell or republish large parts of the site or our playbooks without written permission;',
          'try to break, overload or get around the site’s security, or scrape it at a rate that affects other visitors;',
          'send forms with false details, someone else’s data, spam or malicious files;',
          'use the site in a way that breaks the law.',
        ] },
      ],
    },
    {
      id: 'content',
      title: 'Information on the site',
      blocks: [
        'Articles, guides, cost ranges and examples are general information, not professional advice for your situation. Prices and timelines on the site are estimates; the price we agree in a signed proposal is the one that counts.',
        'Results in case studies are real results for those clients. Your results will depend on your market, data and team.',
      ],
    },
    {
      id: 'ip',
      title: 'Intellectual property',
      blocks: [
        'The site’s text, design, logos, code and resources belong to us or our licensors. Client names and logos belong to their owners and are shown with permission. Ownership of work we make for clients is set out in each client agreement — by default the client owns it on payment.',
      ],
    },
    {
      id: 'enquiries',
      title: 'Enquiries, proposals and NDAs',
      blocks: [
        'Sending an enquiry or booking a call doesn’t create a contract. A project starts only when both sides sign a proposal or agreement. If you ask for an NDA we send a mutual one before you share confidential details.',
      ],
    },
    {
      id: 'links',
      title: 'Links to other sites',
      blocks: ['We link to other websites for your convenience. We don’t control them and aren’t responsible for their content or privacy practices.'],
    },
    {
      id: 'liability',
      title: 'Our liability',
      blocks: [
        'We work to keep the site accurate and available but can’t promise it will always be error-free or online. To the extent the law allows, we aren’t liable for indirect loss, or for loss caused by relying on general information on the site. Nothing in these terms limits liability that the law does not allow us to limit, such as for fraud or for death or personal injury caused by negligence.',
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy and cookies',
      blocks: ['How we handle personal data is explained in our Privacy Policy, and our use of cookies in our Cookie Policy.'],
    },
    {
      id: 'law',
      title: 'Governing law',
      blocks: [
        'If you are in India, these terms are governed by Indian law and the courts of Ahmedabad have jurisdiction. If you are in the UAE, UAE federal law and the courts of Dubai apply. If you are in the UK, the law of England and Wales and its courts apply. (DUMMY — confirm with legal.)',
      ],
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      blocks: [`We may update these terms; the date at the top shows the latest version. Questions: ${LEGAL_EMAIL}.`],
    },
  ],
}

export const cookies: LegalDoc = {
  eyebrow: 'Legal',
  title: 'Cookie Policy',
  intro:
    'Which cookies this site uses, why, and how to change your choice. Optional cookies are only set after you say yes.',
  updated: UPDATED,
  sections: [
    {
      id: 'what',
      title: 'What cookies are',
      blocks: [
        'Cookies are small text files a website stores in your browser. Similar tools — like session storage — work the same way, so we treat them as cookies here too.',
      ],
    },
    {
      id: 'categories',
      title: 'The cookies we use',
      blocks: [
        { list: cookieCategories.map((c) => `${c.name}: ${c.description}`) },
        'Today the site only sets strictly necessary cookies. Analytics and marketing tools will be added later, and only run if you allow them.',
      ],
    },
    {
      id: 'list',
      title: 'Full list',
      blocks: [{ table: cookieTable }],
    },
    {
      id: 'choice',
      title: 'Changing your choice',
      blocks: [
        'Use the “Cookie settings” button on this page or in the footer to change your choice at any time. We ask again every six months.',
        'You can also block or delete cookies in your browser settings. Blocking strictly necessary cookies may stop parts of the site, like the forms, from working.',
      ],
    },
    {
      id: 'more',
      title: 'More information',
      blocks: [`How we use personal data is in our Privacy Policy. Questions: ${PRIVACY_EMAIL}.`],
    },
  ],
}
