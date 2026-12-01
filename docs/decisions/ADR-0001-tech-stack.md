# ADR-0001 — Tech stack: Next.js + TypeScript + Tailwind

- **Status:** Accepted (planning) · 1 Dec 2026
- **Deciders:** Ronak (product/design)

## Context
Marketing site with 16 CMS-driven templates, strict SEO/AEO/GEO needs (server-rendered HTML, JSON-LD), LCP < 2.5 s, interactive parts (filters, mega menu, forms, booking), growth to country pages.

## Decision
Next.js 15 (App Router, RSC, SSG + ISR), TypeScript, Tailwind CSS with tokens generated from Figma.

## Versions (set 1 Dec 2026)
Next.js 16.4.6 · Payload 3.94.2 · React 19.2 · Tailwind CSS 4.3.5 · TypeScript 5.7 · Node 22.23.5+ (Payload 3.94 requires it; installed via nvm). Local DB: SQLite; staging/production: Postgres.

## Consequences
+ Excellent SEO and speed; components map 1:1 to Figma; large hiring pool; free.
− Requires JS/React skills; Vercel Pro needed for commercial hosting.

## Alternatives considered
Astro (fastest, less suited for app-like features) · WordPress (editor-friendly, slows with plugins) · Laravel + Statamic (choose if the team is PHP-first).
