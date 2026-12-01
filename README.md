# growthpilot.ai — Website

> Marketing website for **growthpilot.ai** (placeholder brand name): a software, marketing and AI automation partner for SMEs and mid-market companies in **India, the UAE and the UK**.

**Status (1 Dec 2026):** design phase. 16 desktop page templates are done in Figma. **Development has not started.** This repository holds the project documentation, design tokens and the planned structure only.

| | |
|---|---|
| **Design (Figma)** | [AI Growth Agency — Website Homepage](https://www.figma.com/design/jwgUyIcPIlH8nZYwPOzLJ4/) |
| **Planned stack** | Next.js 15 + Payload CMS 3 + Tailwind CSS · see [ADR-0001](docs/decisions/ADR-0001-tech-stack.md) |
| **Docs start here** | [docs/00-index.md](docs/00-index.md) |
| **Owner** | ronakbrainstream-oss |

## Repository structure

```
growthpilot-website/
├── README.md                  ← you are here
├── CONTRIBUTING.md            ← how we work (branches, commits, reviews)
├── docs/                      ← the project document set (read in order)
│   ├── 00-index.md
│   ├── 01-project-overview.md … 12-roadmap-and-open-questions.md
│   ├── decisions/             ← Architecture Decision Records (ADR)
│   ├── generated/             ← auto-generated from Figma (pages, components, dummy data)
│   └── research/              ← competitor and reference research
├── design/
│   ├── tokens/                ← design tokens exported from Figma (JSON + CSS reference)
│   └── figma-links.md
├── assets/
│   └── IMAGE-SOURCES.md       ← licence log for every photo
├── apps/
│   └── web/                   ← (planned) Next.js + Payload app — NOT STARTED
├── .github/                   ← PR + issue templates, CODEOWNERS
├── .vscode/                   ← shared editor settings + recommended extensions
└── growthpilot.code-workspace ← open this in VS Code
```

## Getting started (documentation phase)

1. Clone: `git clone https://github.com/ronakbrainstream-oss/growthpilot-website.git`
2. Open **`growthpilot.code-workspace`** in VS Code and install the recommended extensions when prompted.
3. Read [docs/00-index.md](docs/00-index.md).

No `npm install` yet. The app scaffold is created only when development is approved (see [docs/12-roadmap-and-open-questions.md](docs/12-roadmap-and-open-questions.md)).
