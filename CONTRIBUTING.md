# Contributing

1. Read [docs/00-index.md](docs/00-index.md) and [docs/10-git-and-github-workflow.md](docs/10-git-and-github-workflow.md).
2. Branch from the latest `develop`: `feature/<short-name>`, `docs/<short-name>` or `fix/<short-name>`.
3. Commit with Conventional Commits (`docs(seo): ...`, `feat(work): ...`).
4. Open a PR into `develop` using the template. Link the Figma frame and the issue.
5. Never force-push. Never merge or deploy without approval.

## Design to code rules
- Use tokens from `design/tokens` only: no hard-coded colours, sizes or durations.
- Build shared components exactly as named in Figma; variants become props.
- Every page: one H1, SEO fields, short answer + FAQ where the template has them, breadcrumb, related links.
- WCAG 2.2 AA, min text 14 px, visible focus, `prefers-reduced-motion`.
- Images: only from `assets/IMAGE-SOURCES.md`; no Indian/South Asian people; no logos without permission.
