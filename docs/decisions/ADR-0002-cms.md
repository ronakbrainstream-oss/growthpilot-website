# ADR-0002 — CMS: Payload 3 (self-hosted, inside Next.js)

- **Status:** Accepted (planning) · 1 Dec 2026
- **Deciders:** Ronak (product/design)

## Context
Editors must add cases, articles and services without developers; content is relational (case ↔ service ↔ industry) with structured proof (metric receipts).

## Decision
Payload 3 installed in the same Next.js app, Postgres database, media on S3/R2.

## Consequences
+ One codebase, free (MIT), typed collections, custom fields for receipts/FAQs/short answers.
− We host and back up the database ourselves.

## Alternatives considered
Sanity (hosted, generous free tier) · Storyblok (visual editor, paid) · WordPress headless.
