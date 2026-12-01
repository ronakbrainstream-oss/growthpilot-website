# 09 — Integrations

| Integration | Purpose | Flow | Notes |
|---|---|---|---|
| **HubSpot CRM** (free) | Store enquiries, Free AI plan requests, profile requests | Next.js route handler → HubSpot Forms API → redirect to `/contact/thank-you` | Honeypot + rate limit; no CAPTCHA puzzle (Turnstile invisible only if spam) |
| **Cal.com** | 15-min call booking | Embed → webhook → `/contact/booked` with booking details | Timezone auto; reschedule/cancel links |
| **WhatsApp Business API** | Solution demo + client agents | BSP (360dialog/Twilio) → demo bot; QR on page | Demo data deleted after 24 h (page promise) |
| **Email** | Confirmation to visitor, alert to team | HubSpot workflow or Resend | Reply within one business day (fact sheet) |
| **GA4 + GTM** | Analytics + events | Consent-gated | Events: `cta_book_call`, `form_start`, `form_submit`, `booking_complete`, `whatsapp_demo_start`, `playbook_download`, `newsletter_signup`, `profile_request` |
| **Microsoft Clarity** | Heatmaps | Consent-gated | Mask form inputs |
| **Search Console + Bing Webmaster** | Indexing, queries | Sitemaps per type | — |
| **AI-search referrals** | Measure GEO | GA4 segment: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | Monthly citation check |
| **Cookie consent** | DPDP / PDPL / UK GDPR | Reject / manage / accept, equal weight | No implied consent |
