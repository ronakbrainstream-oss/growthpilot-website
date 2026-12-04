# Keyword map: trending searches and page targets (4 Dec 2026)

**Source:** Google Trends, Explore, web search, past 12 months (30 Nov 2025 – 29 Nov 2026), for India (IN), the UAE (AE) and the UK (GB), plus one worldwide comparison.

**Where it lives in code:** [`apps/web/src/content/seo-keywords.ts`](../apps/web/src/content/seo-keywords.ts). Page titles and descriptions read from that file, so update it and this document together.

## How to read the numbers

- **Relative interest.** Google Trends gives interest on a 0–100 scale *within one comparison of up to 5 terms in one country*. A number only means something next to the other terms in the same row. It is not search volume.
- **Average** = the average over 12 months (100 = that comparison's peak week).
- **Rising** = related searches that grew most in the period ("Breakout" = more than +5,000%). Unrelated noise such as "lidl near me" and "wikipedia" is left out.
- **Before buying ads or writing pages, confirm volumes** in Google Keyword Planner or Search Console. Trends shows direction, not size.

## 1. What Google Trends shows

### Automate (AI agents and automation)

| Term | IN | AE | GB |
|---|---|---|---|
| ai agent | **60** | **60** | **41** |
| ai automation | 26 | 26 | 20 |
| ai chatbot | 16 | 13 | 11 |
| workflow automation | 6 | 7 | 7 |
| whatsapp chatbot | 2 | 1 | 1 |

| Term | IN | AE | GB |
|---|---|---|---|
| n8n | **63** | **58** | **60** |
| ai development company | 5 | 1 | 8 |
| ai voice agent | 3 | 0 | 4 |
| ai agent development | 3 | 0 | 3 |
| chatbot development | 1 | 0 | 1 |

**Rising:**
- IN: "whatsapp automation" +170%, "aisensy" +160%, "claude chatbot" +700%.
- AE: "whatsapp ai chatbot" +100%, "marketing workflow automation" +80%, "what is n8n used for" +550%, "custom chatbot development" Breakout.

**Takeaways:**
- "AI agent" is the head term everywhere. "AI chatbot" is fading: in India it peaked in February and fell from 32 to 10.
- **n8n is the single biggest automation term** in all three markets. It is about 20× "ai voice agent".
- Build-type searches ("ai agent development", "chatbot development") are small. Buyers search the *thing* ("ai agent", "n8n"), not "development".

### Calls, bookings and industry terms

| Term | IN | GB |
|---|---|---|
| ai receptionist | **34** | **31** |
| clinic management software | 23 | 11 |
| real estate lead generation | 10 | 2 |
| appointment booking system | 4 | 2 |
| ecommerce chatbot | 1 | 0 |

**Rising:**
- GB: "ai receptionist for small business" Breakout, "nhs england ai receptionist advice" Breakout, "real estate lead generation systems" Breakout, "clinic practice management software" Breakout.
- IN: "real estate lead generation services" +90%, "ai chatbot for ecommerce" +50%, "clinic management software india" +60%.

**Takeaway:** **"AI receptionist" is the buyer's word for our Voice AI agents.** It appeared nowhere on the site before this change.

### WhatsApp and CRM (India)

| Term | Avg |
|---|---|
| whatsapp marketing | **59** |
| crm software | 56 |
| whatsapp business api | 49 |
| whatsapp automation | 32 |
| crm automation | 14 |

**Rising:**
- "whatsapp business api" +100%
- "n8n automation" +100%
- "hubspot" +100%
- "whatsapp business automation" +80%

### Build (websites, apps, software)

| Term | IN | AE | GB |
|---|---|---|---|
| website development | **59** | **43** | **34** |
| mobile app development | 35 | 32 | 24 |
| ecommerce website | 32 | 14 | 20 |
| web development company | 13 | 4 | 5 |
| custom software development | 4 | 0 | 4 |

**Rising (AE):**
- "custom software development company" +80%
- "custom software development dubai" +60%
- "ecommerce development company in dubai" +90%
- "ecommerce website development dubai" +60%
- "ecommerce website builder" +250%

### Grow (marketing)

| Term | IN | AE | GB |
|---|---|---|---|
| google ads | **81** | **79** | **45** |
| digital marketing agency | 15 | 15 | 7 |
| performance marketing | 12 | 10 | 7 |
| ai seo | 10 | 7 | 6 |
| seo services | 6 | 11 | 10 |

**AI search terms (worldwide):**

| Term | Avg |
|---|---|
| ai seo | **57** |
| generative engine optimization | 10 |
| ai search optimization | 10 |
| answer engine optimization | 6 |
| llm seo | 3 |

**Takeaway:** people say **"AI SEO"** about 5× more than "GEO". Lead with "AI SEO", explain GEO and AEO inside the page.

### Scale (cloud, data, security)

| Term | IN | AE | GB |
|---|---|---|---|
| data engineering | 69 | 48 | 57 |
| cloud migration | 6 | 0 | **15** |
| cybersecurity services | 5 | 2 | 11 |
| devops services | 2 | 0 | 2 |
| aws consulting | 1 | 0 | 1 |

**Rising:**
- IN: "legacy to cloud migration" +70%, "google cloud migration" +50%, "devops practices" +250%, "ai development services" +90%.
- GB: "enterprise cloud migration" +150%, "migration to cloud services" +140%, "aws cloud consulting" +70%.

**Caution:** "data engineering" is mostly **job and course searches** (wrong intent). Use "data engineering services". The UK is the cloud buyer market.

### Dedicated teams

| Term | IN | AE | GB |
|---|---|---|---|
| hire developers | **51** | 1 | **41** |
| staff augmentation | 33 | 0 | 11 |
| offshore development | 33 | 2 | 29 |
| dedicated development team | 1 | 2 | 0 |
| hire ai developer | 0 | 0 | 1 |

**Rising:**
- IN: "hire ai developers" +110%, "hire full stack developers" +80%, "hire flutter developers in india" +70%.
- GB: "offshore outsourcing software development" Breakout.

**Takeaway:** nobody searches "dedicated development team". Lead with **"hire developers"**.

## 2. Page targets (applied)

The primary term is in each page's `<title>`, and in its meta description where we write one. Titles show as `Title | growthpilot.ai` (≤ 60 characters).

| Page | Primary | Secondary | New title |
|---|---|---|---|
| `/` | ai agents | website development, digital marketing, ai automation, google ads | AI agents, websites and digital marketing \| growthpilot.ai |
| `/dedicated-teams` | hire developers | staff augmentation, offshore development, hire ai developers | Hire developers: dedicated teams in 2 days |
| `/services/build` | website development | mobile app development, ecommerce website, custom software | Build: website and mobile app development |
| `/services/grow` | google ads | seo services, performance marketing, ai seo | Grow: Google Ads, SEO and AI search |
| `/services/automate` | ai agents | ai automation, n8n, workflow automation | Automate: AI agents, n8n and AI automation |
| `/services/scale` | cloud migration | devops services, cybersecurity services, aws consulting | Scale: cloud migration, DevOps and security |
| …/website-development | website development | web development company | Website development services |
| …/web-application-development | web application development | customer portal development | Web application development |
| …/mobile-app-development | mobile app development | ios and android, flutter | Mobile app development company |
| …/custom-software-development | custom software development | …company, …dubai | Custom software development company |
| …/saas-product-development | saas product development | mvp development | SaaS product development |
| …/ecommerce-development | ecommerce website development | shopify, woocommerce, …dubai | E-commerce website development (Shopify) |
| …/erp-crm-solutions | crm software | erp development, hubspot, zoho | ERP and CRM software development |
| …/legacy-modernization | legacy application modernization | legacy to cloud migration | Legacy application modernization |
| …/ui-ux-design | ui ux design services | product design | UI/UX design services |
| …/qa-testing | software testing services | automation testing | QA and software testing services |
| …/performance-marketing | performance marketing | digital marketing agency | Performance marketing agency |
| …/google-meta-ads | google ads | google ads management, meta ads | Google Ads and Meta ads management |
| …/seo | seo services | seo agency, technical seo | SEO services for growing businesses |
| …/geo-ai-search | ai seo | generative engine optimization, answer engine optimization | AI SEO and GEO: get cited in AI search |
| …/content-marketing | content marketing services | b2b content marketing | Content marketing services |
| …/social-media-marketing | social media marketing | social media management | Social media marketing agency |
| …/conversion-optimisation | conversion rate optimisation | cro agency | Conversion rate optimisation (CRO) |
| …/email-whatsapp-marketing | whatsapp marketing | whatsapp business api, email marketing | WhatsApp marketing and email automation |
| …/ai-agent-development | ai agent development | ai agents, ai development company | AI agent development company |
| …/voice-ai-agents | ai voice agent | **ai receptionist**, voice ai | AI voice agents and AI receptionists |
| …/whatsapp-ai-chatbot | whatsapp ai chatbot | whatsapp business api, whatsapp automation | WhatsApp AI chatbot (Business API) |
| …/generative-ai-development | generative ai development | llm development | Generative AI development services |
| …/enterprise-knowledge-rag | rag chatbot | chat with your documents | RAG chatbot for company knowledge |
| …/multi-agent-systems | multi-agent ai systems | agentic ai | Multi-agent AI systems |
| …/workflow-automation | **n8n** | n8n automation, workflow automation, make | n8n workflow automation agency |
| …/crm-automation | crm automation | hubspot, zoho | CRM automation and CRM integration |
| …/ai-strategy-readiness | ai strategy consulting | ai readiness assessment | AI strategy and readiness consulting |
| …/ai-governance-agentops | ai governance | agentops, ai monitoring | AI governance and AgentOps |
| …/cloud-engineering-migration | cloud migration | aws consulting, enterprise cloud migration | Cloud migration services (AWS, Azure) |
| …/devops-ci-cd | devops services | ci cd pipeline | DevOps services and CI/CD |
| …/data-engineering | data engineering services | data pipeline | Data engineering services |
| …/bi-analytics-dashboards | bi dashboards | power bi dashboards | BI and analytics dashboards |
| …/api-systems-integration | api integration services | payment gateway integration | API and systems integration services |
| …/security-compliance | cybersecurity services | iso 27001, soc 2 | Cybersecurity and compliance services |
| …/managed-cloud-support | managed cloud services | 24/7 monitoring | Managed cloud services and support |
| …/hosting-maintenance | website maintenance services | website hosting | Website hosting and maintenance |
| `/solutions/real-estate-lead-bot` | real estate lead generation | real estate chatbot, real estate crm | Real estate lead generation bot — 6 weeks |
| `/solutions/clinic-booking-assistant` | clinic appointment booking | appointment booking system, clinic management software | Clinic appointment booking on WhatsApp |
| `/solutions/order-tracking-assistant` | whatsapp order tracking | ecommerce chatbot | WhatsApp order tracking for e-commerce |
| `/solutions/b2b-export-lead-engine` | b2b lead generation | export lead generation | B2B export lead generation engine |
| `/solutions/claims-automation-agent` | insurance claims automation | claims processing automation | Insurance claims automation agent |
| `/insights/geo-ai-answers-2026` | ai seo | generative engine optimization | AI SEO and GEO in 2026: what actually works |

The other pages are unchanged; their topic is already the title: `/services`, `/industries` and industry pages, `/work` and cases, `/insights` and other articles, `/about`, `/contact`.

## 3. Content to write next (not applied: needs real copy and your approval)

Titles and descriptions only go so far. 35 of the 36 service pages still use template text. These are the content moves the data supports, in priority order:

1. **Voice AI agents:** add a section and an FAQ on "AI receptionist for small business" (cost, what it answers, UK GDPR). This is the fastest-rising term in the set.
2. **Workflow automation:** a real page around **n8n**: what n8n is used for, n8n vs Make vs Zapier, self-hosted n8n in India, the UAE or the UK. Add an Insights guide: "What is n8n used for? 7 automations for SMEs".
3. **WhatsApp AI chatbot / WhatsApp marketing:** explain the **WhatsApp Business API** (approval, costs per conversation, template messages). Searches for it doubled in India.
4. **Google & Meta ads:** lead with "Google Ads management", add pricing ranges in INR, AED and GBP, and add "Google Ads agency in Dubai" proof.
5. **GEO / AI search:** use "AI SEO" in the H1 or intro and FAQ; keep GEO and AEO as explained terms.
6. **Dedicated teams:** add "hire AI developers", "hire full-stack developers" and "offshore development vs staff augmentation" sections. The UK and India search these; the UAE barely does.
7. **Cloud migration:** a UK-focused section ("enterprise cloud migration", "AWS cloud consulting"), plus a legacy-to-cloud checklist article.
8. **E-commerce and custom software:** Dubai-specific proof and FAQs (rising AE queries).
9. **Clinic solution:** "clinic management software" is a large term. Position the booking assistant as working *with* the clinic's software, not replacing it.

## 4. How to refresh

Rerun the same Trends comparisons each quarter, for the same terms and countries, past 12 months. Then update this file and `seo-keywords.ts`. Also check Google Search Console's queries report once the site is live: real impressions beat Trends.
