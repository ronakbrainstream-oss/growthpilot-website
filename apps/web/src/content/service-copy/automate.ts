import type { ServiceCopy } from './types'

/** Automate services — see types.ts for the copy rules. */
export const automateCopy: Record<string, ServiceCopy> = {
  'voice-ai-agents': {
    title: 'Voice AI agents that pick up every call and book the next step.',
    intro:
      'We build phone agents that answer in a natural voice, book appointments, take messages and pass callers to your team when a person is needed.',
    stats: [
      { value: '24/7', label: 'calls answered on your own number' },
      { value: 'Week 3', label: 'you call a working test line' },
      { value: 'Every call', label: 'recorded and transcribed for review' },
    ],
    answer:
      'A voice AI agent is software that answers or makes phone calls in a natural voice. It understands what the caller needs, answers from your approved information, books or logs the request and transfers to a person when the call needs one.',
    deliverables: {
      title: 'A phone agent built around how your calls really go.',
      intro: 'We start from your real calls, not a script library. You hear and approve every call flow before a customer does.',
      items: [
        { icon: 'phone', title: 'Inbound call answering', text: 'Picks up on your existing number or a new one, greets callers in your brand’s voice and finds out why they are calling.' },
        { icon: 'target', title: 'Call routing and triage', text: 'Sends each caller to the right team, branch or queue based on what they say, not a keypad menu.' },
        { icon: 'clipboard', title: 'Bookings and messages', text: 'Checks your calendar, books or moves appointments and sends a confirmation by SMS or WhatsApp.' },
        { icon: 'support', title: 'Warm transfer to a person', text: 'Hands the call to your staff with a short summary, so the caller never has to repeat themselves.' },
        { icon: 'search', title: 'Recordings and transcripts', text: 'Every call is recorded with notice, transcribed, summarised and saved to your CRM.' },
        { icon: 'rocket', title: 'Outbound reminder calls', text: 'Confirms appointments, chases missed payments or follows up enquiries from approved call lists.' },
      ],
    },
    useCases: {
      title: 'Calls a voice agent can take off your desk.',
      intro: 'Call types we often set up first. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['After-hours property enquiries', 'Viewing bookings by phone', 'Tenant repair requests'],
        healthcare: ['Appointment booking line', 'Reminder and confirmation calls', 'Clinic hours and directions'],
        ecommerce: ['Where-is-my-order calls', 'Return and exchange requests', 'Cash-on-delivery confirmations'],
        education: ['Admission enquiry line', 'Callbacks to new form fills', 'Fee reminder calls'],
        manufacturing: ['Dealer and distributor enquiries', 'Order status by phone', 'Service visit scheduling'],
        professional: ['New client intake calls', 'Consultation booking line', 'Overflow when staff are busy'],
      },
    },
    process: {
      title: 'From sample calls to a live phone line in 4–6 weeks.',
      intro: 'We listen to how your callers really talk first. You test the agent yourself on a private line before any customer hears it.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'Sample calls reviewed, call types and transfer rules mapped', icon: 'search', signOff: 'the call types and transfer rules' },
        { when: 'Weeks 2–4', title: 'Build', text: 'Voice, scripts, calendar and CRM connected; test line in week 3', icon: 'settings', signOff: 'the voice and every call flow' },
        { when: 'Weeks 5–6', title: 'Go live', text: 'Live on part of your call volume first, staff trained on transfers', icon: 'rocket', signOff: 'go-live on real calls' },
        { when: 'Month 2+', title: 'Improve', text: 'Weekly transcript reviews and new call types added', icon: 'trending', signOff: 'each new call type before it goes live' },
      ],
    },
    stack: ['OpenAI', 'Anthropic', 'ElevenLabs', 'Deepgram', 'Twilio', 'Vapi', 'Retell', 'Exotel', 'Google Calendar', 'Calendly', 'HubSpot', 'Zoho CRM'],
    cost: {
      drivers: [
        { title: 'Call volume', text: 'Minutes per month, inbound and outbound' },
        { title: 'Phone numbers', text: 'Countries, numbers and telephony provider' },
        { title: 'Languages', text: 'English, Hindi, Arabic and others your callers use' },
        { title: 'Integrations', text: 'Calendar, CRM, booking or order system' },
        { title: 'Call flows', text: 'How many call types, transfers and rules' },
      ],
      note: 'Telephony minutes, voice and AI model usage are billed at cost and shown separately, so you see exactly what goes to the providers.',
    },
    fit: {
      good: [
        'You miss calls after hours or at busy times',
        'Most calls are the same few questions or bookings',
        'Someone on your team can take transferred calls',
      ],
      notFit: [
        'A handful of calls a week → a voicemail-to-WhatsApp flow is enough',
        'Calls need clinical or legal judgement → keep a person on the line',
        'Your customers message rather than call → start with WhatsApp AI',
      ],
    },
    faq: [
      {
        q: 'Will callers know they are speaking to an AI?',
        a: 'Yes. We recommend the agent says so at the start of every call, and in some places it is required. Callers can ask for a person at any time.',
      },
      {
        q: 'Can it transfer the call to a person?',
        a: 'Yes. It transfers when the caller asks, when it is unsure, or when your rules say so, and gives your staff a short summary first.',
      },
      {
        q: 'Which languages and accents can it handle?',
        a: 'English, Hindi, Arabic and many other languages, including mixed speech such as Hinglish. We test with recordings of your real callers before launch.',
      },
      {
        q: 'Is it legal to record and transcribe calls?',
        a: 'Yes, with the right notice. The agent tells callers the call is recorded, and we set retention in line with UK GDPR, India’s DPDP Act or the UAE PDPL, depending on where you operate.',
      },
      {
        q: 'Can we keep our existing phone number?',
        a: 'Usually yes. We forward calls from your current number or port it to a provider such as Twilio, so customers dial the number they already know.',
      },
    ],
    combo: {
      title: 'Voice AI agents + WhatsApp AI chatbot + CRM automation',
      text: 'Calls, chats and follow-ups land in one CRM, built and run by one team.',
    },
    related: [
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Send the booking confirmation on WhatsApp right after the call.' },
      { engine: 'automate', slug: 'crm-automation', text: 'Every call summary becomes a CRM record with the next task set.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Watch call quality, transfers and costs once the line is live.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Connect the agent to booking or order systems with no ready-made plug-in.' },
    ],
  },

  'whatsapp-ai-chatbot': {
    title: 'Your verified WhatsApp number, answering customers day and night.',
    intro:
      'We set up the WhatsApp Business Platform for you and build an AI chatbot that answers questions, qualifies leads, books slots and hands chats to your team.',
    stats: [
      { value: '24/7', label: 'answers on your WhatsApp number' },
      { value: 'Week 2', label: 'you test a working demo on your phone' },
      { value: 'Every chat', label: 'logged for review in a shared inbox' },
    ],
    answer:
      'A WhatsApp AI chatbot is an assistant that runs on your official WhatsApp Business number. It answers from your approved information, asks qualifying questions, books or takes orders and passes the chat to a person when needed.',
    deliverables: {
      title: 'Everything to run sales and service on WhatsApp.',
      intro: 'We handle the Meta set-up, the chatbot and the hand-off to your team. You approve every message flow before customers see it.',
      items: [
        { icon: 'shield', title: 'Business verification and number', text: 'We register your number on the WhatsApp Business Platform, complete Meta verification and set your display name.' },
        { icon: 'support', title: 'AI replies from your content', text: 'Answers questions on prices, stock, hours and policies from the information you approve.' },
        { icon: 'target', title: 'Lead qualification', text: 'Asks about need, budget and timing in plain chat and tags each contact in your CRM.' },
        { icon: 'clipboard', title: 'Bookings, orders and payments', text: 'Books slots, checks order status and shares payment links without leaving WhatsApp.' },
        { icon: 'phone', title: 'Shared team inbox', text: 'Your staff take over any chat in a shared inbox, with the full history in front of them.' },
        { icon: 'chart', title: 'Approved templates and broadcasts', text: 'Reminders, follow-ups and opt-in campaigns using message templates Meta has approved.' },
      ],
    },
    useCases: {
      title: 'What customers ask your WhatsApp, by industry.',
      intro: 'Common first flows we build. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Portal lead replies on WhatsApp', 'Floor plans and price lists on request', 'Site visit booking with location pin'],
        healthcare: ['Book, move or cancel appointments', 'Report-ready alerts', 'Pre-visit instructions'],
        ecommerce: ['Order tracking in the chat', 'Abandoned cart reminders', 'Size and product questions'],
        education: ['Course and fee questions', 'Demo class booking', 'Admission document checklist'],
        manufacturing: ['Product catalogue on WhatsApp', 'Dealer order updates', 'Spare parts enquiries'],
        professional: ['Client onboarding checklist', 'Appointment booking and reminders', 'Document collection by chat'],
      },
    },
    process: {
      title: 'Live on WhatsApp in 3–5 weeks.',
      intro: 'Meta verification runs alongside the build, so you are not left waiting. You test the chatbot on your own phone in week 2.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'Top questions mapped, Meta Business account and number set up', icon: 'search', signOff: 'the question list and hand-off rules' },
        { when: 'Weeks 2–3', title: 'Build', text: 'Chat flows, CRM link and team inbox; demo in week 2', icon: 'settings', signOff: 'every flow and message template' },
        { when: 'Weeks 4–5', title: 'Go live', text: 'Number live, staff trained on the shared inbox', icon: 'rocket', signOff: 'go-live on real chats' },
        { when: 'Month 2+', title: 'Improve', text: 'Weekly chat reviews, new answers and templates', icon: 'trending', signOff: 'new flows before they go live' },
      ],
    },
    stack: ['WhatsApp Business Platform', 'Meta Business Manager', 'OpenAI', 'Anthropic', 'Twilio', '360dialog', 'Gupshup', 'n8n', 'HubSpot', 'Zoho CRM', 'Shopify', 'Razorpay'],
    cost: {
      drivers: [
        { title: 'Message volume', text: 'Chats and template messages per month' },
        { title: 'Flows', text: 'Answers only, or bookings, orders and payments too' },
        { title: 'Integrations', text: 'CRM, calendar, store, payment gateway' },
        { title: 'Languages', text: 'English, Hindi, Arabic and more' },
        { title: 'Team inbox', text: 'How many staff take over chats' },
      ],
      note: 'Meta’s WhatsApp message fees and AI model usage are billed at cost and shown separately, so you always see what goes to the platforms.',
    },
    fit: {
      good: [
        'Customers already message you on WhatsApp',
        'Your team answers the same questions all day',
        'You want leads, bookings or orders without a form',
      ],
      notFit: [
        'No opt-in from your contacts → build consent first',
        'You only want bulk promotions → Email & WhatsApp marketing',
        'You must keep chatting from the WhatsApp app → the platform needs its own number',
      ],
    },
    faq: [
      {
        q: 'Do we need the WhatsApp Business API?',
        a: 'Yes. An AI chatbot needs the WhatsApp Business Platform (the API), not the free Business app. We set it up through Meta or an approved provider, and the account stays in your name.',
      },
      {
        q: 'What does Meta charge per message?',
        a: 'Meta charges per message based on its type and the customer’s country, and replies inside a chat the customer started are often free. These fees are billed at cost and shown separately on your invoice.',
      },
      {
        q: 'Can we keep our current WhatsApp number?',
        a: 'Usually yes. The number moves from the WhatsApp app to the platform, so we plan the switch and back up your chats first. You can also start on a new number.',
      },
      {
        q: 'What happens when the chatbot cannot answer?',
        a: 'It says it does not know rather than guessing, and passes the chat to your team in the shared inbox with the full history.',
      },
      {
        q: 'Can we send promotions to our contacts?',
        a: 'Only to people who have opted in, using templates Meta approves. We set up opt-in capture and unsubscribe handling from the start.',
      },
    ],
    combo: {
      title: 'WhatsApp AI chatbot + CRM automation + Email & WhatsApp marketing',
      text: 'Chats become CRM records and follow-ups run on their own, from one team.',
    },
    related: [
      { engine: 'automate', slug: 'crm-automation', text: 'Every WhatsApp lead lands in your CRM, scored and assigned.' },
      { engine: 'grow', slug: 'email-whatsapp-marketing', text: 'Opt-in campaigns and follow-ups to the contacts your chatbot collects.' },
      { engine: 'automate', slug: 'voice-ai-agents', text: 'Phone callers get the same answers and bookings as WhatsApp.' },
      { engine: 'grow', slug: 'google-meta-ads', text: 'Click-to-WhatsApp ads send buyers straight into the chat.' },
    ],
  },

  'generative-ai-development': {
    title: 'Generative AI features built into the software you already run.',
    intro:
      'We add AI that drafts, summarises, extracts and classifies inside your product or internal tools, with your team reviewing what matters before it is used.',
    stats: [
      { value: 'Week 2', label: 'you try a working prototype' },
      { value: '4–8 wks', label: 'to a first feature in production' },
      { value: 'Zero', label: 'client data used to train models' },
    ],
    answer:
      'Generative AI development is building features that use large language models to create or process text, images or documents. Examples are drafting replies, summarising reports, pulling data from invoices and sorting tickets, inside software you already use.',
    deliverables: {
      title: 'AI features with one clear job each.',
      intro: 'Each feature does one task well, is tested against your real examples and keeps a person in the loop where mistakes would cost.',
      items: [
        { icon: 'clipboard', title: 'Drafting and writing', text: 'Proposals, product descriptions, replies and reports drafted in your tone for your team to edit.' },
        { icon: 'search', title: 'Document extraction', text: 'Pulls fields from invoices, forms, contracts and PDFs into structured data your systems can use.' },
        { icon: 'blocks', title: 'Summaries and classification', text: 'Summarises long threads and sorts tickets, emails or leads into the categories you define.' },
        { icon: 'code', title: 'In-product features', text: 'AI built into your web app, portal or mobile app through a clean API, with fallbacks when a model is slow.' },
        { icon: 'chart', title: 'Evaluation sets', text: 'A test set built from your examples, so every prompt or model change is checked before release.' },
        { icon: 'shield', title: 'Review and safety rules', text: 'Human review steps, content filters and limits on what the model may see or produce.' },
      ],
    },
    useCases: {
      title: 'Where generative AI fits in your work.',
      intro: 'Features we often build first. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Listing descriptions from specs', 'Lease and contract summaries', 'Buyer email drafts'],
        healthcare: ['Referral letter drafts', 'Discharge summary drafts for review', 'Insurance form extraction'],
        ecommerce: ['Product copy across the catalogue', 'Review and feedback tagging', 'Support reply drafts'],
        education: ['Quiz and worksheet drafts', 'Assignment feedback drafts', 'Course content summaries'],
        manufacturing: ['RFQ data extraction', 'Technical datasheet translation', 'Quality report summaries'],
        professional: ['Contract clause extraction', 'Meeting notes and actions', 'Proposal first drafts'],
      },
    },
    process: {
      title: 'From idea to a feature in production in 4–8 weeks.',
      intro: 'We prove the idea on your own examples first. If the prototype is not good enough, we tell you before you spend more.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'Pick the task, collect real examples, agree what good looks like', icon: 'search', signOff: 'the task and the quality bar' },
        { when: 'Weeks 2–5', title: 'Build', text: 'Prototype in week 2, then prompts, evaluations and integration', icon: 'settings', signOff: 'the evaluation results' },
        { when: 'Weeks 6–8', title: 'Go live', text: 'Released to your users with review steps and logging', icon: 'rocket', signOff: 'release to real users' },
        { when: 'Month 3+', title: 'Improve', text: 'Output reviews, model updates and cost tuning', icon: 'trending', signOff: 'each model or prompt change' },
      ],
    },
    stack: ['OpenAI', 'Anthropic', 'Gemini', 'Azure OpenAI', 'AWS Bedrock', 'Mistral', 'LangChain', 'Vercel AI SDK', 'Python', 'Next.js', 'pgvector', 'Langfuse'],
    cost: {
      drivers: [
        { title: 'Task complexity', text: 'Drafting, extraction or multi-step reasoning' },
        { title: 'Data preparation', text: 'How clean and available your examples are' },
        { title: 'Integration', text: 'Where the feature lives: app, portal or internal tool' },
        { title: 'Review steps', text: 'Human approval and audit needs' },
        { title: 'Usage', text: 'Requests per month and model choice' },
      ],
      note: 'AI model usage is billed at cost and shown separately. We size the model to the task, so you do not pay top-tier prices for simple jobs.',
    },
    fit: {
      good: [
        'Your team repeats a text or document task every day',
        'You have real examples of what good output looks like',
        'Someone can review outputs during the first weeks',
      ],
      notFit: [
        'You need answers from a large document library → Enterprise knowledge (RAG)',
        'The task needs exact, rule-based results → plain code or workflow automation',
        'No clear task yet → start with AI strategy & readiness',
      ],
    },
    faq: [
      {
        q: 'Which AI model will you use?',
        a: 'The one that does your task best at a sensible cost, often from OpenAI, Anthropic or Google. We test more than one on your examples and keep the model swappable.',
      },
      {
        q: 'Can our data stay in our region?',
        a: 'Often yes. Many models are available through Azure or AWS in UK, EU, Indian or UAE regions. We confirm the options for your task before the build starts.',
      },
      {
        q: 'Will our data be used to train the model?',
        a: 'No. We use business API terms under which your inputs are not used for training, and we sign an NDA before you share anything.',
      },
      {
        q: 'How do you know the output is good enough?',
        a: 'We build a test set from your real examples and check every version against it. You see the results and decide whether it is ready.',
      },
      {
        q: 'What if the AI gets something wrong?',
        a: 'Where a mistake matters, a person reviews the output before it is used. Every request and response is logged, so problems can be traced and fixed.',
      },
    ],
    combo: {
      title: 'Generative AI development + Enterprise knowledge (RAG) + AI governance & AgentOps',
      text: 'New AI features, grounded in your documents and monitored after launch, from one team.',
    },
    related: [
      { engine: 'automate', slug: 'enterprise-knowledge-rag', text: 'Ground the feature in your own documents, with sources.' },
      { engine: 'build', slug: 'web-application-development', text: 'Put the feature inside a portal or app your users already open.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Track quality, cost and usage once the feature is live.' },
      { engine: 'automate', slug: 'workflow-automation', text: 'Trigger AI steps from the tools where the work already happens.' },
    ],
  },

  'enterprise-knowledge-rag': {
    title: 'Ask your documents a question. Get an answer with its source.',
    intro:
      'We build a search assistant that reads your policies, manuals and files, answers staff questions in plain English and links to the exact page it used.',
    stats: [
      { value: 'Every answer', label: 'linked to the document it came from' },
      { value: 'Week 3', label: 'you test it on your own documents' },
      { value: 'Your access rules', label: 'respected on every search' },
    ],
    answer:
      'Enterprise knowledge (RAG) is an AI assistant that searches your own documents before it answers. It finds the relevant passages, writes a short answer and shows the sources, and only uses files the person asking is allowed to see.',
    deliverables: {
      title: 'A search assistant your team can check.',
      intro: 'Built on your files, limited to what each person may see, and honest when the answer is not there.',
      items: [
        { icon: 'blocks', title: 'Document ingestion', text: 'Connects to SharePoint, Google Drive, Confluence, Notion or file shares and keeps the index up to date.' },
        { icon: 'shield', title: 'Permission-aware search', text: 'Each user only gets answers from documents they already have access to.' },
        { icon: 'search', title: 'Answers with sources', text: 'Short answers that link to the document, page or section used, so anyone can check.' },
        { icon: 'support', title: '“I don’t know” built in', text: 'When the documents do not cover a question, it says so and points to who can help.' },
        { icon: 'code', title: 'Where your team works', text: 'Use it in Microsoft Teams, Slack, your intranet or a simple web app.' },
        { icon: 'chart', title: 'Usage and gap reports', text: 'See what people ask, which answers were flagged and which topics your documents are missing.' },
      ],
    },
    useCases: {
      title: 'Questions your documents should already answer.',
      intro: 'Knowledge assistants we often build first. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Lease terms lookup', 'Building and compliance file search', 'Project FAQ for the sales team'],
        healthcare: ['Clinical protocol lookup for staff', 'Policy and SOP questions', 'Insurance and billing rules'],
        ecommerce: ['Supplier and product spec search', 'Returns policy for support staff', 'Seller onboarding guide Q&A'],
        education: ['Faculty handbook questions', 'Curriculum and syllabus search', 'Student policy lookup'],
        manufacturing: ['Machine manuals on the shop floor', 'Quality and ISO procedure search', 'Past RFQ and spec lookup'],
        professional: ['Precedent and template search', 'Internal policy Q&A', 'Past proposal and bid lookup'],
      },
    },
    process: {
      title: 'Your documents, searchable with sources, in 4–6 weeks.',
      intro: 'We start with one team and one document set, check the answers are right, then widen access.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'Document set, first users and access rules agreed', icon: 'search', signOff: 'the sources and who can see what' },
        { when: 'Weeks 2–4', title: 'Build', text: 'Ingestion, search and answer testing; trial in week 3', icon: 'settings', signOff: 'the answer test results' },
        { when: 'Weeks 5–6', title: 'Go live', text: 'Rolled out to the first team with feedback buttons', icon: 'rocket', signOff: 'rollout to the first team' },
        { when: 'Month 2+', title: 'Improve', text: 'Content gaps filled, new sources and teams added', icon: 'trending', signOff: 'each new source and team' },
      ],
    },
    stack: ['OpenAI', 'Anthropic', 'Azure OpenAI', 'LangChain', 'LlamaIndex', 'pgvector', 'Pinecone', 'Elasticsearch', 'Microsoft Graph', 'SharePoint', 'Confluence', 'Langfuse'],
    cost: {
      drivers: [
        { title: 'Document volume', text: 'Number of files, pages and formats' },
        { title: 'Sources', text: 'How many systems we connect to' },
        { title: 'Permissions', text: 'Simple shared access or per-user rules' },
        { title: 'Where it runs', text: 'Teams, Slack, intranet or a web app' },
        { title: 'Hosting', text: 'Our cloud, yours, or a private deployment' },
      ],
      note: 'AI model, embedding and vector database usage is billed at cost and shown separately. Everything can run in your own cloud account.',
    },
    fit: {
      good: [
        'Staff lose time hunting through shared drives',
        'The answers exist in documents, but people still ask colleagues',
        'Your documents are mostly current and someone owns them',
      ],
      notFit: [
        'Documents are badly out of date → a content clean-up comes first',
        'You need live figures, not documents → BI & analytics dashboards',
        'Customers, not staff, are the main users → a customer-facing AI agent',
      ],
    },
    faq: [
      {
        q: 'What is RAG, in plain terms?',
        a: 'Retrieval-augmented generation. Before answering, the AI searches your documents and only uses what it finds, so answers come from your content, not the model’s general knowledge.',
      },
      {
        q: 'Can staff see documents they are not allowed to?',
        a: 'No. Search follows the access rules in your existing systems, such as SharePoint or Google Drive, so each person only gets answers from files they can already open.',
      },
      {
        q: 'What happens when the answer is not in our documents?',
        a: 'It says it does not know rather than guessing, and points to the right person or team. Those questions appear in a gap report so you can add the missing content.',
      },
      {
        q: 'Which file types can it read?',
        a: 'PDFs, Word, Excel, PowerPoint, web pages, wikis and most text formats. Scanned documents need text recognition first, which we can add.',
      },
      {
        q: 'Where is our data stored?',
        a: 'In a region you choose, and it can run inside your own cloud account. Your documents are never used to train AI models, and we sign an NDA before we see them.',
      },
    ],
    combo: {
      title: 'Enterprise knowledge (RAG) + Data engineering + AI governance & AgentOps',
      text: 'Clean sources in, checkable answers out, watched after launch by one team.',
    },
    related: [
      { engine: 'scale', slug: 'data-engineering', text: 'Clean, connected sources make every answer easier to trust.' },
      { engine: 'automate', slug: 'ai-agent-development', text: 'Let an agent act on what your documents say, not just quote them.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Log every question and answer, and spot gaps and drift.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Access controls and audit evidence for sensitive document sets.' },
    ],
  },

  'multi-agent-systems': {
    title: 'AI agents that split a complex job and pass work to each other.',
    intro:
      'For processes too long for one agent: we design a team of agents, each with one job, that hand work on and stop for a person at the points you choose.',
    stats: [
      { value: 'Week 4', label: 'you watch a first full run' },
      { value: 'Every step', label: 'traced and replayable' },
      { value: 'Your rules', label: 'decide which steps need a person' },
    ],
    answer:
      'A multi-agent system is a set of AI agents that each handle one part of a larger process, such as intake, research, checking and drafting, and pass work between them under a controller. People approve key steps, and every action is logged.',
    deliverables: {
      title: 'A team of agents, designed like a team of people.',
      intro: 'Each agent has one role, limited tools and clear rules for when to hand over, to another agent or to a person.',
      items: [
        { icon: 'blocks', title: 'Process and role design', text: 'We map your process and split it into agent roles with clear inputs, outputs and limits.' },
        { icon: 'code', title: 'Orchestration', text: 'A controller that routes work between agents, retries failures and keeps track of long tasks.' },
        { icon: 'clipboard', title: 'Tool access', text: 'Each agent gets only the systems it needs: CRM, ERP, email, documents or internal APIs.' },
        { icon: 'support', title: 'Human approval points', text: 'The system pauses for sign-off before anything that spends money, contacts customers or changes records.' },
        { icon: 'search', title: 'Tracing and replay', text: 'Every step, decision and tool call is recorded, so you can see why a result came out the way it did.' },
        { icon: 'rocket', title: 'Runbook and handover', text: 'A written runbook covering how it works, how to pause it and what to do when something fails.' },
      ],
    },
    useCases: {
      title: 'Processes with too many steps for one agent.',
      intro: 'Multi-step work we split across agents. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Lead to viewing to offer pipeline', 'Tenant onboarding and checks', 'Market report research and drafts'],
        healthcare: ['Referral intake and triage prep', 'Prior authorisation paperwork', 'Claims checking and follow-up'],
        ecommerce: ['Supplier onboarding and checks', 'Returns triage and refunds', 'Catalogue enrichment at scale'],
        education: ['Application review and shortlisting', 'Course content build and checks', 'Student support routing'],
        manufacturing: ['RFQ to quote with cost checks', 'Supplier risk monitoring', 'Order exception handling'],
        professional: ['Due diligence document review', 'Proposal research and drafting', 'Client onboarding and KYC checks'],
      },
    },
    process: {
      title: 'From process map to a supervised agent team in 8–12 weeks.',
      intro: 'We build one path end to end before adding more. Agents run in shadow mode beside your team until you trust them.',
      steps: [
        { when: 'Weeks 1–2', title: 'Discover', text: 'Process, roles, tools and approval points mapped', icon: 'search', signOff: 'the agent roles and approval points' },
        { when: 'Weeks 3–8', title: 'Build', text: 'Agents, orchestration and tracing; first full run in week 4', icon: 'settings', signOff: 'the shadow-mode results' },
        { when: 'Weeks 9–12', title: 'Go live', text: 'Live on real work with approvals on, team trained', icon: 'rocket', signOff: 'each step that runs without approval' },
        { when: 'Month 4+', title: 'Improve', text: 'Trace reviews, new roles and cost tuning', icon: 'trending', signOff: 'each new agent role' },
      ],
    },
    stack: ['LangGraph', 'OpenAI Agents SDK', 'Claude Agent SDK', 'CrewAI', 'Model Context Protocol', 'OpenAI', 'Anthropic', 'Gemini', 'Temporal', 'PostgreSQL', 'Langfuse', 'AWS'],
    cost: {
      drivers: [
        { title: 'Process length', text: 'Number of steps and agent roles' },
        { title: 'Systems', text: 'How many tools and APIs the agents use' },
        { title: 'Approval design', text: 'Where people sign off, and how' },
        { title: 'Volume', text: 'Runs per day and the size of each task' },
        { title: 'Hosting and security', text: 'Your cloud, access rules and audit needs' },
      ],
      note: 'AI model usage grows with the number of agents and steps, so we estimate it per run and bill it at cost, shown separately.',
    },
    fit: {
      good: [
        'A long process that crosses several systems',
        'Clear rules for what good work looks like at each step',
        'An owner who can review agent runs in the first weeks',
      ],
      notFit: [
        'One task on one channel → a single AI agent is simpler',
        'Fixed steps with no judgement → workflow automation costs less',
        'You need it live this month → start with one agent and grow',
      ],
    },
    faq: [
      {
        q: 'Why several agents instead of one?',
        a: 'Long processes are more reliable when each agent has one job, a small set of tools and a clear hand-over. It is easier to test, fix and improve one role at a time.',
      },
      {
        q: 'Can agents take actions without anyone checking?',
        a: 'Only where you allow it. By default the system stops for approval before it spends money, contacts customers or changes important records.',
      },
      {
        q: 'How do we see what the agents did?',
        a: 'Every run is traced step by step: what each agent saw, decided and did. You can replay any run and see where it went wrong.',
      },
      {
        q: 'What happens if one agent fails?',
        a: 'The controller retries, routes around the problem or stops and alerts a person. The runbook explains how to pause the whole system safely.',
      },
      {
        q: 'Are we locked into one AI provider or framework?',
        a: 'No. We use open frameworks such as LangGraph, keep models swappable, and you own the code and accounts.',
      },
    ],
    combo: {
      title: 'Multi-agent systems + AI governance & AgentOps + API & systems integration',
      text: 'Agents connected to your systems and monitored in production, by one team.',
    },
    related: [
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Evaluations, monitoring and cost limits for agents in production.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Give agents safe, limited access to the systems they need.' },
      { engine: 'automate', slug: 'enterprise-knowledge-rag', text: 'A shared knowledge base every agent can search, with sources.' },
      { engine: 'automate', slug: 'ai-strategy-readiness', text: 'Check the process is ready before you build a team of agents.' },
    ],
  },

  'workflow-automation': {
    title: 'Workflows in n8n or Make that move data between your tools for you.',
    intro:
      'We connect your forms, sheets, CRM, accounts and inbox so routine data moves on its own, with alerts when something fails and notes your team can follow.',
    stats: [
      { value: 'Week 2', label: 'your first workflow runs on real data' },
      { value: 'Every workflow', label: 'documented in plain English' },
      { value: 'Your account', label: 'workflows built and kept in your name' },
    ],
    answer:
      'Workflow automation connects the apps your business already uses so that data and tasks move between them without copy-paste. We build it in tools such as n8n, Make or Zapier, with error alerts, run logs and notes your team can follow.',
    deliverables: {
      title: 'Workflows that run quietly and tell you when they don’t.',
      intro: 'We automate the steps, not the judgement. Anything that needs a decision still goes to a person.',
      items: [
        { icon: 'search', title: 'Process mapping', text: 'We list your repeated tasks, pick the ones worth automating and write down each trigger and step.' },
        { icon: 'blocks', title: 'App connections', text: 'Forms, Google Sheets, Gmail, Outlook, Slack, Shopify, Xero, Tally, Zoho and hundreds more.' },
        { icon: 'code', title: 'Custom steps and APIs', text: 'Webhooks, scripts and API calls for systems without a ready-made connector.' },
        { icon: 'support', title: 'Optional AI steps', text: 'Sort emails, read attachments or draft replies, with a person approving before anything is sent.' },
        { icon: 'shield', title: 'Error handling and alerts', text: 'Retries, failure alerts by email or Slack, and a log of every run.' },
        { icon: 'clipboard', title: 'Docs and handover', text: 'A plain-English guide to every workflow and a short training session for whoever owns it.' },
      ],
    },
    useCases: {
      title: 'Copy-paste jobs we automate first.',
      intro: 'Typical first workflows. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Portal leads into the CRM', 'Viewing reminders to buyers', 'Rent reminders and receipts'],
        healthcare: ['Form bookings into the calendar', 'Lab results to the patient file', 'Daily appointment summary'],
        ecommerce: ['Orders into accounting', 'Low-stock alerts to purchasing', 'Review requests after delivery'],
        education: ['Enquiry form to counsellor', 'Fee receipts and reminders', 'Attendance reports to parents'],
        manufacturing: ['Purchase orders into the ERP', 'Dispatch updates to customers', 'Daily production report'],
        professional: ['Invoices and payment chasers', 'New client folder set-up', 'Timesheet reminders and reports'],
      },
    },
    process: {
      title: 'First workflows live in 1–3 weeks.',
      intro: 'We start with the job that wastes the most time, ship it, then move to the next. You see each workflow running before we hand it over.',
      steps: [
        { when: 'Days 1–3', title: 'Discover', text: 'Tasks listed, first workflows picked, app access checked', icon: 'search', signOff: 'the workflow list' },
        { when: 'Weeks 1–2', title: 'Build', text: 'Built and tested on real data, error alerts added', icon: 'settings', signOff: 'each workflow on real data' },
        { when: 'Week 3', title: 'Go live', text: 'Switched on, owner trained, docs handed over', icon: 'rocket', signOff: 'go-live and handover' },
        { when: 'Month 2+', title: 'Improve', text: 'Runs monitored, edge cases fixed, next workflows added', icon: 'trending', signOff: 'each new workflow' },
      ],
    },
    stack: ['n8n', 'Make', 'Zapier', 'Power Automate', 'Google Workspace', 'Microsoft 365', 'Slack', 'Airtable', 'Shopify', 'Xero', 'Zoho', 'OpenAI'],
    cost: {
      drivers: [
        { title: 'Number of workflows', text: 'How many processes we automate' },
        { title: 'Apps involved', text: 'Ready-made connectors or custom APIs' },
        { title: 'Logic', text: 'Simple steps, or branches, approvals and AI' },
        { title: 'Run volume', text: 'How often workflows run each month' },
        { title: 'Hosting', text: 'n8n cloud, Make, or self-hosted on your server' },
      ],
      note: 'Subscriptions for n8n, Make or Zapier are in your name and paid directly or at cost. Self-hosted n8n can avoid per-run fees.',
    },
    fit: {
      good: [
        'People copy data between the same apps every day',
        'Your tools have APIs or ready-made connectors',
        'The steps are the same each time',
      ],
      notFit: [
        'Every case needs judgement → an AI agent with human review',
        'Your core system is old with no API → API & systems integration first',
        'You want one large custom platform → custom software development',
      ],
    },
    faq: [
      {
        q: 'n8n, Make or Zapier: which should we use?',
        a: 'Zapier is the simplest, Make handles more complex logic at a lower cost, and n8n can be self-hosted for full control of your data. We recommend one after seeing your apps and volumes.',
      },
      {
        q: 'Who owns the workflows?',
        a: 'You do. They are built in your own account and documented, and your team can edit them later.',
      },
      {
        q: 'What happens if a workflow breaks?',
        a: 'It retries, then alerts the owner by email or Slack with the error. Every run is logged, so we can see exactly where it stopped.',
      },
      {
        q: 'Can it work with our old or in-house software?',
        a: 'Often yes, through an API, a database connection or scheduled file exports. If there is no way in at all, we tell you on the first call.',
      },
      {
        q: 'Can AI be part of a workflow?',
        a: 'Yes, for steps like sorting emails or reading invoices. A person approves anything that goes to a customer or moves money.',
      },
    ],
    combo: {
      title: 'Workflow automation + CRM automation + AI agent development',
      text: 'Data moves on its own, the pipeline stays clean and an agent handles the replies.',
    },
    related: [
      { engine: 'automate', slug: 'crm-automation', text: 'Turn the data your workflows collect into a clean sales pipeline.' },
      { engine: 'scale', slug: 'api-systems-integration', text: 'Custom connections for systems no off-the-shelf tool supports.' },
      { engine: 'automate', slug: 'ai-agent-development', text: 'Add an agent where a step needs reading and judgement.' },
      { engine: 'scale', slug: 'bi-analytics-dashboards', text: 'Report on the data that now flows into one place.' },
    ],
  },

  'crm-automation': {
    title: 'Lead scoring, routing and follow-ups that run inside your CRM.',
    intro:
      'We set up rules in HubSpot, Zoho, Salesforce or Pipedrive so every lead is captured, scored, assigned to the right person and followed up, and your pipeline stays clean.',
    stats: [
      { value: 'Week 2', label: 'first rules live in your CRM' },
      { value: 'Every lead', label: 'captured, from every source you name' },
      { value: 'One', label: 'pipeline view the whole team works from' },
    ],
    answer:
      'CRM automation is setting up rules inside your CRM so that leads are captured, scored, assigned and followed up without manual work. It also keeps records clean, so sales reports show what is really happening in your pipeline.',
    deliverables: {
      title: 'Your CRM, doing the admin your sales team skips.',
      intro: 'We work in the CRM you already pay for. Sales still owns every conversation and every decision on a deal.',
      items: [
        { icon: 'blocks', title: 'Lead capture from every source', text: 'Website forms, ads, WhatsApp, portals and calls all create records in one place.' },
        { icon: 'target', title: 'Lead scoring', text: 'Points for fit and intent, agreed with your sales team, so the best leads get called first.' },
        { icon: 'support', title: 'Routing and assignment', text: 'Leads go to the right person by region, product or workload, with alerts when one is left untouched.' },
        { icon: 'clipboard', title: 'Follow-up sequences', text: 'Emails, WhatsApp messages and task reminders that stop as soon as the lead replies.' },
        { icon: 'shield', title: 'Data clean-up', text: 'Duplicates merged, fields standardised and required fields set, so records stay usable.' },
        { icon: 'chart', title: 'Pipeline reports', text: 'Dashboards for lead sources, stage movement and deals stuck too long.' },
      ],
    },
    useCases: {
      title: 'CRM rules that fit how your industry sells.',
      intro: 'Common automations we set up. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Portal lead assignment by area', 'Viewing follow-up sequences', 'Stale lead re-engagement'],
        healthcare: ['Enquiry to booked consultation', 'Treatment plan follow-ups', 'Patient reactivation reminders'],
        ecommerce: ['Wholesale lead scoring', 'Repeat buyer segments', 'High-value cart alerts to sales'],
        education: ['Enquiry to counselling pipeline', 'Application stage reminders', 'Lead reports by intake'],
        manufacturing: ['RFQ pipeline by region', 'Distributor lead routing', 'Quote follow-up reminders'],
        professional: ['Referral tracking', 'Proposal follow-up sequences', 'Renewal reminders'],
      },
    },
    process: {
      title: 'A clean, automated pipeline in 2–4 weeks.',
      intro: 'We audit what is in your CRM today before adding anything new. Your sales team agrees the rules before they switch on.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'CRM audit, lead sources listed, scoring rules agreed', icon: 'search', signOff: 'the scoring and routing rules' },
        { when: 'Weeks 2–3', title: 'Build', text: 'Capture, routing, sequences and clean-up; first rules live in week 2', icon: 'settings', signOff: 'every sequence before it sends' },
        { when: 'Week 4', title: 'Go live', text: 'All rules on, sales team trained, reports set up', icon: 'rocket', signOff: 'go-live on new leads' },
        { when: 'Month 2+', title: 'Improve', text: 'Scoring checked against closed deals and adjusted', icon: 'trending', signOff: 'each rule change' },
      ],
    },
    stack: ['HubSpot', 'Zoho CRM', 'Salesforce', 'Pipedrive', 'Freshsales', 'LeadSquared', 'n8n', 'Make', 'Zapier', 'WhatsApp Business Platform', 'Google Ads', 'Meta Lead Ads'],
    cost: {
      drivers: [
        { title: 'CRM and plan', text: 'What your CRM edition allows natively' },
        { title: 'Lead sources', text: 'How many forms, ads and portals to connect' },
        { title: 'Rules', text: 'Scoring, routing and sequence complexity' },
        { title: 'Data clean-up', text: 'Size and state of your current records' },
        { title: 'Team size', text: 'Users, teams and regions to route between' },
      ],
      note: 'CRM licences stay in your name. If a rule needs a higher CRM plan or a paid connector, we tell you before we build it.',
    },
    fit: {
      good: [
        'Leads arrive from several places and some get missed',
        'Sales reps follow up when they remember to',
        'You already use a CRM, or are ready to pick one',
      ],
      notFit: [
        'No CRM and no plan to adopt one → start with ERP & CRM solutions',
        'A handful of leads a month → a shared inbox may be enough',
        'Your sales process changes every week → agree the process first',
      ],
    },
    faq: [
      {
        q: 'Which CRMs do you work with?',
        a: 'Mostly HubSpot, Zoho, Salesforce and Pipedrive, plus Freshsales and LeadSquared. We work inside the CRM you have rather than moving you to a new one.',
      },
      {
        q: 'Do we need a more expensive CRM plan?',
        a: 'Sometimes. Some features, such as advanced workflows, sit on higher plans. We check your plan first and suggest a workaround with n8n or Make where that costs less.',
      },
      {
        q: 'Will automated follow-ups annoy our leads?',
        a: 'Not if they are set up well. Sequences stop the moment someone replies, respect opt-outs and are approved by your team before they send.',
      },
      {
        q: 'Can you clean up our existing CRM data?',
        a: 'Yes. We merge duplicates, fix fields and archive dead records, and we back up everything before we change anything.',
      },
      {
        q: 'How does lead scoring work?',
        a: 'Leads get points for fit, such as company size or budget, and for actions, such as visits or replies. We agree the rules with your sales team and check them against deals you have closed.',
      },
    ],
    combo: {
      title: 'CRM automation + WhatsApp AI chatbot + Performance marketing',
      text: 'Ads bring the leads, WhatsApp qualifies them and your CRM follows up, all run by one team.',
    },
    related: [
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Qualify leads in the chat before they reach your CRM.' },
      { engine: 'grow', slug: 'performance-marketing', text: 'See which campaigns bring leads that turn into deals.' },
      { engine: 'build', slug: 'erp-crm-solutions', text: 'When the CRM itself needs set-up, migration or custom fields.' },
      { engine: 'automate', slug: 'workflow-automation', text: 'Connect the CRM to accounts, operations and the rest of your tools.' },
    ],
  },

  'ai-strategy-readiness': {
    title: 'Find where AI pays back first in your business, before you build.',
    intro:
      'In one or two weeks we review your processes, data and systems, rank the AI use cases worth doing and give you a plan with costs, risks and a first step.',
    stats: [
      { value: '1–2 wks', label: 'from kick-off to your report' },
      { value: 'Fixed fee', label: 'agreed before we start' },
      { value: 'No obligation', label: 'to build with us afterwards' },
    ],
    answer:
      'An AI strategy and readiness review looks at how your business works today and finds the few places where AI would make a real difference. It checks whether your data and systems are ready and gives you a ranked roadmap with costs and risks.',
    deliverables: {
      title: 'A plan you can act on, not a slide deck.',
      intro: 'Every recommendation is tied to a process, a cost and an owner. Where AI is the wrong answer, we say so.',
      items: [
        { icon: 'search', title: 'Use-case map', text: 'Every candidate use case listed by team, with what it would change and who would use it.' },
        { icon: 'chart', title: 'Data readiness check', text: 'Where your data lives, how clean it is and what must be fixed before AI can use it.' },
        { icon: 'target', title: 'Business case', text: 'Effort, running cost and expected benefit for the top use cases, with every assumption written down.' },
        { icon: 'shield', title: 'Risk and compliance view', text: 'Privacy, security and regulatory points to handle, including UK GDPR, the DPDP Act or UAE PDPL.' },
        { icon: 'rocket', title: 'Roadmap', text: 'A sequenced plan: quick wins first, bigger builds later, with what each step needs.' },
        { icon: 'support', title: 'Leadership workshop', text: 'A working session to agree priorities, owners and the first project.' },
      ],
    },
    useCases: {
      title: 'Where readiness reviews often start.',
      intro: 'Areas we typically look at first. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Lead handling and follow-up', 'Listing and document workload', 'Tenant service requests'],
        healthcare: ['Front desk and booking load', 'Clinical admin and notes', 'Patient data readiness'],
        ecommerce: ['Customer service volume', 'Catalogue and content work', 'Demand and stock planning data'],
        education: ['Admissions funnel review', 'Teaching content workload', 'Student support questions'],
        manufacturing: ['Quoting and RFQ handling', 'Quality and maintenance data', 'Sales and distributor admin'],
        professional: ['Document-heavy workflows', 'Time spent on research', 'Client intake and billing'],
      },
    },
    process: {
      title: 'From kick-off to a costed roadmap in 1–2 weeks.',
      intro: 'Short interviews, a look at your systems and data, then a written report and a workshop. It needs little of your team’s time.',
      steps: [
        { when: 'Days 1–2', title: 'Discover', text: 'Kick-off and interviews with team leads', icon: 'search', signOff: 'the teams and processes in scope' },
        { when: 'Days 3–7', title: 'Review', text: 'Process, data and systems review, use cases ranked', icon: 'settings', signOff: 'the long list of use cases' },
        { when: 'Week 2', title: 'Report', text: 'Report, business case and roadmap workshop', icon: 'rocket', signOff: 'the roadmap and first project' },
        { when: 'Week 3+', title: 'Act', text: 'We build the first project, or hand it to your team', icon: 'trending', signOff: 'the scope of the first build' },
      ],
    },
    stack: ['Miro', 'Notion', 'Google Workspace', 'Microsoft 365', 'Microsoft Copilot', 'Power BI', 'Looker Studio', 'OpenAI', 'Anthropic', 'Gemini', 'n8n', 'Make'],
    cost: {
      drivers: [
        { title: 'Scope', text: 'One team, one site or the whole business' },
        { title: 'Interviews', text: 'How many people and teams we speak to' },
        { title: 'Systems', text: 'How many tools and data sources we review' },
        { title: 'Business case depth', text: 'Rough sizing or detailed cost modelling' },
        { title: 'Workshop', text: 'Remote or on-site, and who attends' },
      ],
      note: 'Fixed fee, agreed before we start. If you then build with us, the review feeds straight into the project scope.',
    },
    fit: {
      good: [
        'Leaders want AI but cannot agree where to start',
        'Several teams are trying AI tools on their own',
        'You need a costed plan for the board or investors',
      ],
      notFit: [
        'You already know the use case → go straight to a build',
        'You want a tool list, not a plan → a free call will do',
        'Nobody can give time to interviews → wait until someone can',
      ],
    },
    faq: [
      {
        q: 'What do we get at the end?',
        a: 'A written report with your use-case map, data readiness findings, a business case for the top ideas and a roadmap, plus a workshop to agree the first step.',
      },
      {
        q: 'How much of our team’s time does it take?',
        a: 'Usually a short interview with each team lead and access to a few systems. Most of the work happens on our side.',
      },
      {
        q: 'Will you just recommend building with you?',
        a: 'No. Some ideas are best done with a ready-made tool and some are not worth doing yet. There is no obligation to build with us.',
      },
      {
        q: 'Do you need access to our data?',
        a: 'Only enough to judge its quality, usually samples or read-only access. We sign an NDA first and never use your data to train AI models.',
      },
      {
        q: 'Does it cover AI regulation?',
        a: 'Yes, at a practical level. We flag what UK GDPR, India’s DPDP Act, the UAE PDPL and, if you sell into Europe, the EU AI Act mean for each use case.',
      },
    ],
    combo: {
      title: 'AI strategy & readiness + AI agent development + Data engineering',
      text: 'Know what to build, fix the data it needs and build it, with one team.',
    },
    related: [
      { engine: 'automate', slug: 'ai-agent-development', text: 'Build the first use case the roadmap picks.' },
      { engine: 'scale', slug: 'data-engineering', text: 'Fix the data gaps the readiness check finds.' },
      { engine: 'automate', slug: 'ai-governance-agentops', text: 'Set policies and monitoring before AI goes live.' },
      { engine: 'automate', slug: 'workflow-automation', text: 'Quick wins that need no AI at all.' },
    ],
  },

  'ai-governance-agentops': {
    title: 'Know what your live AI is doing, what it costs and who signed it off.',
    intro:
      'We set up evaluations, monitoring, audit trails, cost limits and clear policies for the AI agents and features you already run, whoever built them.',
    stats: [
      { value: 'Week 2', label: 'your first monitoring dashboard is live' },
      { value: 'Every run', label: 'logged and searchable' },
      { value: 'Spend limits', label: 'set per agent and per team' },
    ],
    answer:
      'AI governance and AgentOps is how you run AI safely after launch. It covers tests that check quality before changes go live, monitoring and logs of what the AI does, cost controls, and written policies on who may build, approve and use AI.',
    deliverables: {
      title: 'The controls live AI needs.',
      intro: 'We work with what you already run, whether we built it or not. You get visibility first, then rules.',
      items: [
        { icon: 'target', title: 'Evaluations', text: 'Test sets from your real cases, run on every prompt or model change before release.' },
        { icon: 'chart', title: 'Monitoring dashboard', text: 'Quality flags, errors, response times and hand-offs to people, in one view.' },
        { icon: 'search', title: 'Audit trails', text: 'Every input, output and tool call logged with what triggered it, kept as long as your policy says.' },
        { icon: 'clipboard', title: 'Cost controls', text: 'Spend per agent, team and model, with budgets, alerts and caching to cut waste.' },
        { icon: 'shield', title: 'Guardrails', text: 'Input and output filters, limits on tools and data, and approval steps for risky actions.' },
        { icon: 'blocks', title: 'Policy pack', text: 'Acceptable-use policy, AI register, roles and an incident plan, written for a business your size.' },
      ],
    },
    useCases: {
      title: 'Live AI that needs watching, by industry.',
      intro: 'Systems we often bring under control. Pick your industry to see the full playbook.',
      items: {
        realEstate: ['Lead agents speaking for the brand', 'Listing and pricing content checks', 'Tenant data in chat logs'],
        healthcare: ['Patient-facing assistant review', 'Clinical note draft audits', 'Sensitive data redaction'],
        ecommerce: ['Support bot quality checks', 'AI spend across many tools', 'Product copy accuracy checks'],
        education: ['Safeguards for student-facing tutors', 'Marking assistant review', 'Data rules for younger students'],
        manufacturing: ['Quote agent approval rules', 'Supplier data access limits', 'Agent actions in the ERP'],
        professional: ['Confidential document controls', 'Review steps for advice drafts', 'Client data audit trails'],
      },
    },
    process: {
      title: 'Visibility and controls in place in 2–4 weeks.',
      intro: 'We start by logging what your AI already does. Rules and limits come once everyone can see the real picture.',
      steps: [
        { when: 'Week 1', title: 'Discover', text: 'Every AI tool and agent listed, with its data and owner', icon: 'search', signOff: 'the AI register' },
        { when: 'Weeks 2–3', title: 'Set up', text: 'Logging, evaluations and cost limits; first dashboard in week 2', icon: 'settings', signOff: 'the evaluation sets and limits' },
        { when: 'Week 4', title: 'Go live', text: 'Policies adopted, owners trained, alerts on', icon: 'rocket', signOff: 'the policy pack' },
        { when: 'Month 2+', title: 'Run', text: 'Monthly reviews, evaluation runs and incident drills', icon: 'trending', signOff: 'the monthly review' },
      ],
    },
    stack: ['Langfuse', 'LangSmith', 'Helicone', 'Arize Phoenix', 'Promptfoo', 'OpenTelemetry', 'Grafana', 'Datadog', 'OpenAI', 'Anthropic', 'Azure OpenAI', 'AWS Bedrock'],
    cost: {
      drivers: [
        { title: 'AI systems in scope', text: 'How many agents, features and tools' },
        { title: 'Logging depth', text: 'Metadata only, or full conversations' },
        { title: 'Evaluations', text: 'How many test sets and how often they run' },
        { title: 'Regulation', text: 'Sectors and countries you answer to' },
        { title: 'Ongoing support', text: 'Set-up only, or monthly reviews and on-call' },
      ],
      note: 'Monitoring tools can run in your cloud account or as hosted services. Licence and AI usage costs are billed at cost and shown separately.',
    },
    fit: {
      good: [
        'AI agents or features are already live with customers',
        'Nobody can say what your AI spends each month',
        'A client, auditor or board has asked how you control AI',
      ],
      notFit: [
        'Nothing is live yet → start with AI strategy & readiness',
        'One internal chatbot with no customer data → a light policy is enough',
        'You need legal advice → we work alongside your lawyers, not instead of them',
      ],
    },
    faq: [
      {
        q: 'What is AgentOps?',
        a: 'The day-to-day running of AI agents in production: testing changes, watching quality and cost, logging actions and handling incidents. Think of it as DevOps for AI.',
      },
      {
        q: 'Can you monitor AI that another company built?',
        a: 'Yes. We add logging and evaluations to most systems built on OpenAI, Anthropic, Gemini or open-source models, whoever wrote the code.',
      },
      {
        q: 'Does this make us compliant with the EU AI Act?',
        a: 'It gives you much of the evidence regulators ask for, such as logs, risk records and human oversight. Whether a law applies to you, and how, is for your lawyers to confirm, and we work with them.',
      },
      {
        q: 'How do you control AI costs?',
        a: 'We track spend per agent, team and model, set budgets with alerts, cache repeated requests and move simple tasks to cheaper models.',
      },
      {
        q: 'Do the logs create a privacy risk?',
        a: 'They can, so we redact personal data where possible, limit who can read logs and set retention in line with UK GDPR, the DPDP Act or the UAE PDPL.',
      },
    ],
    combo: {
      title: 'AI governance & AgentOps + Multi-agent systems + Security & compliance',
      text: 'Agents in production with the logs, limits and security evidence to back them.',
    },
    related: [
      { engine: 'automate', slug: 'multi-agent-systems', text: 'Complex agent teams need tracing and approval rules from the start.' },
      { engine: 'scale', slug: 'security-compliance', text: 'Access control and audit evidence across the rest of your stack.' },
      { engine: 'automate', slug: 'ai-strategy-readiness', text: 'Decide which AI to keep, fix or switch off.' },
      { engine: 'scale', slug: 'managed-cloud-support', text: 'Round-the-clock monitoring of the infrastructure your AI runs on.' },
    ],
  },
}
