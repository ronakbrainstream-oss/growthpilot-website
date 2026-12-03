# growthpilot.ai — Website

> Marketing website for **growthpilot.ai** (placeholder brand name): a software, marketing and AI automation partner for SMEs and mid-market companies in **India, the UAE and the UK**.

**Status (3 Dec 2026):** 16 desktop templates done in Figma. Development is on branch `feature/home-desktop` (not merged into `develop`/`main` yet): Next.js 16 + Payload 3.94 + Tailwind 4 foundation, Header + Footer + mega menus (from CMS globals), and desktop pages **Home, Services overview, 4 Engine hubs, 36 Service details and Contact**, with the consultation form saving to a **Leads** collection. Copy lives in `apps/web/src/content/*.ts` until the CMS collections are built; much of it is DUMMY (see the [dummy register](docs/generated/dummy-data-register.md)). Mobile and tablet come after all desktop pages.

| | |
|---|---|
| **Design (Figma)** | [AI Growth Agency — Website Homepage](https://www.figma.com/design/jwgUyIcPIlH8nZYwPOzLJ4/) |
| **Stack** | Next.js 16.4 + Payload CMS 3.94 + Tailwind CSS 4.3 · see [ADR-0001](docs/decisions/ADR-0001-tech-stack.md) |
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
│   └── web/                   ← Next.js + Payload app (foundation + Header/Footer)
├── .github/                   ← PR + issue templates, CODEOWNERS
├── .vscode/                   ← shared editor settings + recommended extensions
└── growthpilot.code-workspace ← open this in VS Code
```

## Getting started (documentation phase)

1. Clone: `git clone https://github.com/ronakbrainstream-oss/growthpilot-website.git`
2. Open **`growthpilot.code-workspace`** in VS Code and install the recommended extensions when prompted.
3. Read [docs/00-index.md](docs/00-index.md).

To run the app: see [apps/web/README.md](apps/web/README.md) (Node 22.23.5+, `npm install`, `npm run dev`).
