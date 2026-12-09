import type { ServiceCopy } from './types'

/** Scale services — see types.ts for the copy rules. */
export const scaleCopy: Record<string, ServiceCopy> = {
  'cloud-engineering-migration': {
    title: 'Move to AWS, Azure or Google Cloud without a risky weekend.',
    intro:
      'We plan the move, rehearse it on a copy of production and switch over in a quiet window, with a tested way back. Your apps land in a cloud set-up you own and can afford.',
    stats: [
      { value: 'Read-only', label: 'access for the first assessment' },
      { value: 'Rehearsed', label: 'every cut-over, before the real one' },
      { value: 'Your accounts', label: 'every cloud bill in your name, at cost' },
    ],
    answer:
      'Cloud engineering and migration means moving your apps, databases and files from old servers or another provider to AWS, Azure or Google Cloud, and setting them up to be secure, monitored and sized for real traffic. Most moves take 4–8 weeks.',
    deliverables: {
      title: 'A planned move, not a lift-and-hope.',
      intro: 'Every step is written down before anything moves, and you approve each wave before it goes live.',
      items: [
        { icon: 'search', title: 'Discovery and cost plan', text: 'An inventory of every server, app and database, with a monthly cost estimate for the new set-up.' },
        { icon: 'blocks', title: 'Landing zone', text: 'Accounts, networks, access and logging set up once, properly, before the first app arrives.' },
        { icon: 'clipboard', title: 'Wave plan', text: 'Apps grouped into small waves by risk, so simple ones move first and critical ones last.' },
        { icon: 'code', title: 'Infrastructure as code', text: 'The new set-up written in Terraform, so it can be rebuilt, reviewed and changed safely.' },
        { icon: 'rocket', title: 'Cut-over with rollback', text: 'Each wave rehearsed on a copy, switched in a quiet window and kept reversible until you sign off.' },
        { icon: 'chart', title: 'Cost and right-sizing', text: 'Budgets, alerts and right-sized servers from day one, so the first bill holds no surprises.' },
      ],
    },
    useCases: {
      title: 'Cloud moves, planned around your industry.',
      intro: 'Each industry has one system that must not go down. We move that one with the most care.',
      items: {
        realEstate: ['Listing portal off a shared server', 'CRM and document store to the cloud', 'Property images on a CDN'],
        healthcare: ['Booking system moved in a quiet window', 'Patient records in an in-country region', 'Clinic file server retired'],
        ecommerce: ['Store backend ready for sale days', 'Order database to a managed service', 'Product images served from a CDN'],
        education: ['LMS moved before exam season', 'Video storage to cloud buckets', 'Student portal on autoscaling'],
        manufacturing: ['On-site ERP server to the cloud', 'Plant file shares to cloud storage', 'Dealer portal in a nearby region'],
        professional: ['Office file server to the cloud', 'Practice software off old hardware', 'Remote access without a VPN box'],
      },
    },
    process: {
      title: 'From old servers to the cloud in 4–8 weeks.',
      intro: 'We move in small waves. Nothing switches until it has been rehearsed and you have approved it.',
      steps: [
        { when: 'Week 1', title: 'Assess', text: 'Read-only review of apps, data, traffic and cost', icon: 'search', signOff: 'the target design and cost estimate' },
        { when: 'Weeks 2–3', title: 'Prepare', text: 'Landing zone, Terraform and a full rehearsal', icon: 'settings', signOff: 'the rehearsal results and wave plan' },
        { when: 'Weeks 4–8', title: 'Move', text: 'Wave-by-wave switch-over, watched live, with rollback', icon: 'rocket', signOff: 'each wave once it runs on the new cloud' },
        { when: 'Month 3+', title: 'Settle', text: 'Right-sizing, cost review and old servers retired', icon: 'trending', signOff: 'switching off the old servers' },
      ],
    },
    stack: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Terraform', 'Docker', 'Kubernetes', 'AWS Database Migration Service', 'Azure Migrate', 'Cloudflare', 'GitHub Actions', 'Datadog'],
    cost: {
      drivers: [
        { title: 'Number of apps', text: 'Servers, apps and databases to move' },
        { title: 'Data size', text: 'How much has to be copied and synced' },
        { title: 'Downtime tolerance', text: 'A quiet window or near-zero downtime' },
        { title: 'Rework', text: 'Move as-is or switch to managed services' },
        { title: 'Data rules', text: 'Region and residency needs' },
      ],
      note: 'Cloud fees are billed to your own account at cost. Running the old and new set-ups side by side during the move is listed in your quote.',
    },
    fit: {
      good: [
        'Your servers are old, slow or out of support',
        'A hosting contract or data-centre lease is ending',
        'You want to know your cloud bill before you move',
      ],
      notFit: [
        'One small website → hosting & maintenance is enough',
        'Already in the cloud but releases are painful → DevOps & CI/CD first',
        'The set-up works but costs too much → a managed cloud cost review',
      ],
    },
    faq: [
      {
        q: 'Will the migration cause downtime?',
        a: 'We plan to avoid it. Each wave is rehearsed on a copy first, then switched in a quiet window you choose, with a tested way back if anything looks wrong.',
      },
      {
        q: 'Which cloud do you recommend?',
        a: 'AWS, Azure or Google Cloud, chosen for your apps, your team’s skills and your data rules. We take no reseller margin on any of them, so the advice stays neutral.',
      },
      {
        q: 'Can our data stay in India, the UAE or the UK?',
        a: 'In most cases, yes. We choose a region that matches your customers and rules such as the DPDP Act, UAE PDPL or UK GDPR, and check every service you need is available there.',
      },
      {
        q: 'What happens to our old servers?',
        a: 'They keep running until the new set-up has served real traffic and you sign off. Then we help you switch them off and close the contracts.',
      },
      {
        q: 'How much will the cloud cost each month?',
        a: 'You get an estimate before we move anything, based on your real usage. Budgets and alerts are set from day one, and the bill goes to your own account.',
      },
    ],
    combo: {
      title: 'Cloud engineering & migration + DevOps & CI/CD + Managed cloud & support',
      text: 'Move once, release safely from the first day and have it all watched by the same team.',
    },
    related: [
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Once you are in the cloud, ship changes through tested pipelines.' },
      { engine: 'scale', slug: 'managed-cloud-support', text: 'We keep the new set-up patched, monitored and on budget.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Lock down access and backups before an auditor asks.' },
      { engine: 'build', slug: 'legacy-modernization', text: 'An old app holding the move back? Rebuild the parts that will not move.' },
    ],
  },

  'devops-ci-cd': {
    title: 'Ship changes daily through tested pipelines you can roll back.',
    intro:
      'We set up automated builds, tests and deploys, a preview environment for every change and infrastructure as code, so releases stop being a late-night event.',
    stats: [
      { value: 'Every change', label: 'built and tested before it ships' },
      { value: 'One click', label: 'to roll back a bad release' },
      { value: 'Your repo', label: 'pipelines live in your own Git' },
    ],
    answer:
      'DevOps and CI/CD is the set of automated pipelines that build, test and deploy your software every time the code changes. It replaces manual releases with repeatable steps, previews and a quick way back. A first set of pipelines usually takes 3–6 weeks.',
    deliverables: {
      title: 'Pipelines your developers will trust.',
      intro: 'We work in your repository and your cloud. Your team reviews every pipeline and learns to run it.',
      items: [
        { icon: 'code', title: 'CI pipelines', text: 'Every pull request built, linted and tested automatically, with results shown in your repo.' },
        { icon: 'rocket', title: 'Automated deploys', text: 'Staging and production deploys from a merge, with approval gates where you want a human check.' },
        { icon: 'blocks', title: 'Preview environments', text: 'A temporary copy of the app for each change, so product owners can test before it merges.' },
        { icon: 'clipboard', title: 'Infrastructure as code', text: 'Servers, databases and networks defined in Terraform and reviewed like any other code change.' },
        { icon: 'shield', title: 'Secrets and scans', text: 'Keys kept out of the code, with dependency and container scans on every build.' },
        { icon: 'support', title: 'Rollback and runbooks', text: 'A rehearsed way back from a bad release, and written steps your team can follow.' },
      ],
    },
    useCases: {
      title: 'Release pipelines for your industry.',
      intro: 'Every team ships differently. We shape the pipeline around when and how you can safely release.',
      items: {
        realEstate: ['Listing site deploys without downtime', 'Preview links for new landing pages', 'CRM plug-in release pipeline'],
        healthcare: ['Approval gate before patient-app deploys', 'Test data kept free of patient records', 'Audit log of every release'],
        ecommerce: ['Release freeze before sale days', 'Store theme previews per change', 'Checkout tests on every build'],
        education: ['LMS updates outside class hours', 'Preview builds for course pages', 'Mobile app builds for both stores'],
        manufacturing: ['Tested releases for ERP add-ons', 'Dealer portal deploys with approval', 'Staging that mirrors production'],
        professional: ['Client portal releases with sign-off', 'Automated tests on billing logic', 'Change log for compliance reviews'],
      },
    },
    process: {
      title: 'Manual releases to automated pipelines in 3–6 weeks.',
      intro: 'We start with the release that hurts most, automate it, then roll the same pattern out to the rest.',
      steps: [
        { when: 'Week 1', title: 'Map', text: 'How code goes from laptop to live today', icon: 'search', signOff: 'the target pipeline design' },
        { when: 'Weeks 2–4', title: 'Build', text: 'Pipelines, tests, previews and Terraform', icon: 'settings', signOff: 'the first pipeline on a real repo' },
        { when: 'Weeks 5–6', title: 'Switch', text: 'Live releases through the new pipelines', icon: 'rocket', signOff: 'retiring the manual release steps' },
        { when: 'Month 2+', title: 'Tune', text: 'Faster builds, steadier tests, more repos', icon: 'trending', signOff: 'each monthly pipeline review' },
      ],
    },
    stack: ['GitHub Actions', 'GitLab CI', 'Azure DevOps', 'Terraform', 'Docker', 'Kubernetes', 'Argo CD', 'AWS', 'Vercel', 'SonarQube', 'Snyk', 'Sentry'],
    cost: {
      drivers: [
        { title: 'Repositories', text: 'How many apps and services ship' },
        { title: 'Environments', text: 'Dev, staging, production and previews' },
        { title: 'Test coverage', text: 'Tests to write or fix first' },
        { title: 'Hosting target', text: 'Servers, containers or serverless' },
        { title: 'Approvals', text: 'Sign-off and audit steps you need' },
      ],
      note: 'CI minutes, build runners and tool licences are billed to your accounts at cost. We list each one in the quote.',
    },
    fit: {
      good: [
        'Releases are stressful and often happen late at night',
        'Only one person knows how to deploy',
        'Bugs reach customers that a test would have caught',
      ],
      notFit: [
        'No in-house developers yet → we build and release for you first',
        'Still on old physical servers → cloud migration comes first',
        'A static site that rarely changes → hosting & maintenance covers it',
      ],
    },
    faq: [
      {
        q: 'Do we need Kubernetes?',
        a: 'Usually not at first. Many SME apps run well on managed containers or serverless. We only suggest Kubernetes when your number of services and your traffic justify the extra work.',
      },
      {
        q: 'Will this slow our developers down?',
        a: 'It should do the opposite. Builds run on every change, previews remove the wait for staging, and a deploy becomes a merge rather than a checklist.',
      },
      {
        q: 'Can you work with our existing repo and tools?',
        a: 'Yes. We work in GitHub, GitLab, Bitbucket or Azure DevOps and keep the tools your team already knows where they work well.',
      },
      {
        q: 'What if a release breaks production?',
        a: 'You roll back to the last good version with one action. We rehearse that before go-live and write it into the runbook.',
      },
      {
        q: 'Can our team run it without you?',
        a: 'Yes. Everything lives in your repository as documented code, and we pair with your developers until they are comfortable changing it.',
      },
    ],
    combo: {
      title: 'DevOps & CI/CD + QA & testing + Managed cloud & support',
      text: 'Tests written, pipelines running and production watched, all by one team that knows the code.',
    },
    related: [
      { engine: 'build', slug: 'qa-testing', text: 'Pipelines are only as good as the tests they run.' },
      { engine: 'scale', slug: 'cloud-engineering-migration', text: 'Moving clouds? Build the pipelines into the new set-up from the start.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Add security checks and access reviews to every release.' },
      { engine: 'build', slug: 'saas-product-development', text: 'Building a product? Ship it through pipelines from the first sprint.' },
    ],
  },

  'data-engineering': {
    title: 'Your sales, stock and finance data in one warehouse, every morning.',
    intro:
      'We build pipelines that copy data from your CRM, ERP, store and spreadsheets into one warehouse, clean it and check it, so every report starts from the same numbers.',
    stats: [
      { value: 'Your warehouse', label: 'in your own cloud account' },
      { value: 'Daily', label: 'data quality checks, with alerts' },
      { value: 'Documented', label: 'every table and where it comes from' },
    ],
    answer:
      'Data engineering is building the pipelines that collect data from your business systems, clean it and load it into one warehouse such as BigQuery or Snowflake. It gives reports, dashboards and AI one trusted source. A first warehouse usually takes 6–10 weeks.',
    deliverables: {
      title: 'The plumbing behind numbers you can trust.',
      intro: 'We start with the questions you need answered, then build only the pipelines that answer them.',
      items: [
        { icon: 'search', title: 'Source audit', text: 'A map of every system that holds data, who owns it and how it can be read.' },
        { icon: 'blocks', title: 'Ingestion pipelines', text: 'Scheduled loads from your CRM, ERP, store, ad accounts and sheets with Airbyte or Fivetran.' },
        { icon: 'code', title: 'Data modelling', text: 'Clean tables for customers, orders and revenue, built in dbt and reviewed like code.' },
        { icon: 'shield', title: 'Data quality checks', text: 'Tests for missing rows, duplicates and odd values, with an alert before a report goes wrong.' },
        { icon: 'clipboard', title: 'Data catalogue', text: 'Plain definitions for each table and field, so anyone can tell where a number came from.' },
        { icon: 'chart', title: 'Ready for reporting', text: 'Tables shaped for Power BI, Looker Studio or Metabase, and for AI tools that need clean data.' },
      ],
    },
    useCases: {
      title: 'Data platforms for your industry.',
      intro: 'The sources differ by industry. The goal is the same: one place where the numbers agree.',
      items: {
        realEstate: ['Portal leads joined to CRM deals', 'Inventory and bookings in one table', 'Agent activity across offices'],
        healthcare: ['Bookings from every clinic in one place', 'Anonymised data for reporting', 'Billing and visits reconciled'],
        ecommerce: ['Orders, returns and ad spend joined', 'Stock levels across warehouses', 'Customer history across channels'],
        education: ['Enquiries to enrolments, end to end', 'Attendance and fees in one model', 'Course data from the LMS'],
        manufacturing: ['ERP, CRM and export data together', 'Production logs into the warehouse', 'Distributor sales from spreadsheets'],
        professional: ['Timesheets joined to billing', 'Matter data from practice software', 'Pipeline and revenue in one model'],
      },
    },
    process: {
      title: 'From scattered sources to one warehouse in 6–10 weeks.',
      intro: 'We load the most important source first, so you see real data in the warehouse within the first month.',
      steps: [
        { when: 'Weeks 1–2', title: 'Map', text: 'Sources, owners and the questions to answer', icon: 'search', signOff: 'the source list and first data model' },
        { when: 'Weeks 3–7', title: 'Build', text: 'Ingestion, dbt models and quality checks', icon: 'settings', signOff: 'each model against your own reports' },
        { when: 'Weeks 8–10', title: 'Hand over', text: 'Daily loads live, alerts on, docs written', icon: 'rocket', signOff: 'the first week of daily loads' },
        { when: 'Month 3+', title: 'Extend', text: 'New sources and models as needs grow', icon: 'trending', signOff: 'each new source before it is added' },
      ],
    },
    stack: ['BigQuery', 'Snowflake', 'Amazon Redshift', 'PostgreSQL', 'dbt', 'Airbyte', 'Fivetran', 'Apache Airflow', 'Google Cloud', 'AWS', 'Python', 'Great Expectations'],
    cost: {
      drivers: [
        { title: 'Sources', text: 'Systems and files to connect' },
        { title: 'Data volume', text: 'Rows loaded and stored each day' },
        { title: 'Freshness', text: 'Daily, hourly or near real time' },
        { title: 'Data quality', text: 'Cleaning and matching needed' },
        { title: 'History', text: 'How far back to load' },
      ],
      note: 'Warehouse and connector fees are billed to your own accounts at cost. We size them to your volume and show the expected monthly figure in the quote.',
    },
    fit: {
      good: [
        'Reports take days to build by hand',
        'Two teams quote different numbers for the same thing',
        'Customer or sales data sits in three or more systems',
      ],
      notFit: [
        'One system and a few reports → dashboards on that system',
        'No agreement yet on what to measure → start with metric definitions',
        'You need a one-off export → a small integration job, not a warehouse',
      ],
    },
    faq: [
      {
        q: 'Do we need a data warehouse?',
        a: 'If your data lives in three or more systems and reports disagree, usually yes. If it all sits in one tool, a dashboard on that tool may be enough, and we will say so.',
      },
      {
        q: 'BigQuery or Snowflake?',
        a: 'Both work well. BigQuery suits teams already on Google Cloud; Snowflake suits multi-cloud set-ups and heavier workloads. We compare cost on your own data volume before you choose.',
      },
      {
        q: 'How fresh will the data be?',
        a: 'Most clients start with daily loads ready before the working day. Hourly or near real time is possible where it matters, at a higher running cost.',
      },
      {
        q: 'What about personal data?',
        a: 'We load only the fields you need, mask or remove personal details that reports do not use, and keep data in the region your rules require.',
      },
      {
        q: 'Can our own team maintain it?',
        a: 'Yes. Pipelines and models live in your repository with tests and documentation, and we train whoever will own them.',
      },
    ],
    combo: {
      title: 'Data engineering + BI & analytics dashboards + Enterprise knowledge (RAG)',
      text: 'Clean data in one warehouse, dashboards on top and an assistant that answers from the same sources.',
    },
    related: [
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Turn the warehouse into dashboards leaders open every morning.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Some systems need a proper API before their data can flow.' },
      { engine: 'automate', slug: 'enterprise-knowledge-rag', text: 'Let staff ask questions of your documents and data in plain English.' },
      { engine: 'grow', slug: 'performance-marketing', text: 'Join ad spend to real revenue, not just clicks.' },
    ],
  },

  'bi-analytics-dashboards': {
    title: 'Dashboards your leadership team opens, and agrees with.',
    intro:
      'We agree what each metric means, build dashboards in Power BI, Looker Studio or Metabase, and give each person the view their role needs.',
    stats: [
      { value: 'Written', label: 'definition for every metric' },
      { value: 'By role', label: 'access, so people see only their data' },
      { value: 'Your licences', label: 'dashboards built in tools you own' },
    ],
    answer:
      'BI and analytics dashboards turn the data in your systems into live charts and tables that answer everyday business questions. Good BI starts with agreed metric definitions, then dashboards and access by role. A first set usually takes 3–6 weeks.',
    deliverables: {
      title: 'Fewer reports. Better questions answered.',
      intro: 'We build a small set of dashboards people use, not a library nobody opens.',
      items: [
        { icon: 'target', title: 'Metric definitions', text: 'One written meaning for revenue, margin, lead and churn, agreed by the people who use them.' },
        { icon: 'chart', title: 'Leadership dashboard', text: 'The handful of numbers the business runs on, on one page, updated automatically.' },
        { icon: 'clipboard', title: 'Team dashboards', text: 'Sales, marketing, operations and finance views that drill down from the top numbers.' },
        { icon: 'shield', title: 'Access by role', text: 'Row-level security, so branches, regions and partners see only their own data.' },
        { icon: 'support', title: 'Scheduled reports and alerts', text: 'Email or Slack digests, and alerts when a number crosses a line you set.' },
        { icon: 'search', title: 'Usage review', text: 'We check which dashboards get opened, then fix or remove the ones that do not.' },
      ],
    },
    useCases: {
      title: 'Dashboards for your industry.',
      intro: 'Each industry watches different numbers. We start with the five or six that drive yours.',
      items: {
        realEstate: ['Leads by source, project and agent', 'Site visits to bookings, by project', 'Unsold inventory by tower'],
        healthcare: ['Daily bookings and no-shows by clinic', 'Doctor utilisation by week', 'Revenue per service line'],
        ecommerce: ['Margin after returns and ad spend', 'Stock cover by product', 'Repeat purchase by cohort'],
        education: ['Enquiry to enrolment by course', 'Fee collection by batch', 'Counsellor follow-up board'],
        manufacturing: ['Orders by distributor and region', 'Quote win rate by product line', 'Export shipments due this month'],
        professional: ['Utilisation by team and partner', 'Work in progress and unbilled time', 'Debtor days by client'],
      },
    },
    process: {
      title: 'Live dashboards and agreed numbers in 3–6 weeks.',
      intro: 'We agree the definitions before we draw a single chart, so the first review is about decisions, not disputes.',
      steps: [
        { when: 'Week 1', title: 'Define', text: 'Questions, metrics and who needs which view', icon: 'search', signOff: 'the metric definitions' },
        { when: 'Weeks 2–4', title: 'Build', text: 'Data connections, dashboards and access rules', icon: 'settings', signOff: 'each dashboard against your own figures' },
        { when: 'Weeks 5–6', title: 'Roll out', text: 'Training, role access and scheduled reports', icon: 'rocket', signOff: 'dashboard access for each role' },
        { when: 'Month 2+', title: 'Refine', text: 'Usage review and new views as questions change', icon: 'trending', signOff: 'any change to a metric definition' },
      ],
    },
    stack: ['Power BI', 'Looker Studio', 'Looker', 'Metabase', 'Tableau', 'BigQuery', 'Snowflake', 'PostgreSQL', 'Google Sheets', 'HubSpot', 'Zoho', 'dbt'],
    cost: {
      drivers: [
        { title: 'Dashboards', text: 'How many views and audiences' },
        { title: 'Data sources', text: 'Direct, warehouse or spreadsheets' },
        { title: 'Users and roles', text: 'Who sees what, and licences needed' },
        { title: 'Data readiness', text: 'Clean already or needs work first' },
        { title: 'Refresh', text: 'Daily, hourly or live' },
      ],
      note: 'BI licences are bought in your name at list price. If your data needs a warehouse first, we quote that separately so you can decide.',
    },
    fit: {
      good: [
        'Weekly meetings start with arguing about numbers',
        'Someone spends days each month building reports in Excel',
        'Managers ask for data the team cannot pull quickly',
      ],
      notFit: [
        'Data spread across many messy systems → data engineering first',
        'No one will act on the numbers yet → a metrics workshop is enough',
        'You need charts inside your own product → web application development',
      ],
    },
    faq: [
      {
        q: 'Power BI, Looker Studio or Metabase?',
        a: 'Power BI suits Microsoft 365 teams, Looker Studio is free and fits Google tools, and Metabase is open source and easy to self-host. We pick based on your tools, users and licence budget.',
      },
      {
        q: 'Why do our reports show different numbers?',
        a: 'Usually because teams define the same metric differently or pull it from different systems. We write one definition per metric and build every dashboard on it.',
      },
      {
        q: 'Can branch managers see only their branch?',
        a: 'Yes. We set access by role and by row, so each person sees their own region, branch or client data and nothing else.',
      },
      {
        q: 'Do we need a data warehouse first?',
        a: 'Not always. If your data sits in one or two clean systems, we connect dashboards directly. If it is spread out and messy, we recommend data engineering first.',
      },
      {
        q: 'Who updates the dashboards when the business changes?',
        a: 'Your team can, with the training and documentation we hand over. Or we keep them current on a small monthly retainer.',
      },
    ],
    combo: {
      title: 'BI & analytics dashboards + Data engineering',
      text: 'One warehouse and one set of definitions, so every dashboard shows the same number.',
    },
    related: [
      { engine: 'scale', slug: 'data-engineering', text: 'Messy or scattered data? Build the warehouse under the dashboards.' },
      { engine: 'grow', slug: 'performance-marketing', text: 'Report ad spend against real revenue in the same dashboard.' },
      { engine: 'automate', slug: 'crm-automation', text: 'Clean CRM data makes sales dashboards worth opening.' },
      { engine: 'automate', slug: 'ai-strategy-readiness', text: 'Trusted reporting is the first step to using AI on your data.' },
    ],
  },

  'api-systems-integration': {
    title: 'Connect your apps, partners and payments so data moves itself.',
    intro:
      'We design and build APIs and sync jobs between your CRM, ERP, store, payment gateway and partner systems, with retries and an error queue so no record is lost quietly.',
    stats: [
      { value: 'Documented', label: 'every endpoint, in OpenAPI' },
      { value: 'Logged', label: 'every sync, with retries and alerts' },
      { value: 'Your code', label: 'in your repository, not a black box' },
    ],
    answer:
      'API and systems integration connects separate software, such as a CRM, ERP, online store or payment gateway, so data moves between them automatically and reliably. It covers API design, sync jobs, error handling and monitoring. A first integration usually takes 3–6 weeks.',
    deliverables: {
      title: 'Integrations that fail loudly, not silently.',
      intro: 'Every connection is documented, tested against real data and watched once it is live.',
      items: [
        { icon: 'clipboard', title: 'Integration map', text: 'Which system owns which data, what moves where, and how often.' },
        { icon: 'code', title: 'API design and build', text: 'Versioned REST or GraphQL APIs with OpenAPI docs and proper authentication.' },
        { icon: 'blocks', title: 'Sync jobs', text: 'Scheduled and event-driven syncs between your CRM, ERP, store and accounting software.' },
        { icon: 'shield', title: 'Error queues and retries', text: 'Failed records retried automatically, parked in a queue and flagged to a person if they still fail.' },
        { icon: 'target', title: 'Payment and partner links', text: 'Gateways such as Razorpay, Stripe or Network International, plus partner and marketplace APIs.' },
        { icon: 'chart', title: 'Monitoring and logs', text: 'A log of every call and a dashboard showing what synced, what failed and why.' },
      ],
    },
    useCases: {
      title: 'Integrations for your industry.',
      intro: 'Most businesses run on several apps that do not talk to each other. These links are usually worth building first.',
      items: {
        realEstate: ['Portal leads straight into the CRM', 'Bookings synced to the ERP', 'Payment links tied to units'],
        healthcare: ['Booking app synced to practice system', 'Lab results into the patient record', 'Payments matched to invoices'],
        ecommerce: ['Store orders into the ERP', 'Courier tracking back to the store', 'Marketplace stock kept in sync'],
        education: ['LMS enrolments from the CRM', 'Fee payments into accounts', 'Online classes linked to timetables'],
        manufacturing: ['Dealer orders into the ERP', 'Quotes from CRM to accounts', 'Shipment status from the forwarder'],
        professional: ['Practice software to accounts', 'E-signature status in the CRM', 'Client portal on top of the ERP'],
      },
    },
    process: {
      title: 'Your first integration live in 3–6 weeks.',
      intro: 'We connect one high-value flow end to end, prove it on real data, then add the next.',
      steps: [
        { when: 'Week 1', title: 'Map', text: 'Systems, data owners and failure cases', icon: 'search', signOff: 'the integration map and field mapping' },
        { when: 'Weeks 2–4', title: 'Build', text: 'APIs, sync jobs, retries and tests', icon: 'settings', signOff: 'test runs on a copy of real data' },
        { when: 'Weeks 5–6', title: 'Go live', text: 'Switched on with monitoring and alerts', icon: 'rocket', signOff: 'turning off the manual process' },
        { when: 'Month 2+', title: 'Extend', text: 'More flows, partner links and tuning', icon: 'trending', signOff: 'each new flow before it connects' },
      ],
    },
    stack: ['Node.js', 'Python', 'Postman', 'OpenAPI', 'AWS Lambda', 'Azure Functions', 'Amazon SQS', 'RabbitMQ', 'n8n', 'Stripe', 'Razorpay', 'Zoho'],
    cost: {
      drivers: [
        { title: 'Systems', text: 'How many apps to connect' },
        { title: 'API quality', text: 'Modern APIs, or files and screens' },
        { title: 'Volume', text: 'Records synced per day' },
        { title: 'Direction', text: 'One-way or two-way sync' },
        { title: 'Error rules', text: 'What happens when data does not match' },
      ],
      note: 'Third-party API, middleware and payment gateway fees are billed to your accounts at cost and listed separately in the quote.',
    },
    fit: {
      good: [
        'Staff copy data between systems by hand every day',
        'Orders or leads go missing between two apps',
        'A partner or marketplace has asked for an API',
      ],
      notFit: [
        'Two popular apps with a ready connector → workflow automation is faster',
        'The core system itself is the problem → legacy modernization first',
        'You need reports, not data moving → BI & analytics dashboards',
      ],
    },
    faq: [
      {
        q: 'Should we use n8n or Zapier, or a custom integration?',
        a: 'For simple flows between popular apps, a no-code tool is quicker and cheaper. For high volume, money or complex rules, custom code with proper retries is safer. We tell you which fits each flow.',
      },
      {
        q: 'What if one of the systems has no API?',
        a: 'We can often use file exports, a database read or a webhook instead. If none of those exist, we say so plainly before you commit.',
      },
      {
        q: 'What happens when a sync fails?',
        a: 'The record is retried automatically. If it still fails, it waits in an error queue and a named person is alerted, so nothing disappears without a trace.',
      },
      {
        q: 'Can you connect payment gateways in India, the UAE and the UK?',
        a: 'Yes. We work with gateways such as Razorpay, Stripe, PayPal and local UAE providers, including webhooks and reconciliation with your accounts.',
      },
      {
        q: 'Who maintains the integration when an API changes?',
        a: 'You own the code and docs, so any developer can. We also offer monitoring and fixes on a monthly plan, so changes are spotted early.',
      },
    ],
    combo: {
      title: 'API & systems integration + Workflow automation (n8n, Make) + CRM automation',
      text: 'Custom code where it matters, no-code where it is enough, and a CRM that always has the latest data.',
    },
    related: [
      { engine: 'automate', slug: 'workflow-automation', text: 'Simple app-to-app flows can run on n8n or Make instead of code.' },
      { engine: 'build', slug: 'erp-crm-solutions', text: 'Integrations work best around a well set-up ERP or CRM.' },
      { engine: 'scale', slug: 'data-engineering', text: 'Once your systems talk, collect their data in one warehouse.' },
      { engine: 'build', slug: 'ecommerce-development', text: 'Stores need orders, stock and payments synced to the back office.' },
    ],
  },

  'security-compliance': {
    title: 'Close the security gaps and have audit evidence ready to show.',
    intro:
      'We review access, backups, patching and logs across your cloud and apps, fix the biggest risks first and prepare the evidence auditors and enterprise customers ask for.',
    stats: [
      { value: 'Ranked', label: 'risks, fixed in order of impact' },
      { value: 'Tested', label: 'backups, proven by a real restore' },
      { value: 'Mapped', label: 'evidence for the controls you work towards' },
    ],
    answer:
      'Security and compliance work hardens your cloud, apps and accounts and documents the controls that prove it: access reviews, encryption, backups and logging, plus evidence for ISO 27001, SOC 2 or customer questionnaires. A first round takes 4–8 weeks.',
    deliverables: {
      title: 'Fewer gaps, and proof that they are closed.',
      intro: 'We fix and document. Certification comes from an independent auditor, and we help you get ready for one.',
      items: [
        { icon: 'search', title: 'Security assessment', text: 'A review of cloud settings, apps, accounts and code, with risks ranked by impact.' },
        { icon: 'target', title: 'Access reviews', text: 'Who can reach what, tightened with single sign-on, MFA and least-privilege roles.' },
        { icon: 'shield', title: 'Hardening and fixes', text: 'Encryption, patching, network rules and secret handling fixed in order of risk.' },
        { icon: 'support', title: 'Backups tested by restore', text: 'Backups checked by actually restoring them, with a written recovery plan.' },
        { icon: 'chart', title: 'Logging and alerts', text: 'Central logs and alerts for unusual logins, changes and data access.' },
        { icon: 'clipboard', title: 'Audit evidence pack', text: 'Policies and records mapped to ISO 27001, SOC 2 or a customer’s security questionnaire.' },
      ],
    },
    useCases: {
      title: 'Security work for your industry.',
      intro: 'Every industry has its own rules and its own buyers asking questions. We start with the ones you face now.',
      items: {
        realEstate: ['Buyer KYC documents locked down', 'Agent access removed on exit', 'Payment data kept out of email'],
        healthcare: ['Patient data access reviews', 'Encrypted backups, tested by restore', 'Evidence for hospital partners'],
        ecommerce: ['PCI DSS scope kept small', 'Admin accounts behind MFA', 'Bot and fraud rules at the edge'],
        education: ['Student data handled under DPDP', 'Staff access reviewed each term', 'Exam systems hardened'],
        manufacturing: ['Vendor security questionnaires', 'Remote access to plant systems', 'ERP admin rights reviewed'],
        professional: ['Client file access by matter', 'Evidence for client audits', 'Laptop and email security checks'],
      },
    },
    process: {
      title: 'From first review to audit-ready evidence in 4–8 weeks.',
      intro: 'We fix the risks that matter most first, then document every control so it holds up to questions.',
      steps: [
        { when: 'Weeks 1–2', title: 'Assess', text: 'Read-only review of cloud, apps and access', icon: 'search', signOff: 'the ranked risk list' },
        { when: 'Weeks 3–6', title: 'Fix', text: 'Access, encryption, backups and logging', icon: 'settings', signOff: 'each change before it reaches production' },
        { when: 'Weeks 7–8', title: 'Prove', text: 'Restore test, policies and evidence pack', icon: 'rocket', signOff: 'the security report and evidence pack' },
        { when: 'Month 3+', title: 'Keep current', text: 'Quarterly access reviews and restore tests', icon: 'trending', signOff: 'each quarterly review' },
      ],
    },
    stack: [
      'AWS Security Hub',
      'Microsoft Defender for Cloud',
      'Google Security Command Center',
      'Microsoft Entra ID',
      'Okta',
      'Cloudflare',
      '1Password',
      'Snyk',
      'Wiz',
      'Vanta',
      'Drata',
      'Datadog',
    ],
    cost: {
      drivers: [
        { title: 'Scope', text: 'Clouds, apps and offices covered' },
        { title: 'Starting point', text: 'How many gaps the review finds' },
        { title: 'Framework', text: 'ISO 27001, SOC 2, PCI DSS or a questionnaire' },
        { title: 'Evidence depth', text: 'Policies only, or full control records' },
        { title: 'Ongoing reviews', text: 'One-off or every quarter' },
      ],
      note: 'Auditor fees and security tool licences are paid by you directly. We do not certify and take no fee from auditors, so our advice stays independent.',
    },
    fit: {
      good: [
        'An enterprise customer sent a security questionnaire',
        'You are preparing for ISO 27001 or SOC 2',
        'Former staff may still have access to your systems',
      ],
      notFit: [
        'You need the certificate itself → that comes from an accredited auditor',
        'A breach is happening right now → call an incident response firm first',
        'A website with no customer data → hosting & maintenance covers the basics',
      ],
    },
    faq: [
      {
        q: 'Do you help with ISO 27001 or SOC 2 audits?',
        a: 'Yes, with preparation. We close gaps, write policies and collect the evidence auditors ask for. The audit and the certificate come from an independent, accredited auditor, not from us.',
      },
      {
        q: 'Do you do penetration testing?',
        a: 'We run automated scans and configuration reviews. For a formal penetration test, we help you scope it with a specialist firm, then fix what they find.',
      },
      {
        q: 'Which rules apply to our customer data?',
        a: 'It depends where your customers are. UK GDPR, India’s DPDP Act and UAE PDPL are the usual ones. We map what each means for your systems, and your legal adviser confirms the details.',
      },
      {
        q: 'How do you test backups?',
        a: 'By restoring them. We restore a real backup to a separate environment, check the data is complete and record how long it took.',
      },
      {
        q: 'Will security changes break our apps?',
        a: 'We test each change in staging first and roll it out in small steps, so new access rules do not lock out the people who need them.',
      },
    ],
    combo: {
      title: 'Security & compliance + Managed cloud & support',
      text: 'Gaps closed once, then access reviews, patching and restore tests kept up every month.',
    },
    related: [
      { engine: 'scale', slug: 'managed-cloud-support', text: 'Keep patching, access and backups current after the fixes.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Using AI on customer data? Add guardrails and audit trails.' },
      { engine: 'scale', slug: 'devops-ci-cd', text: 'Build security scans into every release.' },
      { engine: 'build', slug: 'qa-testing', text: 'Check that the fixes hold and nothing else broke.' },
    ],
  },

  'managed-cloud-support': {
    title: 'We run your cloud day to day, with a named engineer on call.',
    intro:
      'Monitoring, patching, backups, cost reviews and on-call cover for your AWS, Azure or Google Cloud set-up, with response times agreed in writing.',
    stats: [
      { value: '24/7', label: 'monitoring and alerts' },
      { value: 'Named', label: 'engineer who knows your set-up' },
      { value: 'In writing', label: 'response times agreed before we start' },
    ],
    answer:
      'Managed cloud and support means a team runs your cloud for you: it watches uptime and errors, applies patches, checks backups, controls cost and responds when something breaks. You keep full ownership of the accounts. Onboarding usually takes 2–3 weeks.',
    deliverables: {
      title: 'Everything a small in-house ops team would do.',
      intro: 'The routine work gets done on schedule, and you have a person to call when something goes wrong.',
      items: [
        { icon: 'chart', title: 'Monitoring and alerts', text: 'Uptime, errors, disk and cost watched around the clock, with alerts routed to a named engineer.' },
        { icon: 'support', title: 'On-call response', text: 'Incidents picked up and worked through to a fix, within response times agreed in writing.' },
        { icon: 'shield', title: 'Patching and updates', text: 'Operating systems, databases and containers patched on a fixed schedule, tested first.' },
        { icon: 'clipboard', title: 'Backups and restore checks', text: 'Backups watched daily and restored on a schedule, so you know they work.' },
        { icon: 'target', title: 'Monthly cost review', text: 'Unused resources switched off and servers right-sized, with a short written note.' },
        { icon: 'search', title: 'Runbooks and reports', text: 'Written steps for common incidents and a monthly summary of what happened and why.' },
      ],
    },
    useCases: {
      title: 'Managed cloud for your industry.',
      intro: 'Every business has its own busy days. We plan cover around yours.',
      items: {
        realEstate: ['Launch-day traffic on project sites', 'CRM and portal kept patched', 'Lead forms watched for errors'],
        healthcare: ['Booking system watched day and night', 'Patient-data backups test-restored', 'Access logs kept for audits'],
        ecommerce: ['Extra capacity before sale days', 'Checkout errors alerted at once', 'Cost review after each peak'],
        education: ['Exam-week capacity and on-call', 'LMS patched between terms', 'Video hosting costs kept in check'],
        manufacturing: ['ERP servers patched and backed up', 'Dealer portal monitored overnight', 'Cost review across regions'],
        professional: ['Client portal kept up and patched', 'Month-end billing runs watched', 'Access removed when staff leave'],
      },
    },
    process: {
      title: 'Handed over and fully monitored in 2–3 weeks.',
      intro: 'We learn your set-up before we take the pager, so the first incident is not the first time we see it.',
      steps: [
        { when: 'Week 1', title: 'Onboard', text: 'Access, architecture review and known issues', icon: 'search', signOff: 'the scope of what we run' },
        { when: 'Week 2', title: 'Instrument', text: 'Monitoring, alerts, backups and runbooks', icon: 'settings', signOff: 'the alert rules and escalation contacts' },
        { when: 'Week 3', title: 'Take over', text: 'On-call cover starts, handover completes', icon: 'rocket', signOff: 'the start of on-call cover' },
        { when: 'Month 2+', title: 'Run', text: 'Patching, cost reviews and monthly reports', icon: 'trending', signOff: 'each monthly report' },
      ],
    },
    stack: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Datadog', 'Grafana', 'Prometheus', 'Sentry', 'PagerDuty', 'Better Stack', 'Terraform', 'AWS Backup', 'Cloudflare'],
    cost: {
      drivers: [
        { title: 'Estate size', text: 'Servers, databases and services we run' },
        { title: 'Cover hours', text: 'Business hours or 24/7 on-call' },
        { title: 'Response times', text: 'How fast incidents must be picked up' },
        { title: 'Change requests', text: 'Small changes included each month' },
        { title: 'Compliance', text: 'Extra logging and reviews required' },
      ],
      note: 'A fixed monthly fee for the agreed scope. Cloud bills stay in your own accounts at cost, and you can cancel with 30 days’ notice.',
    },
    fit: {
      good: [
        'No one in-house owns the servers or the cloud',
        'Your lead developer gets woken up by outages',
        'The cloud bill keeps growing and no one checks why',
      ],
      notFit: [
        'One brochure website → hosting & maintenance costs less',
        'A fragile, undocumented set-up → cloud engineering first, then we run it',
        'You already have an ops team → DevOps & CI/CD support instead',
      ],
    },
    faq: [
      {
        q: 'What response times do you offer?',
        a: 'They depend on the cover you choose and how critical each system is. We agree them in writing for each priority level before we start.',
      },
      {
        q: 'Do we keep control of our cloud accounts?',
        a: 'Yes. The accounts and bills stay in your name. We work through named, least-privilege access that you can review or remove at any time.',
      },
      {
        q: 'Will you support systems someone else built?',
        a: 'Yes. Onboarding includes a review of the existing set-up. If we find serious risks, we list them and quote the fixes separately before we take on-call.',
      },
      {
        q: 'What is included each month?',
        a: 'Monitoring, alert response, patching, backup checks, a cost review and a short report. Larger changes are quoted separately, so the monthly fee stays predictable.',
      },
      {
        q: 'Can we cancel?',
        a: 'Yes, with 30 days’ notice. We hand over runbooks, access and documentation, so your next team starts with everything we know.',
      },
    ],
    combo: {
      title: 'Managed cloud & support + Security & compliance + DevOps & CI/CD',
      text: 'Day-to-day running, regular security reviews and safe releases from the team that already knows your set-up.',
    },
    related: [
      { engine: 'scale', slug: 'cloud-engineering-migration', text: 'Moving first? We migrate, then run what we built.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Add access reviews and audit evidence to the routine.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Running AI in production? Watch it with the same care.' },
      { engine: 'scale', slug: 'hosting-maintenance', text: 'Smaller sites and apps can sit on simpler managed hosting.' },
    ],
  },

  'hosting-maintenance': {
    title: 'Fast hosting for your site, with updates and backups done for you.',
    intro:
      'We host your website or web app, apply updates, take daily backups and check uptime, so plugins, certificates and renewals stop being your problem.',
    stats: [
      { value: 'Daily', label: 'backups, stored off-site' },
      { value: 'Every month', label: 'updates applied and tested first' },
      { value: 'Your domain', label: 'and hosting accounts in your name' },
    ],
    answer:
      'Hosting and maintenance is a managed plan that keeps a website or small web app online, fast and secure. It covers hosting, software and plugin updates, backups, SSL certificates and uptime checks, with a person to contact when something goes wrong. Set-up takes 1–2 weeks.',
    deliverables: {
      title: 'The routine jobs that keep a site healthy.',
      intro: 'Small tasks, done on schedule, so a forgotten renewal or an old plugin does not take your site down.',
      items: [
        { icon: 'rocket', title: 'Managed hosting', text: 'Fast hosting such as Vercel, Cloudflare or a managed WordPress host, with a CDN in front.' },
        { icon: 'shield', title: 'Updates and security patches', text: 'CMS, plugins, themes and frameworks updated and tested on staging before going live.' },
        { icon: 'clipboard', title: 'Daily backups', text: 'Files and database backed up daily, stored off-site and restored on request.' },
        { icon: 'chart', title: 'Uptime checks', text: 'Your site checked around the clock, with an alert to us if it stops responding.' },
        { icon: 'target', title: 'SSL, domains and email records', text: 'Certificates renewed, DNS kept tidy and SPF and DKIM set so your email gets delivered.' },
        { icon: 'support', title: 'Small changes each month', text: 'Text edits, new pages and minor fixes from an agreed monthly allowance.' },
      ],
    },
    useCases: {
      title: 'Hosting plans for your industry.',
      intro: 'A brochure site and a booking site need different care. We match the plan to what your site does.',
      items: {
        realEstate: ['Project microsites kept online', 'Listing pages fast on mobile', 'Enquiry forms tested every month'],
        healthcare: ['Clinic site with a booking widget', 'Patient forms on secure hosting', 'Doctor profile updates'],
        ecommerce: ['WooCommerce updates tested first', 'Store backups before every change', 'Checkout uptime checks'],
        education: ['Course site updates each term', 'Admission form uptime checks', 'Blog and event page edits'],
        manufacturing: ['Product catalogue site upkeep', 'Multi-language site hosting', 'Dealer login page monitored'],
        professional: ['Firm website and blog upkeep', 'Secure contact and intake forms', 'Team page and news updates'],
      },
    },
    process: {
      title: 'Moved, protected and monitored in 1–2 weeks.',
      intro: 'We take a full backup before touching anything, then move or set up your hosting and start the routine.',
      steps: [
        { when: 'Days 1–2', title: 'Check', text: 'Audit of hosting, plugins, domains and backups', icon: 'search', signOff: 'the hosting plan and update list' },
        { when: 'Week 1', title: 'Set up', text: 'New hosting, backups and uptime checks', icon: 'settings', signOff: 'the site on staging before the switch' },
        { when: 'Week 2', title: 'Switch', text: 'DNS moved, SSL live, old host retired', icon: 'rocket', signOff: 'the site live on the new hosting' },
        { when: 'Month 2+', title: 'Maintain', text: 'Monthly updates, backups and a short report', icon: 'trending', signOff: 'each monthly update report' },
      ],
    },
    stack: ['Vercel', 'Cloudflare', 'Netlify', 'WP Engine', 'Kinsta', 'DigitalOcean', 'AWS Lightsail', 'WordPress', 'Next.js', 'UptimeRobot', 'Sentry', 'Google Search Console'],
    cost: {
      drivers: [
        { title: 'Site type', text: 'Brochure, CMS, store or web app' },
        { title: 'Traffic', text: 'Visitors and media size' },
        { title: 'Update load', text: 'Plugins and frameworks to keep current' },
        { title: 'Change allowance', text: 'Edits included each month' },
        { title: 'Backup retention', text: 'How long copies are kept' },
      ],
      note: 'Hosting, domain and plugin licence fees sit in your own accounts at cost. Our fee covers the care, billed monthly with no long contract.',
    },
    fit: {
      good: [
        'Your site runs on WordPress, Webflow or Next.js',
        'Plugin and core updates have been skipped for months',
        'You are not sure who holds your domain login',
      ],
      notFit: [
        'A complex app with many services → managed cloud & support',
        'You want a new look and structure → website development first',
        'You only need a domain and email → your registrar can do that',
      ],
    },
    faq: [
      {
        q: 'Can you take over hosting from our current provider?',
        a: 'Yes. We back up the site, set it up on the new host, test it and switch DNS in a quiet hour, so visitors should see no gap.',
      },
      {
        q: 'How often do you update WordPress and plugins?',
        a: 'Every month on a set day, and sooner for security fixes. Each update is tested on staging first, with a backup taken just before.',
      },
      {
        q: 'What if our site goes down?',
        a: 'Uptime checks alert us when the site stops responding. We look into it and keep you posted, within the response times agreed in your plan.',
      },
      {
        q: 'Do we own the domain and hosting account?',
        a: 'Yes. Everything is registered in your name. If you leave, you keep it all and we hand over every login.',
      },
      {
        q: 'How is this different from managed cloud?',
        a: 'Hosting and maintenance is for websites and smaller web apps. Managed cloud & support is for larger cloud set-ups with several services, databases and on-call needs.',
      },
    ],
    combo: {
      title: 'Hosting & maintenance + Search engine optimisation + Conversion optimisation',
      text: 'A healthy site, found in search and tested to turn visits into enquiries.',
    },
    related: [
      { engine: 'build', slug: 'website-development', text: 'Need a new site first? We build it, then look after it.' },
      { engine: 'grow', slug: 'seo', text: 'A fast, up-to-date site is the base for search rankings.' },
      { engine: 'scale', slug: 'managed-cloud-support', text: 'Outgrown simple hosting? Move up to full cloud support.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Customer data on the site? Add access reviews and audit evidence.' },
    ],
  },
}
