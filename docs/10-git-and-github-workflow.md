# 10 — Git and GitHub workflow

Repository: `ronakbrainstream-oss/growthpilot-website` (private).

## Branches
| Branch | Purpose | Rules |
|---|---|---|
| `main` | Production | Protected. Merge only via reviewed PR. **Never force-push.** |
| `develop` | Integration / staging | Protected. Feature branches merge here first. |
| `feature/<short-name>` | One task each, from latest `develop` | e.g. `feature/home-mobile`, `feature/cms-cases` |
| `docs/<short-name>` | Documentation-only changes | |
| `fix/<short-name>` | Bug fixes | |

Flow: `feature/*` → PR → `develop` (staging) → release PR → `main` (production). Push your branch only; nothing merges or deploys without approval.

## Commits — Conventional Commits
`type(scope): summary` — types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `content`.
Examples: `docs(seo): add schema per template` · `feat(work): filter chips with counts`.

## Pull requests
- Use the PR template (checklist: tokens used, a11y, SEO fields, docs updated, screenshots).
- One reviewer minimum; CODEOWNERS auto-requests.
- Link the Figma frame and the issue.

## Issues and labels
Templates: bug · feature · content. Labels: `design`, `dev`, `content`, `seo`, `a11y`, `perf`, `blocked-business`, `dummy-data`.

## Releases
Tag `vYYYY.MM.DD` on `main`; changelog from PR titles.
