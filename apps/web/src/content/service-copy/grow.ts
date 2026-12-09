import type { ServiceCopy } from './types'

/** Grow services — see types.ts for the copy rules. */
export const growCopy: Record<string, ServiceCopy> = {
  'performance-marketing': {
    title: 'One paid plan across every channel, judged on qualified leads.',
    intro:
      'We plan and run Google, Meta and LinkedIn as one budget, tracked from first click to your CRM, so money moves to what brings buyers.',
    stats: [
      { value: '2–4 weeks', label: 'from audit to live campaigns' },
      { value: '0%', label: 'mark-up on your ad spend' },
      { value: 'Weekly', label: 'budget review and a short written update' },
    ],
    answer:
      'Performance marketing is paid advertising managed against a business result, such as qualified leads or sales, rather than clicks. One plan decides where each rupee, dirham or pound goes across search, social and other channels, and moves budget as the data comes in.',
    deliverables: {
      title: 'Everything one paid budget needs to pay its way.',
      intro: 'We plan the channels together, so they stop competing for the same buyer. You approve every campaign and every budget change.',
      items: [
        { icon: 'search', title: 'Channel and budget plan', text: 'Which channels to use, how much each one gets and the one number we judge them all on.' },
        { icon: 'chart', title: 'Tracking to the CRM', text: 'GA4, server-side conversions and offline imports, so platforms learn from real leads, not form fills.' },
        { icon: 'target', title: 'Full-funnel campaigns', text: 'Prospecting, retargeting and brand search set up as one journey, not separate silos.' },
        { icon: 'rocket', title: 'Landing pages per offer', text: 'Pages that match each ad’s promise, built and tested with our conversion team.' },
        { icon: 'shield', title: 'Spend guardrails', text: 'Daily caps, pause rules and alerts, so a bad day never turns into a bad month.' },
        { icon: 'clipboard', title: 'Weekly budget memo', text: 'What we moved, why we moved it and what we will test next, in plain English.' },
      ],
    },
    useCases: {
      title: 'Paid plans shaped by how your buyers decide.',
      intro: 'Different industries buy on different timelines. Here is where paid budget usually starts.',
      items: {
        realEstate: ['Project launch lead campaigns', 'Site-visit booking ads', 'NRI buyer campaigns by city'],
        healthcare: ['Treatment enquiry campaigns', 'Local clinic search ads', 'Retargeting for consult bookings'],
        ecommerce: ['Shopping and catalogue ads', 'Sale-season budget plans', 'Repeat buyer retargeting'],
        education: ['Admission season campaigns', 'Open day sign-up ads', 'Course enquiry retargeting'],
        manufacturing: ['LinkedIn ads to buyers by role', 'Export market search ads', 'Trade show follow-up ads'],
        professional: ['Search ads for high-intent services', 'Webinar sign-up campaigns', 'Retargeting for consultation calls'],
      },
    },
    process: {
      title: 'Live campaigns in 2–4 weeks, then weekly budget moves.',
      intro: 'We fix tracking before we spend, launch on a capped budget, then shift money to what produces qualified leads.',
      steps: [
        { when: 'Week 1', title: 'Audit', text: 'Accounts, tracking, margins and the one number', icon: 'search', signOff: 'the channel plan and first budget' },
        { when: 'Weeks 2–3', title: 'Set up', text: 'Tracking, audiences, creative and landing pages', icon: 'settings', signOff: 'each campaign before it goes live' },
        { when: 'Week 4', title: 'Launch', text: 'Campaigns live on a capped budget', icon: 'rocket', signOff: 'the spend caps and pause rules' },
        { when: 'Month 2+', title: 'Optimise', text: 'Weekly budget moves and a monthly pipeline review', icon: 'trending', signOff: 'each budget change' },
      ],
    },
    stack: [
      'Google Ads',
      'Meta Ads Manager',
      'LinkedIn Campaign Manager',
      'Microsoft Advertising',
      'GA4',
      'Google Tag Manager',
      'Looker Studio',
      'HubSpot',
      'Zoho CRM',
      'Hotjar',
    ],
    cost: {
      drivers: [
        { title: 'Channels', text: 'How many platforms run at once' },
        { title: 'Markets', text: 'Countries, cities and languages' },
        { title: 'Creative volume', text: 'New ads and pages each month' },
        { title: 'Tracking', text: 'CRM and offline conversion set-up' },
        { title: 'Reporting', text: 'Dashboard depth and review rhythm' },
      ],
      note: 'Our fee covers planning, set-up and management. Ad spend is paid directly to Google, Meta or LinkedIn from your own accounts, with no mark-up.',
    },
    fit: {
      good: [
        'You run ads on two or more channels and can’t tell which pays',
        'Sales can follow up new leads within a day',
        'You know roughly what a new customer is worth to you',
      ],
      notFit: [
        'Only one channel needed → Google & Meta ads is simpler',
        'No tracking or CRM yet → set those up before spending',
        'You want leads this week → paid campaigns need time to learn',
      ],
    },
    faq: [
      {
        q: 'How much should we spend on ads?',
        a: 'There is no fixed minimum. We size the budget to your margins and what a customer is worth, start with a cap, and only raise it when the numbers support it. You approve every change.',
      },
      {
        q: 'Who owns the ad accounts?',
        a: 'You do. Accounts are created or kept in your name, we work through access you grant, and you keep everything if we stop working together.',
      },
      {
        q: 'Do you mark up our ad spend?',
        a: 'No. Ad spend is paid directly to the platforms from your own accounts. Our fee is separate and listed line by line on the quote.',
      },
      {
        q: 'How soon will we see leads?',
        a: 'Campaigns usually go live in 2–4 weeks. The first weeks are a learning period, so we judge results on the trend over a month, not on single days.',
      },
      {
        q: 'Can you guarantee a cost per lead?',
        a: 'No honest agency can. We agree a target with you, report against it every week and tell you plainly when a channel is not working.',
      },
    ],
    combo: {
      title: 'Performance marketing + Conversion optimisation + Email & WhatsApp marketing',
      text: 'Paid brings the visit, better pages turn it into an enquiry, and follow-ups bring the buyer back, all planned by one team.',
    },
    related: [
      { engine: 'grow', slug: 'conversion-optimisation', text: 'More enquiries from the same ad budget.' },
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Every paid lead gets a reply in seconds, day or night.' },
      { engine: 'automate', slug: 'crm-automation', text: 'Leads land in your CRM with their source, ready for sales.' },
      { engine: 'build', slug: 'website-development', text: 'A fast site that turns paid visits into enquiries.' },
    ],
  },

  'google-meta-ads': {
    title: 'Google and Meta ads set up properly, then managed every week.',
    intro:
      'Search, Shopping, Performance Max, Facebook and Instagram campaigns built on clean tracking, with creative refreshed before it tires and spend you control.',
    stats: [
      { value: '2–3 weeks', label: 'to campaigns and tracking live' },
      { value: 'Your name', label: 'on every ad account and pixel' },
      { value: '0%', label: 'mark-up on what you pay Google and Meta' },
    ],
    answer:
      'Google and Meta ads management is setting up and running paid campaigns on Google Search, Shopping and YouTube, and on Facebook and Instagram. It covers tracking, audiences, creative, bids and budgets, checked every week against the leads or sales they bring.',
    deliverables: {
      title: 'Two platforms, run with the same care.',
      intro: 'Google catches people already searching. Meta reaches people before they search. We set up both so each does its own job.',
      items: [
        { icon: 'search', title: 'Search & Shopping campaigns', text: 'Keyword research, negative lists and product feeds, so you pay for buyers, not browsers.' },
        { icon: 'target', title: 'Facebook & Instagram campaigns', text: 'Ads with audiences built from your customers, site visitors and people like them.' },
        { icon: 'code', title: 'Pixel, CAPI & tag set-up', text: 'Google Tag Manager, Meta Conversions API and enhanced conversions, tested before launch.' },
        { icon: 'support', title: 'Ad creative & copy', text: 'Static, carousel and short video ads in your brand, with fresh variants every month.' },
        { icon: 'shield', title: 'Policy & placement checks', text: 'Ads checked against platform rules, with placements and exclusions that keep your brand safe.' },
        { icon: 'chart', title: 'Search terms review', text: 'Every week we read what people actually typed and cut the spend that doesn’t match.' },
      ],
    },
    useCases: {
      title: 'Ads that match how your buyers search and scroll.',
      intro: 'Search for intent, social for reach. A few places we usually start.',
      items: {
        realEstate: ['Search ads for homes by locality', 'Instagram reels for new launches', 'Lead form ads for site visits'],
        healthcare: ['“Dentist near me” search ads', 'Meta ads for health check-ups', 'Call ads for clinic bookings'],
        ecommerce: ['Shopping and Performance Max', 'Catalogue ads on Instagram', 'Cart retargeting on Meta'],
        education: ['Course search ads by city', 'Lead form ads for admissions', 'YouTube ads for open days'],
        manufacturing: ['Search ads for product specs', 'Distributor recruitment ads', 'YouTube demos for buyers'],
        professional: ['Search ads for urgent needs', 'Meta lead ads for consultations', 'Brand search protection'],
      },
    },
    process: {
      title: 'Campaigns and tracking live in 2–3 weeks.',
      intro: 'Tracking is tested before any money is spent. After launch we tune bids, audiences and creative every week.',
      steps: [
        { when: 'Week 1', title: 'Review', text: 'Account audit, search terms and pixel check', icon: 'search', signOff: 'the campaign structure and budget split' },
        { when: 'Week 2', title: 'Build', text: 'Tags, audiences, keywords and first creative', icon: 'settings', signOff: 'the ad copy and creative' },
        { when: 'Week 3', title: 'Launch', text: 'Campaigns live with daily caps', icon: 'rocket', signOff: 'the go-live budget' },
        { when: 'Month 2+', title: 'Tune', text: 'Weekly bids and negatives, monthly creative refresh', icon: 'trending', signOff: 'each month’s creative and budget plan' },
      ],
    },
    stack: [
      'Google Ads',
      'Google Merchant Center',
      'Performance Max',
      'YouTube Ads',
      'Meta Ads Manager',
      'Meta Conversions API',
      'Google Tag Manager',
      'GA4',
      'Canva',
      'Figma',
    ],
    cost: {
      drivers: [
        { title: 'Platforms', text: 'Google, Meta or both' },
        { title: 'Campaign types', text: 'Search, Shopping, video, lead forms' },
        { title: 'Catalogue size', text: 'Products in your feed' },
        { title: 'Creative', text: 'Ads designed each month' },
        { title: 'Locations', text: 'Cities and countries targeted' },
      ],
      note: 'You pay Google and Meta directly from your own accounts, at no mark-up. Our monthly fee covers set-up, management and creative, and is listed separately.',
    },
    fit: {
      good: [
        'People already search for what you sell',
        'Your offer sells without a long explanation',
        'You can share real sales or lead outcomes with us each month',
      ],
      notFit: [
        'Long B2B sale across many channels → performance marketing',
        'Claims you can’t make in ads → SEO and content first',
        'No budget to test for a month → wait until there is one',
      ],
    },
    faq: [
      {
        q: 'Do you need access to our ad accounts?',
        a: 'Yes, access to your Google Ads and Meta Business accounts. If you don’t have them yet, we create them in your name, never ours.',
      },
      {
        q: 'Google or Meta: which should we start with?',
        a: 'If people already search for what you sell, start with Google. If they need to see it first, start with Meta. Many businesses run both, with a different job for each.',
      },
      {
        q: 'Why did our previous ads not work?',
        a: 'Usually broken tracking, keywords that were too broad or creative that had gone stale. Our first-week audit shows which, before we change anything.',
      },
      {
        q: 'Can you run ads for healthcare, finance or property?',
        a: 'Yes, within Google and Meta policies, which limit some claims and targeting in those sectors. We check every ad against them before it goes live.',
      },
      {
        q: 'How often do you change the ads?',
        a: 'Bids and negative keywords are reviewed weekly. New creative goes in monthly, or sooner if results drop.',
      },
    ],
    combo: {
      title: 'Google & Meta ads + Social media marketing + Conversion optimisation',
      text: 'Organic posts warm the audience, ads reach more of it, and tested pages turn clicks into enquiries.',
    },
    related: [
      { engine: 'grow', slug: 'social-media-marketing', text: 'Organic posts give your ads proof and a warmer audience.' },
      { engine: 'grow', slug: 'conversion-optimisation', text: 'Better landing pages make every click work harder.' },
      { engine: 'build', slug: 'ecommerce-development', text: 'A store with clean product feeds for Shopping ads.' },
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Click-to-WhatsApp ads answered in seconds.' },
    ],
  },

  seo: {
    title: 'SEO that fixes your site first, then earns the rankings.',
    intro:
      'We fix what stops Google reading your site, write pages for what buyers search, and build links the honest way. Clear movement usually takes a few months.',
    stats: [
      { value: '4–6 weeks', label: 'to a full audit and 90-day plan' },
      { value: 'Monthly', label: 'rankings and search traffic report' },
      { value: '0', label: 'bought links or link schemes' },
    ],
    answer:
      'Search engine optimisation is the work that helps your pages appear when people search Google for what you sell. It covers technical fixes, pages that answer real searches, and links from trusted sites. Results build over months, not days.',
    deliverables: {
      title: 'The three parts of SEO, done in the right order.',
      intro: 'Technical fixes come first, because good content can’t rank on a site Google struggles to read. Then pages, then authority.',
      items: [
        { icon: 'search', title: 'Technical audit', text: 'Crawl errors, speed, indexing, schema and site structure, listed by impact and effort.' },
        { icon: 'code', title: 'Technical fixes', text: 'We make the fixes ourselves or brief your developer, then check each one in Search Console.' },
        { icon: 'target', title: 'Keyword & page map', text: 'Which page targets which search, so your own pages stop competing with each other.' },
        { icon: 'clipboard', title: 'Page writing & updates', text: 'New service, location and category pages, plus rewrites of pages that almost rank.' },
        { icon: 'blocks', title: 'Local SEO', text: 'Google Business Profile, local listings and location pages for each city you serve.' },
        { icon: 'shield', title: 'Link building', text: 'Outreach to real industry sites, partners and directories. No paid link networks.' },
      ],
    },
    useCases: {
      title: 'Pages that rank for the searches your buyers make.',
      intro: 'Every industry searches differently. Here is where SEO usually pays back first.',
      items: {
        realEstate: ['Area and project pages that rank', 'Google Business Profile per office', 'Buyer guides by locality'],
        healthcare: ['Treatment pages that rank locally', 'Doctor profile pages', 'Clinic listings in each city'],
        ecommerce: ['Category pages that rank', 'Product schema and rich results', 'Fixing duplicate product URLs'],
        education: ['Course pages for each city', 'Admission and fee guides', 'Campus local listings'],
        manufacturing: ['Product spec pages for buyers', 'Export market pages by country', 'Technical datasheets indexed'],
        professional: ['Service pages by city', 'Partner and team pages', 'Answer pages for common questions'],
      },
    },
    process: {
      title: 'An audit and 90-day plan in 4–6 weeks.',
      intro: 'We start with what is broken, agree priorities with you, then work through them month by month.',
      steps: [
        { when: 'Weeks 1–2', title: 'Audit', text: 'Crawl, Search Console, competitors and keywords', icon: 'search', signOff: 'the list of priority fixes' },
        { when: 'Weeks 3–4', title: 'Plan', text: 'Page map and 90-day plan', icon: 'settings', signOff: 'the page map and 90-day plan' },
        { when: 'Weeks 5–6', title: 'Fix', text: 'First technical fixes and page updates live', icon: 'rocket', signOff: 'each page before it is published' },
        { when: 'Month 3+', title: 'Grow', text: 'New pages, links and a monthly report', icon: 'trending', signOff: 'the monthly priorities' },
      ],
    },
    stack: [
      'Google Search Console',
      'GA4',
      'Semrush',
      'Ahrefs',
      'Screaming Frog',
      'PageSpeed Insights',
      'Google Business Profile',
      'Bing Webmaster Tools',
      'Schema.org',
      'Looker Studio',
    ],
    cost: {
      drivers: [
        { title: 'Site size', text: 'Pages and templates to fix' },
        { title: 'Locations', text: 'Cities, countries and languages' },
        { title: 'New pages', text: 'Pages written each month' },
        { title: 'Links', text: 'Outreach effort in your industry' },
        { title: 'Developer time', text: 'Whether we or your team make fixes' },
      ],
      note: 'SEO is a monthly fee after the audit. There is no media spend, but some fixes may need your developer’s time if we don’t manage the site.',
    },
    fit: {
      good: [
        'People search Google for what you sell',
        'You can wait a few months for clear movement',
        'Someone can review new pages within a week',
      ],
      notFit: [
        'You need leads this month → Google & Meta ads first',
        'Nobody searches for your product yet → build demand with content',
        'Site about to be rebuilt → plan SEO into the rebuild',
      ],
    },
    faq: [
      {
        q: 'How long until SEO shows results?',
        a: 'Technical fixes can show within weeks. Clear movement usually takes 60–90 days, and good SEO keeps building for months after that.',
      },
      {
        q: 'Can you guarantee first place on Google?',
        a: 'No. Nobody controls Google’s rankings, and anyone who promises a position is guessing. We promise the work, a clear plan and honest monthly reporting.',
      },
      {
        q: 'Do you need access to our website?',
        a: 'Read access to Search Console and GA4 is enough to start. To make fixes we need CMS access, or we brief your developer.',
      },
      {
        q: 'Do you use AI to write the pages?',
        a: 'We may use AI for research and first drafts, but every page is written or edited by a person and checked for accuracy before it goes live.',
      },
      {
        q: 'Does SEO still matter now that people use AI search?',
        a: 'Yes. AI answers draw heavily on pages that already rank and are well structured. Good SEO is the base that GEO / AI search builds on.',
      },
    ],
    combo: {
      title: 'SEO + GEO / AI search + Content marketing',
      text: 'One plan that gets you found in Google and named in AI answers, fed by content buyers actually read.',
    },
    related: [
      { engine: 'grow', slug: 'geo-ai-search', text: 'Turn pages that rank into pages AI answers quote.' },
      { engine: 'grow', slug: 'content-marketing', text: 'Guides and case studies that give SEO something to rank.' },
      { engine: 'build', slug: 'website-development', text: 'A fast, well-built site search engines read easily.' },
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Search traffic next to leads and revenue in one place.' },
    ],
  },

  'geo-ai-search': {
    title: 'Get named when buyers ask ChatGPT, Gemini or Perplexity.',
    intro:
      'We check what AI assistants say about you today, fix the gaps on your site and across the web, and track how often you’re cited in AI answers.',
    stats: [
      { value: '6–10 weeks', label: 'to an AI visibility report and first fixes' },
      { value: '4', label: 'AI assistants tested for your brand' },
      { value: 'Monthly', label: 're-test of the same buyer questions' },
    ],
    answer:
      'GEO (generative engine optimisation) helps AI assistants such as ChatGPT, Perplexity, Gemini and Google AI Overviews mention and cite your business. It means clear, well-structured pages, consistent facts about you across the web, and sources AI tools trust.',
    deliverables: {
      title: 'What it takes to become the answer.',
      intro: 'AI tools build answers from sources they can read and trust. We make sure your business is one of them.',
      items: [
        { icon: 'search', title: 'AI visibility report', text: 'We ask AI assistants your buyers’ real questions and record who gets named and where you are missing.' },
        { icon: 'clipboard', title: 'Answer-ready pages', text: 'Direct answers, FAQs and comparison pages written so AI tools can quote them accurately.' },
        { icon: 'code', title: 'Structured data & crawl access', text: 'Schema markup, llms.txt and robots settings, so AI crawlers can read the pages you want cited.' },
        { icon: 'blocks', title: 'Consistent business facts', text: 'The same name, services and details across your site, Google Business Profile and directories.' },
        { icon: 'target', title: 'Third-party mentions', text: 'Listings, review sites and industry articles that AI tools draw on when they recommend.' },
        { icon: 'chart', title: 'Citation tracking', text: 'A fixed set of buyer questions re-tested each month, with a log of every mention and source.' },
      ],
    },
    useCases: {
      title: 'Be the name AI suggests in your industry.',
      intro: 'Buyers now ask AI for shortlists. These are the questions we usually work on first.',
      items: {
        realEstate: ['Named for “best developers in…”', 'Area guides AI tools quote', 'Accurate project facts in AI'],
        healthcare: ['Named for “best clinic near me”', 'Treatment FAQs AI can cite', 'Correct doctor and clinic facts'],
        ecommerce: ['Products in AI shopping answers', 'Comparison pages AI can quote', 'Accurate prices and policies'],
        education: ['Named in “best courses for…”', 'Fee and admission facts AI cites', 'Programme comparison pages'],
        manufacturing: ['Named in supplier shortlists', 'Spec sheets AI can read', 'Certifications shown correctly'],
        professional: ['Named as a firm to consider', 'Expert answers AI can quote', 'Consistent firm profile online'],
      },
    },
    process: {
      title: 'An AI visibility report and first fixes in 6–10 weeks.',
      intro: 'We measure before we change anything, so you can see what moved and what did not.',
      steps: [
        { when: 'Weeks 1–2', title: 'Test', text: 'Buyer questions run across AI assistants', icon: 'search', signOff: 'the list of questions we track' },
        { when: 'Weeks 3–6', title: 'Fix', text: 'Pages, schema and business facts updated', icon: 'settings', signOff: 'each page and profile change' },
        { when: 'Weeks 7–10', title: 'Report', text: 'Re-test and AI visibility report', icon: 'rocket', signOff: 'the report and next priorities' },
        { when: 'Month 3+', title: 'Extend', text: 'Monthly re-tests, new pages and mentions', icon: 'trending', signOff: 'each month’s question list and plan' },
      ],
    },
    stack: [
      'ChatGPT',
      'Perplexity',
      'Google Gemini',
      'Google AI Overviews',
      'Microsoft Copilot',
      'Google Search Console',
      'Schema.org',
      'Semrush',
      'Ahrefs',
      'Google Business Profile',
    ],
    cost: {
      drivers: [
        { title: 'Questions tracked', text: 'How many buyer questions we test' },
        { title: 'Markets', text: 'Countries and languages covered' },
        { title: 'Page work', text: 'Pages to rewrite or create' },
        { title: 'Mentions', text: 'Outreach for third-party sources' },
        { title: 'Site access', text: 'Who makes technical changes' },
      ],
      note: 'GEO starts as a fixed project, then a monthly retainer if you want to continue. There is no media spend and no platform fee to pass on.',
    },
    fit: {
      good: [
        'Your buyers research for weeks before they contact anyone',
        'You already have a website with real, useful content',
        'You want to know what AI tools say about you today',
      ],
      notFit: [
        'Site barely shows in Google → SEO first, GEO builds on it',
        'You need leads this month → paid ads work faster',
        'You want a guaranteed AI mention → nobody can promise that',
      ],
    },
    faq: [
      {
        q: 'Is GEO different from SEO?',
        a: 'They overlap. SEO helps you rank in search results. GEO helps AI assistants describe and recommend you correctly. Strong SEO is usually the base GEO builds on.',
      },
      {
        q: 'Can you guarantee ChatGPT will recommend us?',
        a: 'No. AI answers change and no one controls them. We make your business easier to find, understand and trust, and show you each month how often you are named.',
      },
      {
        q: 'How do you measure AI visibility?',
        a: 'We agree a set of real buyer questions, ask them in each AI assistant on a fixed schedule, and log whether you are named and which sources are cited.',
      },
      {
        q: 'How long before AI tools mention us?',
        a: 'Some changes show within weeks, others take months, because each AI tool refreshes its sources on its own schedule. Your first report comes within 6–10 weeks.',
      },
      {
        q: 'What if an AI tool says something wrong about us?',
        a: 'We find where the wrong fact comes from, correct it on your site and the sources it draws on, then re-test. Most errors trace back to old or inconsistent listings.',
      },
    ],
    combo: {
      title: 'GEO / AI search + SEO + Content marketing',
      text: 'Pages that rank, answers AI can quote and content worth citing, built as one plan by one team.',
    },
    related: [
      { engine: 'grow', slug: 'seo', text: 'Pages that rank in Google are the pages AI reads first.' },
      { engine: 'grow', slug: 'content-marketing', text: 'Original guides give AI tools a reason to cite you.' },
      { engine: 'build', slug: 'website-development', text: 'Clean, fast pages that AI crawlers can read.' },
      { engine: 'automate', slug: 'ai-agent-development', text: 'Once buyers find you, an agent answers them on your site.' },
    ],
  },

  'content-marketing': {
    title: 'Content that answers buyers’ questions before your sales team has to.',
    intro:
      'We plan, write and publish guides, case studies and comparison pages from your team’s know-how, then reuse each piece across search, email and social.',
    stats: [
      { value: '3–5 weeks', label: 'to a content plan and first pieces live' },
      { value: 'Monthly', label: 'publishing calendar you approve' },
      { value: '100%', label: 'of the words, images and files owned by you' },
    ],
    answer:
      'Content marketing is creating useful material, such as guides, case studies, comparison pages and videos, that helps buyers understand their problem and choose you. Done well, it supports search, sales calls and email, and keeps working long after it is published.',
    deliverables: {
      title: 'Content built from what your buyers ask.',
      intro: 'We start with the questions your sales team hears every week, not with a list of trending topics.',
      items: [
        { icon: 'search', title: 'Topic & question research', text: 'Sales calls, search data and support tickets turned into a list of topics worth writing.' },
        { icon: 'clipboard', title: 'Content plan', text: 'A calendar of pieces, each with a target reader, a search term and a clear next step.' },
        { icon: 'support', title: 'Expert interviews', text: 'Short calls with your team, so the writing carries real knowledge, not generic filler.' },
        { icon: 'target', title: 'Case studies', text: 'Problem, approach and outcome, written up with your client’s approval before publishing.' },
        { icon: 'rocket', title: 'Comparison & buying guides', text: '“X vs Y” pages, pricing explainers and checklists for buyers close to a decision.' },
        { icon: 'blocks', title: 'Repurposing', text: 'Each main piece cut into posts, emails and short video scripts.' },
      ],
    },
    useCases: {
      title: 'Content that helps buyers in your industry decide.',
      intro: 'Useful beats clever. Examples of pieces we often write first.',
      items: {
        realEstate: ['Locality guides for buyers', 'Home loan and stamp duty explainers', 'Project progress updates'],
        healthcare: ['Treatment explainers by doctors', 'What to expect before a procedure', 'Patient FAQs reviewed by clinicians'],
        ecommerce: ['Buying guides by category', 'Product comparison pages', 'Care and how-to articles'],
        education: ['Career outcome guides by course', 'Parent FAQ on fees and admissions', 'Student story write-ups'],
        manufacturing: ['Material and spec explainers', 'Application case studies', 'Buyer guides for export markets'],
        professional: ['Regulation change explainers', 'Client case studies', 'Pricing and process guides'],
      },
    },
    process: {
      title: 'A content plan and first pieces in 3–5 weeks.',
      intro: 'We learn your buyers first, agree the plan with you, and publish on a rhythm your team can review.',
      steps: [
        { when: 'Week 1', title: 'Research', text: 'Sales questions, search data and competitor content', icon: 'search', signOff: 'the topic list' },
        { when: 'Week 2', title: 'Plan', text: 'Calendar, briefs and expert interviews booked', icon: 'settings', signOff: 'the content calendar' },
        { when: 'Weeks 3–5', title: 'Publish', text: 'First pieces written, reviewed and live', icon: 'rocket', signOff: 'every piece before it is published' },
        { when: 'Month 2+', title: 'Build', text: 'Monthly pieces, updates and repurposing', icon: 'trending', signOff: 'each month’s briefs' },
      ],
    },
    stack: [
      'Google Docs',
      'Notion',
      'Semrush',
      'Ahrefs',
      'AnswerThePublic',
      'Grammarly',
      'Canva',
      'Figma',
      'WordPress',
      'Webflow',
      'Google Search Console',
      'GA4',
    ],
    cost: {
      drivers: [
        { title: 'Volume', text: 'Pieces published each month' },
        { title: 'Depth', text: 'Short articles or long guides' },
        { title: 'Expert input', text: 'Interviews and technical review' },
        { title: 'Design', text: 'Graphics, PDFs and video' },
        { title: 'Languages', text: 'English and any others you need' },
      ],
      note: 'Content is a monthly fee based on volume and depth. If you want to promote pieces with paid ads, the platforms bill you directly.',
    },
    fit: {
      good: [
        'Your sales team answers the same questions on every call',
        'Someone on your team can review drafts within a week',
        'You can share real examples of work you’ve done',
      ],
      notFit: [
        'You want volume for its own sake → fewer, better pieces',
        'No one can check technical accuracy → we need an expert on your side',
        'You need leads this month → content builds slowly',
      ],
    },
    faq: [
      {
        q: 'How many pieces should we publish a month?',
        a: 'Fewer than most people think. A few strong pieces a month usually do more than many thin ones. We size the plan to your market and your team’s review time.',
      },
      {
        q: 'Who writes the content?',
        a: 'Our writers, working from short interviews with your experts. Your team reviews every piece for accuracy before it goes live.',
      },
      {
        q: 'Do you use AI to write?',
        a: 'We use AI for research and outlines. Every piece is written and edited by a person, fact-checked, and never published without your approval.',
      },
      {
        q: 'Can we publish case studies without naming clients?',
        a: 'Yes. Many case studies work well anonymised. If a client is named, we get their written approval first.',
      },
      {
        q: 'How do we know content is working?',
        a: 'We track search visits, reading time, enquiries that touched the content and which pieces your sales team sends to buyers. You get a monthly report on each.',
      },
    ],
    combo: {
      title: 'Content marketing + SEO + Email & WhatsApp marketing',
      text: 'Each piece is planned to rank, then sent to your list, so one piece of work reaches buyers in three ways.',
    },
    related: [
      { engine: 'grow', slug: 'seo', text: 'Content planned around what buyers search for.' },
      { engine: 'grow', slug: 'geo-ai-search', text: 'Clear, original content is what AI answers quote.' },
      { engine: 'grow', slug: 'email-whatsapp-marketing', text: 'Send every new guide to the people who asked for it.' },
      { engine: 'build', slug: 'ui-ux-design', text: 'Page layouts that make long content easy to read.' },
    ],
  },

  'social-media-marketing': {
    title: 'Social media that builds trust with buyers, not just followers.',
    intro:
      'We plan, create and post on LinkedIn, Instagram and Facebook, reply to comments and messages, and track which posts lead to real conversations.',
    stats: [
      { value: '2–4 weeks', label: 'to a calendar and first month live' },
      { value: 'Monthly', label: 'calendar you approve before anything posts' },
      { value: 'Weekly', label: 'comment, message and mention review' },
    ],
    answer:
      'Social media marketing is planning, creating and publishing posts on platforms such as LinkedIn, Instagram and Facebook, and managing the conversations they start. For most businesses its job is to build trust and stay visible, so buyers remember you when they are ready.',
    deliverables: {
      title: 'Everything your social channels need each month.',
      intro: 'We pick the platforms where your buyers spend time and do fewer of them well.',
      items: [
        { icon: 'search', title: 'Channel & audience review', text: 'Where your buyers are, what competitors post and what has worked for you before.' },
        { icon: 'clipboard', title: 'Monthly content calendar', text: 'Posts, themes and dates planned a month ahead and approved by you.' },
        { icon: 'support', title: 'Posts, reels & carousels', text: 'Designed and written in your brand voice, including short video edits.' },
        { icon: 'phone', title: 'Community management', text: 'Replies to comments and messages, with sales enquiries passed straight to your team.' },
        { icon: 'target', title: 'Founder & team LinkedIn', text: 'Ghost-written posts for your leaders, in their voice and with their sign-off.' },
        { icon: 'chart', title: 'Monthly social report', text: 'Reach and engagement, plus the profile visits and enquiries that came from social.' },
      ],
    },
    useCases: {
      title: 'Social posts that suit how your industry sells.',
      intro: 'A clinic and a factory need very different feeds. Some typical starting points.',
      items: {
        realEstate: ['Project walk-through reels', 'Construction progress updates', 'Neighbourhood spotlight posts'],
        healthcare: ['Doctor explainer videos', 'Health awareness day posts', 'Clinic team introductions'],
        ecommerce: ['Product reels and try-ons', 'Customer posts, with permission', 'Launch and drop countdowns'],
        education: ['Student life reels', 'Faculty and alumni stories', 'Admission deadline reminders'],
        manufacturing: ['Factory floor and process videos', 'LinkedIn posts for buyers', 'Trade show coverage'],
        professional: ['Founder posts on LinkedIn', 'Short tips from your experts', 'Event and webinar promotion'],
      },
    },
    process: {
      title: 'A calendar and first month live in 2–4 weeks.',
      intro: 'We agree your voice and topics first, then post on a steady rhythm you approve a month at a time.',
      steps: [
        { when: 'Week 1', title: 'Review', text: 'Profiles, competitors and audience', icon: 'search', signOff: 'the platforms and posting rhythm' },
        { when: 'Week 2', title: 'Prepare', text: 'Brand voice guide and first calendar', icon: 'settings', signOff: 'the voice guide and first calendar' },
        { when: 'Weeks 3–4', title: 'Post', text: 'First month live, comments answered', icon: 'rocket', signOff: 'every post before it is scheduled' },
        { when: 'Month 2+', title: 'Refine', text: 'Monthly calendar, report and new formats', icon: 'trending', signOff: 'each month’s calendar' },
      ],
    },
    stack: [
      'LinkedIn',
      'Instagram',
      'Facebook',
      'YouTube',
      'Meta Business Suite',
      'Buffer',
      'Hootsuite',
      'Canva',
      'Figma',
      'CapCut',
      'Adobe Premiere Pro',
    ],
    cost: {
      drivers: [
        { title: 'Platforms', text: 'How many channels we run' },
        { title: 'Posting rhythm', text: 'Posts per week' },
        { title: 'Video', text: 'Reels and edited clips' },
        { title: 'Community', text: 'Comment and message volume' },
        { title: 'Shoots', text: 'On-site photo or video days' },
      ],
      note: 'Social is a monthly fee. Boosting posts or running social ads is optional and paid directly to the platforms from your own accounts.',
    },
    fit: {
      good: [
        'Buyers check your social profiles before they enquire',
        'You can share photos, people or work from inside the business',
        'Someone can approve a calendar once a month',
      ],
      notFit: [
        'You expect social alone to fill the pipeline → pair it with ads or search',
        'Nothing can be shown publicly → SEO and content suit you better',
        'You want viral reach → we aim for the right audience, not the biggest',
      ],
    },
    faq: [
      {
        q: 'Which platforms should we be on?',
        a: 'Usually two, not five. LinkedIn for B2B, Instagram and Facebook for most consumer businesses. We recommend based on where your buyers actually spend time.',
      },
      {
        q: 'Do you create the content or do we?',
        a: 'We do the planning, writing and design. We ask you for photos, short clips or time with your team, because real faces build more trust than stock images.',
      },
      {
        q: 'Who replies to comments and messages?',
        a: 'We do, within agreed hours and using an answer guide you approve. Anything about pricing, complaints or orders goes straight to your team.',
      },
      {
        q: 'Will social media bring us leads?',
        a: 'It can, but it usually supports other channels rather than replacing them. We track enquiries and profile visits from social so you can judge it honestly.',
      },
      {
        q: 'Do we keep our accounts if we stop working together?',
        a: 'Yes. Accounts stay in your name, and you keep every post, design file and the calendar history.',
      },
    ],
    combo: {
      title: 'Social media marketing + Google & Meta ads + Content marketing',
      text: 'One content plan feeds organic posts and paid ads, so your brand looks the same wherever buyers see it.',
    },
    related: [
      { engine: 'grow', slug: 'google-meta-ads', text: 'Put your best posts in front of more of the right people.' },
      { engine: 'grow', slug: 'content-marketing', text: 'Longer guides give your posts something useful to link to.' },
      { engine: 'automate', slug: 'ai-agent-development', text: 'Instagram and Facebook messages answered when your team is offline.' },
    ],
  },

  'conversion-optimisation': {
    title: 'More enquiries from the visitors you already have.',
    intro:
      'We find where visitors drop off, fix the obvious problems, then A/B test the rest, so changes to your pages rest on evidence, not opinion.',
    stats: [
      { value: '3–6 weeks', label: 'to first test results and winning pages' },
      { value: '1', label: 'agreed goal for every test' },
      { value: 'Written', label: 'hypothesis before each test starts' },
    ],
    answer:
      'Conversion optimisation (CRO) is improving your website or landing pages so more visitors take the action you want, such as booking, enquiring or buying. It combines analytics, session recordings and user feedback with A/B tests that show which change actually works.',
    deliverables: {
      title: 'From guessing to testing.',
      intro: 'Every change starts with something we saw in the data and ends with a result you can check.',
      items: [
        { icon: 'search', title: 'Funnel & analytics audit', text: 'Where visitors leave, which devices struggle and whether tracking is counting correctly.' },
        { icon: 'chart', title: 'Heatmaps & recordings', text: 'We watch real sessions to see where people hesitate, rage-click or give up.' },
        { icon: 'support', title: 'User feedback', text: 'Short on-site surveys and customer interviews about what nearly stopped them.' },
        { icon: 'clipboard', title: 'Test roadmap', text: 'Ideas ranked by likely impact and effort, each with a written hypothesis.' },
        { icon: 'code', title: 'A/B tests built & run', text: 'Variants designed, built and checked on every device before they go live.' },
        { icon: 'rocket', title: 'Winners rolled out', text: 'Changes that win are made permanent, and what we learn feeds the next test.' },
      ],
    },
    useCases: {
      title: 'Fixes that matter on your industry’s key pages.',
      intro: 'The page that matters most differs by industry. These are common places we start.',
      items: {
        realEstate: ['Shorter site-visit booking form', 'Clearer price and floor plan pages', 'Enquiry form on mobile listings'],
        healthcare: ['Simpler appointment booking flow', 'Doctor pages with clear next steps', 'Trust signals on treatment pages'],
        ecommerce: ['Checkout drop-off fixes', 'Product page layout tests', 'Shipping and returns clarity'],
        education: ['Shorter application forms', 'Course page enquiry tests', 'Fee page clarity tests'],
        manufacturing: ['Quote request form tests', 'Spec downloads that capture leads', 'Clearer contact paths for buyers'],
        professional: ['Consultation booking tests', 'Service page headline tests', 'Pricing page clarity'],
      },
    },
    process: {
      title: 'First test results and winning pages in 3–6 weeks.',
      intro: 'We fix what is clearly broken straight away, then test the changes that need proof.',
      steps: [
        { when: 'Week 1', title: 'Diagnose', text: 'Analytics, heatmaps and recordings reviewed', icon: 'search', signOff: 'the list of problems found' },
        { when: 'Week 2', title: 'Prioritise', text: 'Quick fixes made, test roadmap agreed', icon: 'settings', signOff: 'the test roadmap' },
        { when: 'Weeks 3–6', title: 'Test', text: 'First A/B tests live and read', icon: 'rocket', signOff: 'each test before it starts' },
        { when: 'Month 2+', title: 'Roll out', text: 'Winners made permanent, next tests queued', icon: 'trending', signOff: 'each change before it becomes permanent' },
      ],
    },
    stack: [
      'GA4',
      'Google Tag Manager',
      'Microsoft Clarity',
      'Hotjar',
      'VWO',
      'Optimizely',
      'Convert',
      'Figma',
      'Looker Studio',
      'Shopify',
      'Webflow',
      'WordPress',
    ],
    cost: {
      drivers: [
        { title: 'Traffic', text: 'Monthly visits to the pages we test' },
        { title: 'Funnels', text: 'How many templates and journeys' },
        { title: 'Build', text: 'Who builds variants, us or your developer' },
        { title: 'Research', text: 'Surveys and user interviews' },
        { title: 'Testing tool', text: 'Licence costs, if any' },
      ],
      note: 'CRO is a monthly fee. Testing tool licences, if needed, are billed by the vendor directly to you. Low-traffic sites get research-led fixes instead of A/B tests.',
    },
    fit: {
      good: [
        'Your site already gets steady traffic',
        'You can make or approve page changes quickly',
        'You know which action on the site matters most',
      ],
      notFit: [
        'Very low traffic → research-led fixes, not A/B tests',
        'Site about to be rebuilt → bring CRO into the rebuild',
        'No analytics you trust → fix tracking first',
      ],
    },
    faq: [
      {
        q: 'How much traffic do we need for A/B testing?',
        a: 'Enough for a test to reach a clear answer in a few weeks. If you don’t have it, we use research and proven patterns to make fixes, and test only the biggest changes.',
      },
      {
        q: 'Will testing slow down our website?',
        a: 'It shouldn’t. We use lightweight tools, load tests carefully and check page speed before and after every test.',
      },
      {
        q: 'Who builds the changes?',
        a: 'We can design and build them, or brief your developer. Either way, you approve every variant before it goes live.',
      },
      {
        q: 'What if a test loses?',
        a: 'That is still useful. A losing test stops you making a change that would have hurt, and tells us something about your buyers.',
      },
      {
        q: 'Is CRO only for online shops?',
        a: 'No. It works for any site with a clear goal, such as booking a call, requesting a quote or applying for a course.',
      },
    ],
    combo: {
      title: 'Conversion optimisation + Performance marketing + UI/UX design',
      text: 'Paid traffic, tested pages and better design all working on the same number.',
    },
    related: [
      { engine: 'grow', slug: 'performance-marketing', text: 'Send more of the right visitors to pages that work.' },
      { engine: 'build', slug: 'ui-ux-design', text: 'Design changes based on what tests prove.' },
      { engine: 'build', slug: 'ecommerce-development', text: 'Checkout and product page fixes built into your store.' },
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Funnel numbers in one dashboard your team trusts.' },
    ],
  },

  'email-whatsapp-marketing': {
    title: 'Email and WhatsApp follow-ups that turn enquiries into repeat buyers.',
    intro:
      'We set up automated flows and regular campaigns on email and WhatsApp, built on proper consent, so leads get followed up and customers come back.',
    stats: [
      { value: '2–4 weeks', label: 'to live flows and approved templates' },
      { value: 'Opt-in only', label: 'every contact has agreed to hear from you' },
      { value: 'At cost', label: 'WhatsApp message fees, shown separately' },
    ],
    answer:
      'Email and WhatsApp marketing is sending useful messages to people who have agreed to hear from you: welcome series, follow-ups, reminders, offers and updates. Automated flows react to what each person does, while campaigns go out on a planned schedule.',
    deliverables: {
      title: 'Flows that run themselves, campaigns that go out on time.',
      intro: 'We build the automated messages first, because they work every day without anyone pressing send.',
      items: [
        { icon: 'search', title: 'List & consent audit', text: 'Where contacts came from, what they agreed to and what must be cleaned or removed.' },
        { icon: 'blocks', title: 'Automated flows', text: 'Welcome, enquiry follow-up, abandoned cart, reminder and win-back sequences.' },
        { icon: 'phone', title: 'WhatsApp Business set-up', text: 'Verified sender, approved message templates and opt-in capture on your site and forms.' },
        { icon: 'support', title: 'Campaign calendar', text: 'Planned newsletters and offers, written and designed in your brand.' },
        { icon: 'target', title: 'Segmentation', text: 'Messages split by interest, stage and behaviour, so people get what is relevant to them.' },
        { icon: 'shield', title: 'Deliverability & compliance', text: 'SPF, DKIM and DMARC set up, with unsubscribe and opt-out handling on every message.' },
      ],
    },
    useCases: {
      title: 'Follow-ups that fit how your industry sells.',
      intro: 'Timely messages people actually want. Some flows we often build first.',
      items: {
        realEstate: ['Site visit reminders on WhatsApp', 'Launch alerts to opted-in buyers', 'Payment milestone reminders'],
        healthcare: ['Appointment reminders', 'Post-visit care instructions', 'Annual check-up recalls'],
        ecommerce: ['Abandoned cart reminders', 'Order and delivery updates', 'Win-back flows for lapsed buyers'],
        education: ['Application deadline reminders', 'Open day invites and follow-ups', 'Fee due date reminders'],
        manufacturing: ['Quote follow-up sequences', 'Reorder reminders for distributors', 'Product update newsletters'],
        professional: ['Consultation follow-ups', 'Client newsletters', 'Document and deadline reminders'],
      },
    },
    process: {
      title: 'Live flows and approved templates in 2–4 weeks.',
      intro: 'Consent and deliverability come first. Then the flows that matter most, then regular campaigns.',
      steps: [
        { when: 'Week 1', title: 'Audit', text: 'Lists, consent, platforms and sender set-up', icon: 'search', signOff: 'the list clean-up and flow plan' },
        { when: 'Week 2', title: 'Build', text: 'Flows, templates and WhatsApp approval', icon: 'settings', signOff: 'every message in each flow' },
        { when: 'Weeks 3–4', title: 'Launch', text: 'Flows live, first campaign sent', icon: 'rocket', signOff: 'the first campaign before it sends' },
        { when: 'Month 2+', title: 'Improve', text: 'Campaigns, subject line tests and new flows', icon: 'trending', signOff: 'each month’s campaign plan' },
      ],
    },
    stack: [
      'Klaviyo',
      'Mailchimp',
      'Brevo',
      'HubSpot',
      'Zoho Campaigns',
      'WhatsApp Business Platform',
      'Interakt',
      'WATI',
      'Shopify',
      'Google Postmaster Tools',
    ],
    cost: {
      drivers: [
        { title: 'Contacts', text: 'List size and how fast it grows' },
        { title: 'Flows', text: 'How many automations we build' },
        { title: 'Campaigns', text: 'Sends per month' },
        { title: 'Channels', text: 'Email, WhatsApp or both' },
        { title: 'Integrations', text: 'Store, CRM or booking system' },
      ],
      note: 'Your email platform plan and WhatsApp (Meta) message fees are paid by you at cost, separate from our fee.',
    },
    fit: {
      good: [
        'You have customers or leads who agreed to hear from you',
        'Your team can handle WhatsApp replies in working hours',
        'People buy from you more than once, or think it over for weeks',
      ],
      notFit: [
        'Bought or scraped contact lists → we won’t message them',
        'You want daily blasts → fewer, wanted messages',
        'No way to capture consent yet → set up opt-in forms first',
      ],
    },
    faq: [
      {
        q: 'Can we message everyone in our contact list?',
        a: 'Only people who agreed to hear from you. WhatsApp requires opt-in before marketing messages, and laws such as the UK’s PECR and India’s DPDP Act set consent rules too. We help you check your list.',
      },
      {
        q: 'Which email platform should we use?',
        a: 'The one you have, if it does the job. If you need a new one, we usually suggest Klaviyo for online stores and HubSpot, Brevo or Zoho for service businesses.',
      },
      {
        q: 'What does WhatsApp marketing cost to send?',
        a: 'Meta charges per message, and the rate depends on the message type and the country. Those fees are paid at cost, separate from our fee.',
      },
      {
        q: 'Will our emails land in spam?',
        a: 'We set up SPF, DKIM and DMARC, warm up new senders and keep lists clean, which is what Gmail and Outlook check. No one can promise the inbox every time, but these steps matter most.',
      },
      {
        q: 'How often should we send?',
        a: 'Automated flows send when someone takes an action. For campaigns, a few a month suits most businesses. We watch replies and unsubscribes and adjust.',
      },
    ],
    combo: {
      title: 'Email & WhatsApp marketing + WhatsApp AI chatbot + CRM automation',
      text: 'Messages go out on time, replies are answered at once, and every contact’s history sits in your CRM.',
    },
    related: [
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Replies to your WhatsApp campaigns answered in seconds.' },
      { engine: 'automate', slug: 'crm-automation', text: 'Contacts, consent and stages kept in sync with your CRM.' },
      { engine: 'grow', slug: 'content-marketing', text: 'New guides give your newsletter something worth opening.' },
      { engine: 'grow', slug: 'performance-marketing', text: 'Ads grow the list, follow-ups turn it into sales.' },
    ],
  },
}
