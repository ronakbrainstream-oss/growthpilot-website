# ADR-0003 — Hosting: Vercel Pro (default), AWS if in-region data is required

- **Status:** Accepted (planning) · 1 Dec 2026
- **Deciders:** Ronak (product/design)

## Context
Global audience in India, UAE, UK; preview deploys per PR; low ops effort.

## Decision
Vercel Pro for app + edge CDN; Postgres on Neon/Supabase; media on Cloudflare R2. Re-evaluate if legal requires in-region hosting (AWS Mumbai / Bahrain / London).

## Consequences
+ Preview URL per PR, zero server maintenance, ~$20/mo.
− Some vendor lock-in; commercial use needs Pro.

## Alternatives considered
Self-host on a VPS (~$6–12/mo, more maintenance) · AWS Amplify / Lightsail.
