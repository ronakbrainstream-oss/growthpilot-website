import type { ServiceCopy } from './types'

/** Build services — see types.ts for the copy rules. */
export const buildCopy: Record<string, ServiceCopy> = {
  'website-development': {
    title: 'Websites that load fast, rank well and your team can edit.',
    intro:
      'We design and build marketing websites on Next.js and a headless CMS, so pages load fast, Google can read them and your team updates content without a developer.',
    stats: [
      { value: '4–8 wks', label: 'to a first live site' },
      { value: '100%', label: 'of code, domain and CMS in your name' },
      { value: '30 days', label: 'of free fixes after launch' },
    ],
    answer:
      'Website development is planning, designing and building the site that represents your business online: pages, forms, CMS, tracking and hosting. A good one loads fast, works on every phone, meets accessibility rules and lets your team change content without a developer.',
    deliverables: {
      title: 'Everything a business website needs, built once.',
      intro: 'One team handles content structure, design, build and launch. You review a staging site every week.',
      items: [
        { icon: 'search', title: 'Sitemap & content plan', text: 'Page list, messaging for each page and a plan for old URLs, so you keep the rankings you have.' },
        { icon: 'target', title: 'Page design', text: 'Desktop and mobile designs in Figma, in your brand, approved before any code is written.' },
        { icon: 'code', title: 'Build on Next.js', text: 'Fast, secure pages with clean markup, schema and Core Web Vitals checked on every release.' },
        { icon: 'clipboard', title: 'Editable CMS', text: 'Payload or Sanity set up so your team adds pages, posts and offers without a developer.' },
        { icon: 'chart', title: 'Forms & tracking', text: 'Enquiry forms sent to your CRM or inbox, plus GA4 and Search Console set up in your accounts.' },
        { icon: 'shield', title: 'Accessibility & privacy', text: 'WCAG 2.2 AA checks, cookie consent and privacy pages set up with UK GDPR and India’s DPDP Act in mind.' },
      ],
    },
    useCases: {
      title: 'Websites we build for your industry.',
      intro: 'The same build process, shaped around how buyers in your sector search and enquire.',
      items: {
        realEstate: ['Project site with floor plans', 'Listing search with map', 'Developer brand site'],
        healthcare: ['Clinic site with online booking', 'Doctor profile pages', 'Multi-branch hospital site'],
        ecommerce: ['Brand story site beside a store', 'Product launch landing pages', 'Wholesale enquiry site'],
        education: ['School site with admissions form', 'Course pages with fee details', 'Open day sign-up pages'],
        manufacturing: ['Product catalogue with spec sheets', 'Dealer locator', 'Language sites for export markets'],
        professional: ['Firm site with team profiles', 'Pages for each practice area', 'Insights blog with gated guides'],
      },
    },
    process: {
      title: 'From brief to a live site in 4–8 weeks.',
      intro: 'You see designs in the first fortnight and a working staging site soon after. Nothing goes live until you approve it.',
      steps: [
        { when: 'Week 1', title: 'Plan', text: 'Brief, sitemap, content plan and quote', icon: 'search', signOff: 'the sitemap and fixed quote' },
        { when: 'Weeks 2–6', title: 'Design and build', text: 'Figma designs, then pages on staging', icon: 'settings', signOff: 'the designs, then each page on staging' },
        { when: 'Weeks 7–8', title: 'Launch', text: 'Content loaded, redirects, speed and SEO checks', icon: 'rocket', signOff: 'go-live on your domain' },
        { when: 'After launch', title: 'Support', text: 'Free fixes, then an optional care plan', icon: 'trending', signOff: 'the handover pack and CMS training' },
      ],
    },
    stack: ['Next.js', 'React', 'Payload CMS', 'Sanity', 'WordPress', 'Tailwind CSS', 'Figma', 'Vercel', 'Cloudflare', 'Google Analytics 4', 'Google Search Console', 'Lighthouse'],
    cost: {
      drivers: [
        { title: 'Page templates', text: 'How many unique layouts you need' },
        { title: 'Content', text: 'Who writes copy and sources photos' },
        { title: 'Languages', text: 'English, Arabic, Hindi or more' },
        { title: 'Integrations', text: 'CRM, booking, chat or maps' },
        { title: 'Migration', text: 'Old pages, posts and redirects to move' },
      ],
      note: 'Domain, hosting and paid plugin or font licences are billed at cost, in accounts you own.',
    },
    fit: {
      good: [
        'Your current site is slow, dated or hard to update',
        'You want enquiries, not just an online brochure',
        'Someone on your side can sign off copy and designs',
      ],
      notFit: [
        'You need a site this week → a good template will do',
        'You mainly sell online → see our e-commerce service',
        'No one can write or approve content → plan the copy first',
      ],
    },
    faq: [
      {
        q: 'WordPress or a headless CMS like Payload?',
        a: 'Both work. We suggest WordPress if your team already knows it and the site is simple, and a headless CMS on Next.js when speed, security and custom layouts matter more.',
      },
      {
        q: 'Will we lose our Google rankings when we switch?',
        a: 'Not if the move is planned. We map every old URL to a new one, set up redirects and watch Search Console in the weeks after launch.',
      },
      {
        q: 'Can our team edit the site without you?',
        a: 'Yes. You get a CMS your team can use, a short training session and written guides. Most changes need no developer.',
      },
      {
        q: 'Do you write the content?',
        a: 'We can. We plan the message for every page and write or edit the copy, or we work from content you supply.',
      },
      {
        q: 'Who hosts the site after launch?',
        a: 'You do, in your own accounts, usually on Vercel or your existing host. We can look after updates and backups on a care plan if you prefer.',
      },
    ],
    combo: {
      title: 'Website + SEO + WhatsApp AI chatbot',
      text: 'The site gives buyers a reason to stay, SEO brings them in and the chatbot answers them at any hour.',
    },
    related: [
      { engine: 'grow', slug: 'seo', text: 'A new site needs visitors — SEO brings buyers who are already searching.' },
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Answer site visitors on WhatsApp, even outside office hours.' },
      { engine: 'grow', slug: 'conversion-optimisation', text: 'Test headlines and forms to turn more visits into enquiries.' },
      { engine: 'scale', slug: 'hosting-maintenance', text: 'Updates, backups and uptime checks once the site is live.' },
    ],
  },

  'web-application-development': {
    title: 'Web apps, portals and dashboards built around how your team works.',
    intro:
      'We build browser-based apps — client portals, booking systems, dashboards — with proper logins, roles and an admin panel, released in small pieces you test as we go.',
    stats: [
      { value: '8–14 wks', label: 'to a first live version' },
      { value: 'Fortnightly', label: 'demos on a staging app' },
      { value: '100%', label: 'of source code in your repository' },
    ],
    answer:
      'Web application development is building software that runs in the browser and does work for users: logging in, booking, ordering, approving, reporting. Unlike a website, it stores data, has user roles and connects to your other systems.',
    deliverables: {
      title: 'What goes into a web app you can run a business on.',
      intro: 'Each piece is scoped up front, so you know what the first version includes and what comes later.',
      items: [
        { icon: 'search', title: 'User flows & scope', text: 'Who logs in, what each role can do, and a priced feature list for the first version.' },
        { icon: 'target', title: 'Clickable prototype', text: 'Key screens in Figma you can click through and test with staff or customers before the build.' },
        { icon: 'code', title: 'Front end & API', text: 'React and Next.js screens on a Node.js or Laravel API, with a PostgreSQL database.' },
        { icon: 'shield', title: 'Logins & permissions', text: 'Secure sign-in, single sign-on if you need it, and role-based access to every screen and record.' },
        { icon: 'clipboard', title: 'Admin panel', text: 'Manage users, content and settings yourself, with an audit log of who changed what.' },
        { icon: 'blocks', title: 'Integrations', text: 'Payments, CRM, accounting, email, WhatsApp and maps connected through their official APIs.' },
      ],
    },
    useCases: {
      title: 'Web apps for your industry.',
      intro: 'Most of our web apps replace a spreadsheet, an inbox or a phone line. Here is what that looks like in your sector.',
      items: {
        realEstate: ['Tenant and maintenance portal', 'Broker commission tracker', 'Site-visit booking app'],
        healthcare: ['Patient portal for reports', 'Lab sample tracking app', 'Doctor rota and leave app'],
        ecommerce: ['Wholesale ordering portal', 'Returns management app', 'Supplier onboarding portal'],
        education: ['Parent portal for fees and marks', 'Admissions tracking app', 'Exam scheduling tool'],
        manufacturing: ['Dealer ordering portal', 'Service ticket app for engineers', 'Quality inspection dashboard'],
        professional: ['Client document portal', 'Matter and time tracking app', 'Proposal approval workflow'],
      },
    },
    process: {
      title: 'A first live version in 8–14 weeks.',
      intro: 'We build in two-week sprints. You test each release on a staging app and decide what comes next.',
      steps: [
        { when: 'Weeks 1–2', title: 'Scope', text: 'User flows, prototype and priced backlog', icon: 'search', signOff: 'the prototype and first-version scope' },
        { when: 'Weeks 3–12', title: 'Build', text: 'Two-week sprints with a demo after each', icon: 'settings', signOff: 'each sprint demo' },
        { when: 'Weeks 13–14', title: 'Launch', text: 'Data loaded, users invited, staff trained', icon: 'rocket', signOff: 'go-live with real users' },
        { when: 'Month 4+', title: 'Improve', text: 'Next features, chosen from real usage', icon: 'trending', signOff: 'the next release plan' },
      ],
    },
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Laravel', 'PostgreSQL', 'Redis', 'Prisma', 'Auth.js', 'Stripe', 'Razorpay', 'AWS'],
    cost: {
      drivers: [
        { title: 'User roles', text: 'Types of user and what each can do' },
        { title: 'Screens & workflows', text: 'Forms, approvals and reports' },
        { title: 'Integrations', text: 'Payments, CRM, accounting, APIs' },
        { title: 'Data migration', text: 'Spreadsheets or old systems to import' },
        { title: 'Security needs', text: 'SSO, audit logs, data residency' },
      ],
      note: 'Hosting, email sending and third-party API fees are billed at cost, in accounts set up in your name.',
    },
    fit: {
      good: [
        'A spreadsheet or inbox is running a core process',
        'Customers or staff need their own login',
        'You can test a release every two weeks',
      ],
      notFit: [
        'An off-the-shelf SaaS already does the job → we help you set it up',
        'You only need information pages → a website is enough',
        'You want everything at once → we start with the smallest useful version',
      ],
    },
    faq: [
      {
        q: 'Web app or mobile app — which do we need?',
        a: 'Start with a web app if users are mostly at a desk or you need one version for every device. Choose a mobile app when people need the camera, location, offline use or push notifications.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. The code lives in your GitHub or GitLab account from day one, and you get full admin access to hosting and databases.',
      },
      {
        q: 'Can it work with our existing systems?',
        a: 'Usually, yes. If a system has an API we connect to it directly; if not, we use exports, a database link or a middleware tool. We confirm this during scoping.',
      },
      {
        q: 'How do you keep scope and cost under control?',
        a: 'We fix and price the scope of the first version. New ideas go on a backlog and are priced before they are built, so nothing changes without your sign-off.',
      },
      {
        q: 'What happens after launch?',
        a: 'You get 30 days of free fixes. After that you can take the code in-house or keep us on a monthly plan for support and new features.',
      },
    ],
    combo: {
      title: 'Web application + API & systems integration + Workflow automation',
      text: 'Your app shares data with the rest of your systems and repeat tasks run on their own, built by one team.',
    },
    related: [
      { engine: 'scale', slug: 'api-systems-integration', text: 'Connect the app to your ERP, CRM and partner systems.' },
      { engine: 'build', slug: 'ui-ux-design', text: 'Research and prototypes before code, so the app fits how people work.' },
      { engine: 'automate', slug: 'workflow-automation', text: 'Let the app trigger emails, tasks and updates in your other tools.' },
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Automated tests and deploys, so every release ships safely.' },
    ],
  },

  'mobile-app-development': {
    title: 'iOS and Android apps from one codebase, live in both stores.',
    intro:
      'We build mobile apps in React Native or Flutter, handle App Store and Google Play submission, and set up push notifications and analytics so you can see how the app is used.',
    stats: [
      { value: '10–16 wks', label: 'to an app in both stores' },
      { value: 'One codebase', label: 'for iPhone and Android' },
      { value: 'Both stores', label: 'submission and review handled by us' },
    ],
    answer:
      'Mobile app development is designing, building and publishing apps for iPhone and Android. We usually build cross-platform, so one codebase runs on both, and we look after store submission, push notifications, crash reporting and updates.',
    deliverables: {
      title: 'From first screen to store listing.',
      intro: 'You get a working app on your own phone early, through TestFlight and Google Play testing, long before launch.',
      items: [
        { icon: 'target', title: 'App design', text: 'Screens and flows in Figma that follow iOS and Android conventions, checked on real devices.' },
        { icon: 'phone', title: 'Cross-platform build', text: 'One React Native or Flutter codebase, with native modules where the phone needs them.' },
        { icon: 'blocks', title: 'Backend & APIs', text: 'Logins, data and an admin panel on a secure API, or connected to the systems you already run.' },
        { icon: 'support', title: 'Push & in-app messages', text: 'Notifications for bookings, orders and reminders, sent by rules or by your team.' },
        { icon: 'shield', title: 'Store submission', text: 'Listings, screenshots, privacy labels and reviewer replies for the App Store and Google Play.' },
        { icon: 'chart', title: 'Analytics & crash reports', text: 'Firebase or similar set up so you see usage, crashes and versions from launch day.' },
      ],
    },
    useCases: {
      title: 'Apps built for your industry.',
      intro: 'The apps people keep on their phone are the ones that save them a call. Some we would build in your sector:',
      items: {
        realEstate: ['Buyer app with saved searches', 'Site-visit check-in app', 'Owner app for rent and repairs'],
        healthcare: ['Patient app with booking and reports', 'Medicine reminder app', 'Home-visit app for nurses'],
        ecommerce: ['Shopping app with loyalty points', 'Delivery tracking app', 'Store staff picking app'],
        education: ['Student app with timetable and marks', 'Parent app for fees and notices', 'Attendance app for teachers'],
        manufacturing: ['Field service app for engineers', 'Dealer ordering app', 'Warehouse barcode scanning app'],
        professional: ['Client app for documents and chat', 'Expense capture app for staff', 'Event and member app'],
      },
    },
    process: {
      title: 'From idea to both app stores in 10–16 weeks.',
      intro: 'You install test builds on your own phone from the first month. We handle store review, so launch day holds no surprises.',
      steps: [
        { when: 'Weeks 1–2', title: 'Scope', text: 'Features, flows and clickable prototype', icon: 'search', signOff: 'the prototype and feature list' },
        { when: 'Weeks 3–13', title: 'Build', text: 'Test builds on your phone every sprint', icon: 'settings', signOff: 'each test build' },
        { when: 'Weeks 14–16', title: 'Release', text: 'Beta testing, store review and launch', icon: 'rocket', signOff: 'the store listings and release' },
        { when: 'Month 5+', title: 'Update', text: 'New OS versions and new features', icon: 'trending', signOff: 'the update roadmap' },
      ],
    },
    stack: ['React Native', 'Expo', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'PostgreSQL', 'TestFlight', 'Google Play Console', 'Sentry', 'OneSignal'],
    cost: {
      drivers: [
        { title: 'Platforms', text: 'iOS, Android, plus a web admin' },
        { title: 'Features', text: 'Logins, payments, maps, chat' },
        { title: 'Device features', text: 'Camera, GPS, Bluetooth, offline mode' },
        { title: 'Backend', text: 'New API or links to your systems' },
        { title: 'Updates', text: 'Releases planned for the first year' },
      ],
      note: 'Apple and Google developer fees, push and SMS costs are paid at cost, in accounts you own.',
    },
    fit: {
      good: [
        'Customers or staff use your service several times a month',
        'The app needs the camera, location or notifications',
        'You can plan for updates after launch',
      ],
      notFit: [
        'People use it once or twice a year → a mobile-friendly web app costs less',
        'You only want a brochure in the stores → the stores often reject those',
        'No budget for yearly OS updates → plan maintenance before you build',
      ],
    },
    faq: [
      {
        q: 'Native or cross-platform?',
        a: 'For most business apps we recommend cross-platform (React Native or Flutter): one codebase, lower cost, the same experience. We go native in Swift or Kotlin when the app leans heavily on device hardware or complex graphics.',
      },
      {
        q: 'Who handles App Store and Google Play review?',
        a: 'We do. We prepare listings, privacy labels and screenshots, submit the builds and answer reviewer questions. The apps are published under your own developer accounts.',
      },
      {
        q: 'Can the app work offline?',
        a: 'Yes, if you need it. We store data on the device and sync when the connection returns, which is common for field and warehouse apps.',
      },
      {
        q: 'How do updates work after launch?',
        a: 'Small fixes can often ship without a full store review; new features go through review as normal releases. Apple and Google also change their rules each year, so we plan for that.',
      },
      {
        q: 'Will we need an admin panel too?',
        a: 'Usually, yes. Most apps need a web admin panel for your team to manage users, content and orders, and we include it in the scope when it is needed.',
      },
    ],
    combo: {
      title: 'Mobile app + UI/UX design + Email & WhatsApp marketing',
      text: 'A well-designed app people install, then messages that bring them back to it.',
    },
    related: [
      { engine: 'build', slug: 'ui-ux-design', text: 'Test the app’s flows with real users before we write code.' },
      { engine: 'build', slug: 'qa-testing', text: 'Device testing and automated checks before every store release.' },
      { engine: 'grow', slug: 'email-whatsapp-marketing', text: 'Bring users back with timely messages and reminders.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Link the app to your ERP, CRM or booking system.' },
    ],
  },

  'custom-software-development': {
    title: 'Internal software that fits your process instead of bending it.',
    intro:
      'When off-the-shelf tools don’t match how you work, we build the system that does — job tracking, approvals, quoting, scheduling — and document it so your team can run it.',
    stats: [
      { value: '10–16 wks', label: 'to a working first system' },
      { value: 'Fixed', label: 'scope and price for each phase' },
      { value: 'Full', label: 'documentation and source code handed over' },
    ],
    answer:
      'Custom software development is building a system around one company’s own process, rather than adapting the business to a packaged product. It suits work that is specific to you, such as quoting, job tracking or approvals, and you own the result outright.',
    deliverables: {
      title: 'A system shaped around your operations.',
      intro: 'We start by watching how the work is done today, then replace the slow parts and keep what already works.',
      items: [
        { icon: 'search', title: 'Process mapping', text: 'We sit with the people doing the work and map each step, hand-off and spreadsheet in use today.' },
        { icon: 'clipboard', title: 'Workflow & rules', text: 'Approvals, status changes, alerts and business rules set up so the system follows your process.' },
        { icon: 'code', title: 'Core application', text: 'Web screens for each role, built on a well-known stack any good developer can pick up.' },
        { icon: 'chart', title: 'Reports & exports', text: 'The numbers managers ask for, on screen and as Excel or PDF exports.' },
        { icon: 'blocks', title: 'Links to existing tools', text: 'Accounting, ERP, email and file storage connected, so data is entered once.' },
        { icon: 'support', title: 'Documentation & training', text: 'Admin guides, user guides and a technical handbook, plus training for each team.' },
      ],
    },
    useCases: {
      title: 'Custom systems for your industry.',
      intro: 'Usually the job is replacing a tangle of spreadsheets and email threads with one system. Examples by sector:',
      items: {
        realEstate: ['Project cost and payment tracker', 'Lease and renewal manager', 'Snagging and handover tool'],
        healthcare: ['Clinic inventory system', 'Referral tracking system', 'Insurance claim tracker'],
        ecommerce: ['Purchase order and stock planner', 'Marketplace order consolidator', 'Supplier quality tracker'],
        education: ['Timetable and room planner', 'Faculty workload tracker', 'Scholarship approvals tool'],
        manufacturing: ['Job card and production tracker', 'Quote builder from bill of materials', 'Maintenance scheduling system'],
        professional: ['Engagement and billing system', 'Compliance deadline tracker', 'Resource planning tool'],
      },
    },
    process: {
      title: 'A working system in 10–16 weeks, phase by phase.',
      intro: 'We go live with the most painful part first, then add the rest in phases you approve.',
      steps: [
        { when: 'Weeks 1–2', title: 'Map', text: 'Process mapping, scope and phase plan', icon: 'search', signOff: 'the process map and phase-one price' },
        { when: 'Weeks 3–14', title: 'Build', text: 'Sprints, with demos to the people who will use it', icon: 'settings', signOff: 'each sprint demo' },
        { when: 'Weeks 15–16', title: 'Roll out', text: 'Data moved, teams trained, old sheets retired', icon: 'rocket', signOff: 'go-live for each team' },
        { when: 'Month 5+', title: 'Extend', text: 'Next phases and ongoing support', icon: 'trending', signOff: 'the scope of the next phase' },
      ],
    },
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'NestJS', '.NET', 'Laravel', 'PostgreSQL', 'SQL Server', 'Docker', 'Azure', 'GitHub Actions'],
    cost: {
      drivers: [
        { title: 'Process complexity', text: 'Steps, rules and exceptions' },
        { title: 'Users & roles', text: 'Teams, sites and permission levels' },
        { title: 'Existing data', text: 'Spreadsheets and records to migrate' },
        { title: 'Integrations', text: 'Accounting, ERP, email, files' },
        { title: 'Reporting', text: 'Dashboards and exports managers need' },
      ],
      note: 'Hosting, database and any third-party licences are billed at cost and held in your company’s accounts.',
    },
    fit: {
      good: [
        'Packaged tools force workarounds your team hates',
        'The way you work is a real edge for your business',
        'A manager can give us time to explain how work flows',
      ],
      notFit: [
        'A standard tool covers most of your needs → configure it instead',
        'The process changes every month → settle it first',
        'You need relief within weeks → a workflow automation may be enough',
      ],
    },
    faq: [
      {
        q: 'Should we build custom or buy an off-the-shelf tool?',
        a: 'Buy when a product covers most of your needs. Build when the process is specific to you, the workarounds cost real time, or licence fees grow with every user. We will tell you honestly if buying is better.',
      },
      {
        q: 'What if your team is not available later?',
        a: 'The code is in your repository, written on a common stack and documented. Any competent team can take it over, and we help with the hand-over if needed.',
      },
      {
        q: 'Can we move our spreadsheets into it?',
        a: 'Yes. We clean and import your existing data, check it with your team and keep the old files as a backup.',
      },
      {
        q: 'Can it run on our own servers?',
        a: 'Yes. We can deploy to your cloud account or to on-premise servers, depending on your IT and data rules.',
      },
      {
        q: 'How do you handle changes during the build?',
        a: 'Each phase has a fixed scope. Changes go on a list and get priced, and you decide whether they go in now or in the next phase.',
      },
    ],
    combo: {
      title: 'Custom software + Workflow automation + BI & analytics dashboards',
      text: 'One system for the work, automations around it and dashboards on top, from one team.',
    },
    related: [
      { engine: 'automate', slug: 'workflow-automation', text: 'Connect the new system to the tools it doesn’t replace.' },
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Turn the data the system collects into reports leaders use.' },
      { engine: 'build', slug: 'legacy-modernization', text: 'Already have an old system? Modernise it rather than start over.' },
      { engine: 'scale', slug: 'managed-cloud-support', text: 'Monitoring and support once the system is live.' },
    ],
  },

  'saas-product-development': {
    title: 'SaaS products taken from first version to paying customers.',
    intro:
      'For founders and companies turning know-how into a product. We build the first version with sign-up, billing and separate customer accounts, then keep shipping as users tell you what they need.',
    stats: [
      { value: '10–16 wks', label: 'to a first paid release' },
      { value: 'Billing', label: 'built in before launch, not bolted on later' },
      { value: 'Weekly', label: 'releases once you are live' },
    ],
    answer:
      'SaaS product development is building software that customers sign up for and pay for by subscription. Beyond the features, it needs sign-up, billing, separate data for each customer account, admin tools and a safe way to ship updates often.',
    deliverables: {
      title: 'The parts every SaaS product needs.',
      intro: 'Founders often focus on features. We also build the plumbing that lets you charge, support and keep customers.',
      items: [
        { icon: 'target', title: 'MVP scope', text: 'The smallest feature set a customer would pay for, agreed with you and priced up front.' },
        { icon: 'shield', title: 'Multi-tenant architecture', text: 'Each customer’s data kept separate and secure, on a design that holds up as accounts grow.' },
        { icon: 'clipboard', title: 'Sign-up & billing', text: 'Trials, plans, invoices and tax on Stripe, Paddle or Razorpay, with upgrade and cancel flows.' },
        { icon: 'code', title: 'Product build', text: 'Core features in React and Node.js, with feature flags to try ideas with some customers first.' },
        { icon: 'support', title: 'Admin & support tools', text: 'A back office to manage accounts, view the app as a user for support and see who is active.' },
        { icon: 'chart', title: 'Product analytics', text: 'Events tracked in PostHog or Mixpanel, so you see which features people use and where they stop.' },
      ],
    },
    useCases: {
      title: 'SaaS ideas we see in these industries.',
      intro: 'Many good SaaS products start as a tool one company built for itself. Typical examples:',
      items: {
        realEstate: ['Property management for landlords', 'Broker CRM for small agencies', 'Facility booking for communities'],
        healthcare: ['Clinic management software', 'Telehealth scheduling platform', 'Lab report delivery platform'],
        ecommerce: ['Inventory sync for D2C brands', 'Reviews and loyalty app', 'Returns portal for Shopify stores'],
        education: ['Tutoring centre management', 'Online test platform', 'School transport tracking'],
        manufacturing: ['Supplier portal software', 'Maintenance tracking platform', 'Quality audit app for factories'],
        professional: ['Practice management for firms', 'Client onboarding and KYC tool', 'Timesheet and billing platform'],
      },
    },
    process: {
      title: 'A first paid release in 10–16 weeks.',
      intro: 'We aim to get real customers paying early, then shape the product around what they actually use.',
      steps: [
        { when: 'Weeks 1–2', title: 'Define', text: 'MVP scope, pricing model and prototype', icon: 'search', signOff: 'the MVP scope and price' },
        { when: 'Weeks 3–13', title: 'Build', text: 'Core features, billing and admin in sprints', icon: 'settings', signOff: 'each sprint release on staging' },
        { when: 'Weeks 14–16', title: 'Launch', text: 'Private beta, fixes, then public sign-up', icon: 'rocket', signOff: 'opening sign-up to the public' },
        { when: 'Month 5+', title: 'Iterate', text: 'Roadmap from usage data and feedback', icon: 'trending', signOff: 'each monthly roadmap' },
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Stripe', 'Paddle', 'Razorpay', 'PostHog', 'Vercel', 'AWS'],
    cost: {
      drivers: [
        { title: 'MVP features', text: 'What a first customer must have' },
        { title: 'Billing model', text: 'Seats, usage, tiers or one-off' },
        { title: 'Tenancy & roles', text: 'Teams, permissions and data separation' },
        { title: 'Integrations', text: 'Tools your customers already use' },
        { title: 'Compliance', text: 'Data residency, audit logs, SSO' },
      ],
      note: 'Hosting, payment provider and analytics fees are billed at cost, in accounts owned by your company.',
    },
    fit: {
      good: [
        'You have spoken to buyers who have this problem',
        'You can commit to a product roadmap beyond launch',
        'Someone on your side owns pricing and sales',
      ],
      notFit: [
        'No one has agreed to try it yet → validate with a prototype first',
        'You want a tool for your own team only → see custom software',
        'You expect to finish and stop → SaaS needs ongoing releases',
      ],
    },
    faq: [
      {
        q: 'How small should our first version be?',
        a: 'Small enough to launch in weeks, useful enough that someone pays. We help you cut features down to that set and plan the rest as later releases.',
      },
      {
        q: 'Who owns the IP?',
        a: 'You do. All code, designs and accounts are assigned to your company, and we sign an NDA before you share the idea.',
      },
      {
        q: 'Can you help with pricing and plans?',
        a: 'We set up the plan structure, trials and billing logic. The pricing decision stays with you, but we tell you what is easy or hard to build.',
      },
      {
        q: 'How do you keep each customer’s data separate?',
        a: 'Every record is tied to an account, and access rules are checked on the server for every request. We test this specifically before launch.',
      },
      {
        q: 'Can you stay on as our product team after launch?',
        a: 'Yes. Many founders keep us on a monthly plan for releases and support until they hire their own engineers, and we help with that hand-over.',
      },
    ],
    combo: {
      title: 'SaaS product + UI/UX design + Content marketing',
      text: 'A product people understand on first use, and content that brings the right trial users to it.',
    },
    related: [
      { engine: 'build', slug: 'ui-ux-design', text: 'Prototype and test the product before you fund the full build.' },
      { engine: 'grow', slug: 'content-marketing', text: 'Guides and comparison pages that bring in trial sign-ups.' },
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Ship often without breaking things for paying customers.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Answer the security questionnaires larger customers send.' },
    ],
  },

  'ecommerce-development': {
    title: 'Shopify and WooCommerce stores built to take orders from day one.',
    intro:
      'We set up and customise stores on Shopify or WooCommerce with local payments, shipping, tax and stock, so you can sell in India, the UAE or the UK without patching tools together.',
    stats: [
      { value: '6–10 wks', label: 'to a live store taking payments' },
      { value: 'Local', label: 'payment gateways for India, the UAE and the UK' },
      { value: '100%', label: 'of store, theme and customer data in your name' },
    ],
    answer:
      'E-commerce development is building an online store that lists products, takes payment and passes orders to fulfilment. On Shopify or WooCommerce it covers the theme, apps or plugins, payments, shipping and tax rules, product data and links to stock and accounting.',
    deliverables: {
      title: 'A store that sells and ships.',
      intro: 'We set up the commercial side as carefully as the design: payments, delivery, tax and stock are all checked with test orders.',
      items: [
        { icon: 'target', title: 'Theme & product pages', text: 'A custom or adapted theme with product pages built for mobile shoppers and fast loading.' },
        { icon: 'clipboard', title: 'Catalogue & migration', text: 'Products, variants, images and customers moved from your old store or spreadsheets.' },
        { icon: 'shield', title: 'Payments & checkout', text: 'Razorpay, Stripe, PayPal, Tabby or Tamara, plus cash on delivery where you need it.' },
        { icon: 'rocket', title: 'Shipping & tax', text: 'Delivery zones, couriers such as Shiprocket or Aramex, and GST or VAT rules set up correctly.' },
        { icon: 'blocks', title: 'Stock & accounting links', text: 'Inventory, Zoho Books, Tally or Xero connected, so orders flow without retyping.' },
        { icon: 'chart', title: 'Tracking & product feeds', text: 'GA4 e-commerce events, Meta pixel and Google Merchant Center feeds ready for ads.' },
      ],
    },
    useCases: {
      title: 'Online stores for your industry.',
      intro: 'Not only retail. Many stores we set up sell to trade buyers, patients or students.',
      items: {
        realEstate: ['Furniture and fit-out packages store', 'Home services booking shop', 'Branded merchandise for developers'],
        healthcare: ['Pharmacy store with prescription upload', 'Health test packages shop', 'Medical supplies store for clinics'],
        ecommerce: ['D2C brand store on Shopify', 'Subscription and refill store', 'Multi-currency store for the GCC'],
        education: ['Course and workshop shop', 'Books and uniform store', 'Alumni merchandise store'],
        manufacturing: ['B2B store with trade prices', 'Spare parts shop by model number', 'Bulk order and quote store'],
        professional: ['Paid templates and guides shop', 'Consultation booking with payment', 'Membership and event tickets'],
      },
    },
    process: {
      title: 'From catalogue to first order in 6–10 weeks.',
      intro: 'You place real test orders on staging before launch, so payments, emails and delivery all work on day one.',
      steps: [
        { when: 'Week 1', title: 'Plan', text: 'Platform choice, catalogue and payment set-up', icon: 'search', signOff: 'the platform and store scope' },
        { when: 'Weeks 2–8', title: 'Build', text: 'Theme, products, apps and integrations', icon: 'settings', signOff: 'the staging store after test orders' },
        { when: 'Weeks 9–10', title: 'Launch', text: 'Domain switch, redirects and launch checks', icon: 'rocket', signOff: 'opening the store to customers' },
        { when: 'Month 3+', title: 'Improve', text: 'Speed, checkout and new features', icon: 'trending', signOff: 'the monthly store review' },
      ],
    },
    stack: ['Shopify', 'Shopify Plus', 'WooCommerce', 'WordPress', 'Liquid', 'Razorpay', 'Stripe', 'Tabby', 'Shiprocket', 'Klaviyo', 'Google Merchant Center', 'Zoho Inventory'],
    cost: {
      drivers: [
        { title: 'Catalogue size', text: 'Products, variants and data clean-up' },
        { title: 'Design', text: 'Adapted theme or fully custom' },
        { title: 'Payments & shipping', text: 'Gateways, couriers and countries' },
        { title: 'Integrations', text: 'ERP, accounting, stock, marketplaces' },
        { title: 'Store features', text: 'Subscriptions, B2B pricing, bundles' },
      ],
      note: 'Shopify plans, paid apps, plugin licences and payment gateway fees are paid at cost, directly from your accounts.',
    },
    fit: {
      good: [
        'You have products, prices and stock ready to sell',
        'You want to own customer data, not only sell on marketplaces',
        'You can handle packing, dispatch and returns',
      ],
      notFit: [
        'Only a handful of products → a payment link may do',
        'You only sell on Amazon or Noon → start with marketplace listings',
        'You need a marketplace with many sellers → that is a custom web app',
      ],
    },
    faq: [
      {
        q: 'Shopify or WooCommerce?',
        a: 'Shopify if you want a hosted platform with less upkeep and a large app store. WooCommerce if you already run WordPress, want full control of hosting or need unusual product rules. We compare both against your catalogue on the first call.',
      },
      {
        q: 'Which payment gateways can you set up?',
        a: 'Razorpay, Cashfree and PayU in India; Stripe, Checkout.com, Tabby and Tamara in the UAE; Stripe, PayPal and Klarna in the UK. Card data is handled by the provider, so most PCI DSS duties sit with them.',
      },
      {
        q: 'Can you move our store from another platform?',
        a: 'Yes. We migrate products, customers and order history, keep or redirect your URLs, and run test orders before switching the domain.',
      },
      {
        q: 'Can we sell in several currencies and countries?',
        a: 'Yes. We set up currencies, local prices, tax and shipping zones for each market, plus Arabic or Hindi versions if you need them.',
      },
      {
        q: 'Who updates products and prices after launch?',
        a: 'Your team, in the Shopify or WordPress admin. We train them on it and give you short written guides.',
      },
    ],
    combo: {
      title: 'E-commerce + Google & Meta ads + Email & WhatsApp marketing',
      text: 'A store that converts, ads that bring buyers to it and messages that bring them back to reorder.',
    },
    related: [
      { engine: 'grow', slug: 'google-meta-ads', text: 'Shopping and social campaigns fed by your product catalogue.' },
      { engine: 'grow', slug: 'email-whatsapp-marketing', text: 'Abandoned-cart and reorder flows on email and WhatsApp.' },
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Answer order and product questions inside WhatsApp.' },
      { engine: 'grow', slug: 'conversion-optimisation', text: 'Test product pages and checkout to reduce drop-off.' },
    ],
  },

  'erp-crm-solutions': {
    title: 'ERP and CRM set up around your sales, stock and finance.',
    intro:
      'We implement, extend and connect platforms such as Odoo, Zoho, HubSpot, Salesforce and Dynamics 365, then train your team so the system is used rather than worked around.',
    stats: [
      { value: '6–12 wks', label: 'to a configured, working system' },
      { value: 'Role-based', label: 'training for every team that uses it' },
      { value: 'No mark-up', label: 'on platform licences' },
    ],
    answer:
      'ERP and CRM solutions cover choosing, setting up and connecting the software that runs sales, customers, stock, purchasing and finance. The work is mostly configuration, data migration, workflows, integrations and training, with custom code only where the platform falls short.',
    deliverables: {
      title: 'Your ERP or CRM, set up properly.',
      intro: 'Most failed rollouts come from poor data and no training, not the software. We put real effort into both.',
      items: [
        { icon: 'search', title: 'Fit-gap review', text: 'Your processes compared with the platform, so you know what is standard, what needs set-up and what needs code.' },
        { icon: 'clipboard', title: 'Configuration', text: 'Pipelines, products, price lists, approvals, tax and user roles set up to match how you work.' },
        { icon: 'blocks', title: 'Integrations', text: 'Website forms, online store, WhatsApp, payments and accounting tools connected to the system.' },
        { icon: 'code', title: 'Custom modules', text: 'Extra fields, screens and automations built on the platform’s own framework, so upgrades stay safe.' },
        { icon: 'shield', title: 'Data migration', text: 'Customers, products, open orders and balances cleaned, imported and reconciled with your team.' },
        { icon: 'support', title: 'Training & adoption', text: 'Training for each role, short how-to guides and a usage review a month after go-live.' },
      ],
    },
    useCases: {
      title: 'ERP and CRM projects by industry.',
      intro: 'Each sector needs different fields, stages and reports. A few we set up often:',
      items: {
        realEstate: ['Lead-to-booking CRM for projects', 'Unit inventory and payment plans', 'Broker and channel partner CRM'],
        healthcare: ['Patient enquiry and follow-up CRM', 'Pharmacy stock and purchase ERP', 'Corporate health sales pipeline'],
        ecommerce: ['Order, stock and returns in one ERP', 'Customer CRM fed by Shopify', 'Multi-warehouse inventory set-up'],
        education: ['Admissions CRM with counsellor queues', 'Fee collection and accounts', 'CRM for overseas partner agents'],
        manufacturing: ['Production and BOM in Odoo', 'Dealer and distributor CRM', 'Purchase and vendor management'],
        professional: ['Client CRM with proposal tracking', 'Project billing and timesheets', 'Renewal and retainer tracking'],
      },
    },
    process: {
      title: 'A configured, working system in 6–12 weeks.',
      intro: 'We roll out in stages: core processes first, then integrations and reports, with your data checked at every step.',
      steps: [
        { when: 'Weeks 1–2', title: 'Review', text: 'Fit-gap workshops and rollout plan', icon: 'search', signOff: 'the fit-gap report and rollout plan' },
        { when: 'Weeks 3–10', title: 'Configure', text: 'Set-up, integrations and trial data loads', icon: 'settings', signOff: 'each module after user testing' },
        { when: 'Weeks 11–12', title: 'Go live', text: 'Final data load, training and cut-over', icon: 'rocket', signOff: 'the cut-over date' },
        { when: 'Month 4+', title: 'Support', text: 'Fixes, new reports and next modules', icon: 'trending', signOff: 'the post-launch review' },
      ],
    },
    stack: ['Odoo', 'Zoho CRM', 'Zoho Books', 'HubSpot', 'Salesforce', 'Microsoft Dynamics 365', 'ERPNext', 'Tally', 'Xero', 'n8n', 'Python', 'PostgreSQL'],
    cost: {
      drivers: [
        { title: 'Modules', text: 'Sales, stock, purchase, finance, HR' },
        { title: 'Users & entities', text: 'Teams, branches and companies' },
        { title: 'Data migration', text: 'Years of records and how clean they are' },
        { title: 'Integrations', text: 'Store, website, WhatsApp, banks' },
        { title: 'Customisation', text: 'Fields and screens beyond the standard' },
      ],
      note: 'Platform licences are paid directly to the vendor at their published prices; we don’t mark them up.',
    },
    fit: {
      good: [
        'Sales, stock or finance live in separate spreadsheets',
        'You have picked a platform or want help choosing one',
        'Team leads can join workshops and testing',
      ],
      notFit: [
        'A few users and simple sales → a light CRM is enough',
        'You hope the system will fix an unclear process → agree the process first',
        'You need mostly custom features → consider custom software',
      ],
    },
    faq: [
      {
        q: 'Odoo, Zoho, HubSpot or Salesforce — which should we pick?',
        a: 'It depends on your size, budget and how much you need beyond sales. We compare two or three options against your processes and give a written recommendation; we are not tied to any vendor.',
      },
      {
        q: 'We already have an ERP nobody uses. Can you fix it?',
        a: 'Often, yes. We review how it was set up, clean the data, simplify screens and retrain the team before we suggest a switch.',
      },
      {
        q: 'Can it connect to Tally or our bank?',
        a: 'Yes. We connect accounting tools such as Tally, Zoho Books and Xero, and bank feeds where the bank offers them.',
      },
      {
        q: 'Does it handle GST and UAE VAT?',
        a: 'Odoo, Zoho and Dynamics all support GST and UAE VAT. We set up the tax rules and invoice formats, and your accountant checks them before go-live.',
      },
      {
        q: 'How do we make sure the team actually uses it?',
        a: 'Training is part of the project, not an extra. We train each role on its own tasks and review usage a month after go-live.',
      },
    ],
    combo: {
      title: 'ERP & CRM + CRM automation + BI & analytics dashboards',
      text: 'A system your team uses, follow-ups that run on their own and reports leaders trust.',
    },
    related: [
      { engine: 'automate', slug: 'crm-automation', text: 'Scoring, routing and follow-ups inside the CRM we set up.' },
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Dashboards built on clean ERP and CRM data.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Link the ERP to your store, website and partners.' },
      { engine: 'build', slug: 'custom-software-development', text: 'When a process fits no platform, build that part.' },
    ],
  },

  'legacy-modernization': {
    title: 'Move old systems to a modern stack without stopping the business.',
    intro:
      'We modernise ageing software — old PHP, .NET, VB or Access systems — in stages, with old and new running side by side and a rollback plan for every switch.',
    stats: [
      { value: '8–16 wks', label: 'to the first migrated module' },
      { value: 'Rollback', label: 'plan tested for every cut-over' },
      { value: 'Side by side', label: 'old and new run together until you approve' },
    ],
    answer:
      'Legacy modernisation is moving an old system to current technology while the business keeps running. It can mean re-hosting, rewriting parts or replacing it, usually module by module, with data moved and checked and the old system kept as a fallback.',
    deliverables: {
      title: 'A safe path off old technology.',
      intro: 'We avoid risky big-bang rewrites. Each step is small enough to test and to undo.',
      items: [
        { icon: 'search', title: 'System audit', text: 'Code, data, integrations and hidden business rules documented, including the parts nobody remembers.' },
        { icon: 'target', title: 'Modernisation roadmap', text: 'Which parts to keep, re-host, rebuild or retire, in order of risk and value.' },
        { icon: 'code', title: 'Module-by-module rebuild', text: 'New modules on a modern stack, running beside the old system behind a shared interface.' },
        { icon: 'clipboard', title: 'Data migration', text: 'Scripts that move and reconcile records, rehearsed several times before the real move.' },
        { icon: 'shield', title: 'Security fixes', text: 'Unsupported frameworks, weak access controls and old servers replaced with supported versions.' },
        { icon: 'rocket', title: 'Cut-over & rollback', text: 'A tested switch-over plan with a way back for each step, timed for a quiet period in your business.' },
      ],
    },
    useCases: {
      title: 'Legacy systems we modernise.',
      intro: 'Every sector has a system too important to switch off and too old to change easily. For example:',
      items: {
        realEstate: ['Old property ERP to the cloud', 'Desktop booking system to web', 'Lead database into a CRM'],
        healthcare: ['Clinic software off old servers', 'Access records to a web app', 'Billing system rebuild'],
        ecommerce: ['Old Magento store to Shopify', 'Custom order system to modern API', 'Stock app off a desktop database'],
        education: ['Student records system to web', 'Old LMS to a supported platform', 'Fee system off spreadsheets and VB'],
        manufacturing: ['Production app rebuilt from VB', 'On-premise ERP to the cloud', 'Shop-floor terminals to tablets'],
        professional: ['Access database to web app', 'Old intranet to modern portal', 'Document system to cloud storage'],
      },
    },
    process: {
      title: 'The first module live in 8–16 weeks.',
      intro: 'We start with an audit, then move one module at a time. The business keeps running on the old system until each part is proven.',
      steps: [
        { when: 'Weeks 1–2', title: 'Audit', text: 'Code, data and dependency review, roadmap', icon: 'search', signOff: 'the audit report and roadmap' },
        { when: 'Weeks 3–14', title: 'Rebuild', text: 'First module built and run in parallel', icon: 'settings', signOff: 'the parallel-run results' },
        { when: 'Weeks 15–16', title: 'Cut over', text: 'Data move and switch-over, rollback ready', icon: 'rocket', signOff: 'the cut-over and rollback plan' },
        { when: 'Month 5+', title: 'Continue', text: 'Next modules, then the old system retired', icon: 'trending', signOff: 'each module’s switch-off' },
      ],
    },
    stack: ['.NET', 'Java Spring', 'Node.js', 'React', 'PostgreSQL', 'SQL Server', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Terraform', 'GitHub Actions'],
    cost: {
      drivers: [
        { title: 'System size', text: 'Modules, screens and code to cover' },
        { title: 'Documentation', text: 'How much is known versus discovered' },
        { title: 'Data', text: 'Volume, quality and history to keep' },
        { title: 'Dependencies', text: 'Other systems that rely on it' },
        { title: 'Downtime limits', text: 'How long, if ever, it can be off' },
      ],
      note: 'Cloud hosting and any new licences are billed at cost; old licences can often be dropped as modules are retired.',
    },
    fit: {
      good: [
        'Your system runs on unsupported software or servers',
        'Only one person really knows how it works',
        'Small changes take weeks and break other things',
      ],
      notFit: [
        'The system works and is still supported → leave it alone for now',
        'You only want new features → extend it instead',
        'A packaged product now does the job → we help you switch to it',
      ],
    },
    faq: [
      {
        q: 'Rewrite from scratch or modernise in stages?',
        a: 'In most cases, stages. A full rewrite delays any benefit for months and carries more risk, so we only suggest it when the old code cannot be safely changed at all.',
      },
      {
        q: 'Will we have downtime?',
        a: 'We plan for little or none. Old and new run side by side, and switch-overs happen at a quiet time you choose, with a tested way back.',
      },
      {
        q: 'There is no documentation. Can you still work on it?',
        a: 'Yes. Reading undocumented code and data is the first part of the audit, and you keep the documentation we produce.',
      },
      {
        q: 'Do we have to move to the cloud?',
        a: 'No. We can modernise on your own servers if your rules require it, though the cloud is often simpler to run.',
      },
      {
        q: 'What happens to our historic data?',
        a: 'We move what you need day to day and archive the rest in a readable format, so nothing is lost when the old system is switched off.',
      },
    ],
    combo: {
      title: 'Legacy modernization + Cloud engineering & migration + DevOps & CI/CD',
      text: 'New code on a modern cloud set-up with automated releases, planned and delivered as one project.',
    },
    related: [
      { engine: 'scale', slug: 'cloud-engineering-migration', text: 'Move the rebuilt system onto AWS, Azure or Google Cloud.' },
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Automated tests and deploys replace manual releases.' },
      { engine: 'build', slug: 'qa-testing', text: 'Regression tests that prove the new system matches the old one.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Close the security gaps old software leaves behind.' },
    ],
  },

  'ui-ux-design': {
    title: 'Product design tested with real users before you pay for the build.',
    intro:
      'We research how people use your product, design the flows and screens in Figma, test a clickable prototype with real users and hand developers a design system they can build from.',
    stats: [
      { value: '2–6 wks', label: 'to a tested prototype' },
      { value: 'Real users', label: 'try the prototype before any code' },
      { value: 'Figma', label: 'files and design system handed over in full' },
    ],
    answer:
      'UI/UX design is deciding how a website or app should work and look. UX covers research, user flows and structure; UI covers the screens, components and visual style. Good design is tested with real users before development, when changes cost least.',
    deliverables: {
      title: 'From research to developer-ready design.',
      intro: 'Hire us for design alone, or as the first phase of a build. Either way, the files are yours.',
      items: [
        { icon: 'search', title: 'User research', text: 'Interviews, an analytics review and a look at competitors to find where people get stuck.' },
        { icon: 'clipboard', title: 'Flows & wireframes', text: 'How each user moves through the product, mapped and sketched before any visual design.' },
        { icon: 'target', title: 'Interface design', text: 'Mobile and desktop screens in your brand, with clear hierarchy and readable type.' },
        { icon: 'phone', title: 'Clickable prototype', text: 'A Figma prototype people can tap through on their own phone, used for testing and sign-off.' },
        { icon: 'chart', title: 'Usability testing', text: 'Sessions with five to eight real users per round, and a short report of what to change.' },
        { icon: 'blocks', title: 'Design system', text: 'Colours, type, components and states documented in Figma, ready for developers.' },
      ],
    },
    useCases: {
      title: 'Design work by industry.',
      intro: 'Good design looks different for a patient, a trade buyer or a parent. Some typical briefs:',
      items: {
        realEstate: ['Property search and filter flow', 'Unit selection with floor plans', 'Agent dashboard redesign'],
        healthcare: ['Simple booking flow for patients', 'Clear lab report layout', 'Doctor app for busy shifts'],
        ecommerce: ['Checkout redesign for mobile', 'Product page and size guide', 'Account and returns flow'],
        education: ['Application form that gets finished', 'Parent app for notices and fees', 'Course discovery and comparison'],
        manufacturing: ['Quote request flow for buyers', 'Dealer portal redesign', 'Tablet screens for the shop floor'],
        professional: ['Client onboarding flow', 'Dashboard for partners', 'Service pages that explain pricing'],
      },
    },
    process: {
      title: 'A tested prototype in 2–6 weeks.',
      intro: 'Short, focused rounds. You review work twice a week and watch real users try the design before it is final.',
      steps: [
        { when: 'Week 1', title: 'Research', text: 'Interviews, analytics and problem list', icon: 'search', signOff: 'the research findings' },
        { when: 'Weeks 2–5', title: 'Design', text: 'Flows, wireframes, screens and prototype', icon: 'settings', signOff: 'the wireframes, then the final screens' },
        { when: 'Week 6', title: 'Test', text: 'User sessions, fixes and design system', icon: 'rocket', signOff: 'the tested prototype' },
        { when: 'During build', title: 'Support', text: 'Design reviews while developers build', icon: 'trending', signOff: 'each built screen against the design' },
      ],
    },
    stack: ['Figma', 'FigJam', 'Maze', 'Hotjar', 'Microsoft Clarity', 'Google Analytics 4', 'Lookback', 'Notion', 'Storybook', 'Tokens Studio'],
    cost: {
      drivers: [
        { title: 'Screens & flows', text: 'How much of the product is in scope' },
        { title: 'Research depth', text: 'Interviews and test rounds' },
        { title: 'Platforms', text: 'Web, iOS, Android or all three' },
        { title: 'Design system', text: 'Extend yours or build a new one' },
        { title: 'Accessibility', text: 'WCAG 2.2 AA review and fixes' },
      ],
      note: 'Research tool subscriptions and participant incentives, if needed, are billed at cost.',
    },
    fit: {
      good: [
        'Users drop off and you are not sure why',
        'You are about to build and want to test the idea first',
        'Your product grew feature by feature and now feels cluttered',
      ],
      notFit: [
        'You need a logo or brand identity → that is a branding brief',
        'Nobody can build the designs soon → line up the build team first',
        'You want screens with no testing → we always test with real users',
      ],
    },
    faq: [
      {
        q: 'Do we need research, or can you go straight to screens?',
        a: 'For small changes we can go straight to design. For new products or big redesigns, even a few interviews save expensive rework later.',
      },
      {
        q: 'Can you work with our in-house developers?',
        a: 'Yes. We hand over Figma files with specs and a component library, join their planning calls and review the built screens.',
      },
      {
        q: 'Who are the test users and how do you find them?',
        a: 'Ideally your real customers or staff, invited by you. If that is not possible, we recruit people who match your users through a research panel.',
      },
      {
        q: 'Will the design be accessible?',
        a: 'We design to WCAG 2.2 AA. Contrast, text size, focus states and screen-reader labels are checked as part of the work.',
      },
      {
        q: 'Do we keep the Figma files?',
        a: 'Yes. Everything is created in your Figma workspace or transferred to it, including the design system.',
      },
    ],
    combo: {
      title: 'UI/UX design + Web application development + QA & testing',
      text: 'Design that has been tested, a build that matches it and checks that keep it working, from one team.',
    },
    related: [
      { engine: 'build', slug: 'web-application-development', text: 'Turn the tested prototype into a working app.' },
      { engine: 'build', slug: 'mobile-app-development', text: 'Build the designed app for iPhone and Android.' },
      { engine: 'grow', slug: 'conversion-optimisation', text: 'Keep testing the live product to reduce drop-off.' },
    ],
  },

  'qa-testing': {
    title: 'Testing that catches bugs before your customers do.',
    intro:
      'We review your app, write manual and automated tests for the flows that matter most and run them before every release, so updates stop breaking things that used to work.',
    stats: [
      { value: '1–3 wks', label: 'to a first test suite and bug report' },
      { value: 'Every release', label: 'tested before it reaches users' },
      { value: 'Real devices', label: 'iPhone, Android and the main browsers' },
    ],
    answer:
      'QA and testing is checking that software does what it should before users see it. It combines manual testing of new features with automated tests that re-check core flows, such as sign-up, checkout or booking, on every release.',
    deliverables: {
      title: 'A test set-up your team keeps using.',
      intro: 'We test what would hurt most if it broke, then automate it so it runs without anyone having to remember.',
      items: [
        { icon: 'search', title: 'QA audit', text: 'A review of your app, release process and past bugs to find where problems usually start.' },
        { icon: 'clipboard', title: 'Test plan & cases', text: 'Written test cases for core flows, edge cases and roles, kept in a tool your team can use.' },
        { icon: 'code', title: 'Automated tests', text: 'Playwright, Cypress or Appium tests for the flows you can’t afford to break.' },
        { icon: 'phone', title: 'Device & browser testing', text: 'Checks on real iPhones, Android phones and the browsers your users actually have.' },
        { icon: 'shield', title: 'Performance & security checks', text: 'Load tests on busy pages and a scan for common security issues before release.' },
        { icon: 'rocket', title: 'CI integration', text: 'Tests run on every pull request in GitHub Actions or GitLab CI, with a clear pass or fail.' },
      ],
    },
    useCases: {
      title: 'What we test, by industry.',
      intro: 'The flows that matter differ by sector. These are the ones we usually check first:',
      items: {
        realEstate: ['Search filters and map results', 'Enquiry and viewing forms', 'Payment plan calculator'],
        healthcare: ['Appointment booking end to end', 'Report access and permissions', 'Reminder messages and timing'],
        ecommerce: ['Checkout with each payment method', 'Discount codes and stock limits', 'Order emails and refunds'],
        education: ['Application and document upload', 'Fee payment and receipts', 'Exam results by role'],
        manufacturing: ['RFQ and quote approval flow', 'Dealer pricing by account', 'Order sync with the ERP'],
        professional: ['Client portal logins and roles', 'Invoice generation and totals', 'Document upload and sharing'],
      },
    },
    process: {
      title: 'A first test suite and bug report in 1–3 weeks.',
      intro: 'We start with the flows that would cost you most if they broke, then widen cover release by release.',
      steps: [
        { when: 'Days 1–3', title: 'Review', text: 'QA audit, risks and test plan', icon: 'search', signOff: 'the test plan' },
        { when: 'Weeks 1–2', title: 'Test', text: 'Manual test round and first automated tests', icon: 'settings', signOff: 'the bug report and fix priorities' },
        { when: 'Week 3', title: 'Automate', text: 'Tests wired into your release pipeline', icon: 'rocket', signOff: 'the suite running in CI' },
        { when: 'Every release', title: 'Maintain', text: 'Tests updated as features change', icon: 'trending', signOff: 'each release report' },
      ],
    },
    stack: ['Playwright', 'Cypress', 'Selenium', 'Appium', 'Jest', 'Postman', 'k6', 'OWASP ZAP', 'BrowserStack', 'GitHub Actions', 'Jira', 'TestRail'],
    cost: {
      drivers: [
        { title: 'Coverage', text: 'Flows, roles and platforms to test' },
        { title: 'Automation level', text: 'Manual only, or automated too' },
        { title: 'Devices & browsers', text: 'Which ones your users have' },
        { title: 'Release pace', text: 'How often you ship' },
        { title: 'Special testing', text: 'Load, security or accessibility' },
      ],
      note: 'Device cloud and test management licences, if used, are billed at cost in your accounts.',
    },
    fit: {
      good: [
        'Releases often break features that used to work',
        'Your developers test their own work, if at all',
        'You ship at least once a month',
      ],
      notFit: [
        'The product changes completely every week → test by hand until it settles',
        'You need a full security review → see security & compliance',
        'There is no test environment → we help set one up first',
      ],
    },
    faq: [
      {
        q: 'Manual or automated testing?',
        a: 'Both. Manual testing finds problems in new features; automated tests re-check old ones quickly on every release. We automate the flows that run most and break most.',
      },
      {
        q: 'Can you test an app built by another team?',
        a: 'Yes. We need a test environment and test accounts, but we don’t need to change your code to start.',
      },
      {
        q: 'Do you fix the bugs too?',
        a: 'We report them with steps, screenshots and a priority. Your developers fix them, or our engineers can if you prefer.',
      },
      {
        q: 'Who maintains the automated tests?',
        a: 'We can, on a monthly plan, or we hand them over to your team with a short guide. The tests sit in your own repository.',
      },
      {
        q: 'Do you test accessibility?',
        a: 'Yes. We check key flows against WCAG 2.2 AA with automated tools, plus manual keyboard and screen-reader checks.',
      },
    ],
    combo: {
      title: 'QA & testing + DevOps & CI/CD + Hosting & maintenance',
      text: 'Tests that run on every change, releases that deploy themselves and an app looked after once it is live.',
    },
    related: [
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Run every test automatically before each deploy.' },
      { engine: 'build', slug: 'web-application-development', text: 'Need features built as well as tested? Same team.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Go deeper than QA scans with a full security review.' },
      { engine: 'build', slug: 'legacy-modernization', text: 'Tests that prove a rebuilt system behaves like the old one.' },
    ],
  },
}
