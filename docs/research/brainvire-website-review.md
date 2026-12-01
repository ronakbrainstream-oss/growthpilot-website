# brainvire.com: website review and suggestions (30 Nov 2026)

**Scope:**
- Sitemap: about **3,000 URLs** across 2 WordPress sitemaps.
- **Every page type** reviewed with 2–3 live examples: Home, Services hub, 7 service/AI/accelerator pages, 3 industries, case listing + 2 case studies, clients, reviews, awards, blog, insights + 2 articles, About, Careers, Global presence, Let's talk, the /ae/ and /uk/ locale pages, and Privacy.
- Browser checks (Home, Healthcare, Digital Marketing): speed, page weight, meta tags, schema, images, mobile.

## Overall verdict
A **strong, modern rebuild**. The positioning is clear ("Enterprise reinvention, engineered with AI"), the brand and partner proof is strong (Odoo Gold, Adobe Gold, Shopify Premier, FT 1000, Inc., Deloitte, Clutch 4.8 from 265 reviews), and the sections are well structured (definition → who it's for → what's included → process → FAQ). Schema is in place: Organization, WebSite, BreadcrumbList, Service and FAQPage, with the FAQs visible on the page.

The main problems are **consistency, proof quality, speed and legacy content**. A ~3,000-URL site has kept old pages, templated copy and numbers that contradict each other.

**Score: 7.4/10.** Fixing the top 10 below should take it to about 8.8.

---

## Top 10 priorities (highest impact first)

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 1 | **Mobile pop-up covers the hero on load** | On a 375px screen, the "Build your brief" card covers half the first screen straight away | Show it after scrolling 50%, or as a slim bottom bar. Google penalises intrusive pop-ups on mobile |
| 2 | **Slow Home page** | First byte 1.2 s · LCP ≈ 6.4 s in our test · 2.3 MB · 102 requests · 48 scripts · 500 KB HTML | Preload the hero, defer Clarity, LinkedIn and Ads tags, trim scripts, cache HTML at the CDN. Target LCP < 2.5 s |
| 3 | **Images embedded inside the HTML** | Industry and service pages carry 7–8 embedded images each. HTML is 746–826 KB; Digital Marketing transfers 2.7 MB | Move them to lazy-loaded WebP/AVIF files with width/height set |
| 4 | **Contradicting promises and numbers** | Reply in "one business day" vs "two business days"; "10+ offices" vs 9 listed; "Eleven offices, four continents" vs "6 continents"; "2,000+ brands" vs "680 clients"; accelerator "60% done" vs "~40%"; "Adobe Gold Partner" vs "Adobe Gold Solution Partner"; Odoo UAE "Gold" vs "Silver" | One fact sheet (single source of truth) used by every page and the schema |
| 5 | **Proof that doesn't match the page** | The GenAI page's 3 proof cards are non-AI projects; Retail shows a Healthcare and a Manufacturing case; the same testimonial set repeats on the AI, Odoo and Shopify pages; industry heroes reuse company-wide stats | Show only proof from the same service or industry, and label anything cross-industry. Add AI-specific cases |
| 6 | **Metrics without context** | "683.68% organic revenue", "5.4X conversion", "0 errors", "~81% of code written by AI", "Millions of users" | Every number gets its starting point, time window, source and client (or "under NDA") |
| 7 | **Blog and Insights duplicate each other** | /blog/ cards link to /insights/ URLs; it says "1453 Articles" but ~63 are shown; tags are wrong; 2020–21 pieces have no dates | Merge into one hub with canonicals, fix the tags, show dates, refresh or retire old posts |
| 8 | **Out-of-date content** | UAE e-invoicing article ("the 30 October deadline… about to miss") is still on Home after the deadline; 2019–2020 event pages re-saved in 2026; the newest award card is 2025 | Post-deadline update with "Updated" date and change notes. Mark or redirect old event pages. Content review every month |
| 9 | **Leftover template copy and typos** | "the same success stories featured on our live Shopify page"; "here?."; "Talk to a senior architect, not an SDR" on Marketing; Healthcare title "Pharmacy Solution"; Services title "Digital Enabler"; slugs `/adobe-hvya-…`, `…-fo-kuwait-…`, `markteplace`; "Banana Replublic"; "www.www.brainvire.com" privacy link; breadcrumb "Home" → `/home-final/` | Copy QA pass plus 301 redirects for the fixed slugs |
| 10 | **Weak local pages** | /uk/ admits its case studies are "for US clients", has no UK phone and no GBP; /ae/ is good but its legal links are global; hreflang sets are incomplete (e.g. /ecommerce/ lists only SG and TH) | Add local cases, phones and currency, full reciprocal hreflang, and a UAE PDPL privacy section |

---

## By page type

### Home
- ✅ Clear H1, good proof, FAQ markup, 12 hreflang tags, good canonical.
- ⚠ The meta description is **270 characters**; aim for ≤155 and lead with the value, not "headquartered in Texas".
- ⚠ **58 of 122 images have no alt text**; testimonial alt text is YouTube IDs ("KJDN6Jma2mY 1400").
- ⚠ Product mock-ups show "$0M / 0%" before the counter animates. Render the final values server-side.
- ⚠ "Executive briefing" block and office list repeated in the markup.
- ⚠ Too many CTAs: Start a Conversation · Explore the Work · Build your brief · Book a Working Session · Call us · Let's Talk. Keep one primary and one secondary.

### Services, AI and accelerators (strongest content)
- ✅ Answer blocks + FAQ on AI, Odoo and Shopify; the SFCC→Shopify page is the best example (fit check, alternatives, 19 FAQs).
- ⚠ **/services/**: 75 services with no "start from your problem" route, no FAQ, no case cards.
- ⚠ **"See what a project costs"** goes to an anchor with no figures. Show starting ranges and phase-1 duration, or rename the CTA.
- ⚠ The AI/ML "basics" FAQs are textbook ("Python is the most common"). Replace them with buyer questions: cost, data control, pilot scope, security.
- ⚠ **/accelerators/** has no CTA in the hero, and no proof or time on its cards.
- ⚠ "AI" is attached to every card, even non-AI items. It weakens the AI claim.

### Industries
- ✅ Visible FAQs (Healthcare has 7, matching its schema), distinctive H1s.
- ⚠ Heroes reuse company stats instead of **industry results**.
- ⚠ Unrelated logos (Music Together on Healthcare, RAK Ceramics on Real estate).
- ⚠ "HIPAA-conscious / HIPAA-aligned" with no compliance explanation. Add a HIPAA approach block and an EHR case, or soften the claim.
- ⚠ Links mostly go to the generic `/case-study/`. Link to filtered cases and specific services.

### Case studies, clients, reviews, awards
- ✅ Shop LC case is excellent: named client, before → after, timeline.
- ⚠ **Listing:** 14 text filters, no search, counts or pagination; tag mismatches ("Automobile" vs "Automotive"; "Health Care & Life Science" vs /healthcare/); an empty state shows next to results.
- ⚠ Case pages have no client quote and don't link to their **service or industry** page.
- ⚠ Near-duplicate case URLs (`/custom-auro-crm…` vs `/build-custom-auro-crm…`, ×3). Use 301s or canonicals.
- ⚠ Reviews page says "every quote is from a named client", but 3 have no company. Add company, role, date and a case link to each quote.
- ⚠ Awards: 3 cards share one image (Inc-2022.jpg), the SAP tier is unclear, and the press logos don't link to the articles.

### Blog and insights (AEO/GEO)
- ✅ The Adobe Commerce AI article is a model: author bio, "Updated" date, contents list, FAQ. The e-invoicing piece has 32 numbered sources.
- ⚠ No **"Reviewed by"** line on tax, compliance or AI articles; no published date on the e-invoicing piece.
- ⚠ Slugs don't match titles (`/ai-led-adobe-solution…` vs "How to roll out Adobe Commerce AI…").
- ⚠ Listing cards don't show the author, and some have no date.

### Company, careers, contact
- **About:** only the CEO has a bio; 6 VPs show titles only. "Featured in" logos aren't linked, and there's no founding year. All three hurt E-E-A-T and GEO (being cited by AI tools).
- **Global presence:**
  - the Plano HQ number uses a New York area code (631)
  - 6 of 11 offices have no phone
- **Careers:**
  - the FAQ says roles are only in Ahmedabad and Mumbai, but Dubai and Plano roles are listed
  - roles have no posting dates or job descriptions, and there's no JobPosting schema
  - the first form asks for current salary (CTC) and notice period
  - the "4.90 / 306 reviews" rating has no source
- **Let's talk:** good (an NDA offer, a 4-field minimum). But there's no phone beside the form, no "what happens next", the "www.www" privacy link is broken, and the reply time contradicts other pages.
- **Privacy:** no last-updated date, no privacy email or DPO, and no UAE PDPL or US-state sections. The GDPR line relies on implied consent ("by using… you consent").

---

## Quick wins (≤1 week)
1. Delay the mobile pop-up; fix the "www.www" link and the `/home-final/` breadcrumb.
2. Use one reply-time promise and one office/continent count everywhere.
3. Fix the meta description length and the titles ("Pharmacy Solution", "Digital Enabler").
4. Add alt text (58 missing on Home) and replace the YouTube-ID alt text.
5. Update or take down the e-invoicing deadline copy on Home.
6. Fix the typos (Replublic, hvya, fo-kuwait, markteplace) with 301s.
7. Add a phone number and a "what happens next" line on /lets-talk/.

## Next 30–60 days
- Performance sprint: move embedded images to files, defer third-party scripts, cache the HTML. Target LCP < 2.5 s and INP < 200 ms.
- Proof clean-up: same-industry proof only, metrics with starting point and time window, quotes linked to cases.
- Merge Blog and Insights; add "Reviewed by", dates and FAQ blocks to all articles.
- Case listing: search, filters with counts, pagination; link each case to its service and industry.
- Locale: a UK case and phone, GBP/AED guidance, full hreflang, local legal pages.
- E-E-A-T: leadership bios, linked press, founding year, Organization `sameAs`; an `llms.txt` file for AI search tools.
- Content pruning: ~3,000 URLs. Audit the 2019–2021 event and news pages and merge, redirect or noindex the thin ones.
