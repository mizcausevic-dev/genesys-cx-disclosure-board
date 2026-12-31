# Genesys CX Disclosure Board

[![CI](https://github.com/mizcausevic-dev/genesys-cx-disclosure-board/actions/workflows/ci.yml/badge.svg)](https://github.com/mizcausevic-dev/genesys-cx-disclosure-board/actions/workflows/ci.yml)
[![Deploy](https://github.com/mizcausevic-dev/genesys-cx-disclosure-board/actions/workflows/pages.yml/badge.svg)](https://github.com/mizcausevic-dev/genesys-cx-disclosure-board/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/mizcausevic-dev/genesys-cx-disclosure-board?display_name=tag)](https://github.com/mizcausevic-dev/genesys-cx-disclosure-board/releases/tag/v0.1-shipped)

TypeScript control plane for Genesys and enterprise contact-center disclosure coverage, missing consent packets, queue handoff drift, and review-safe launch routing.

Live surface:

- [genesys.kineticgain.com](https://genesys.kineticgain.com/)

## Production status

| Aspect | Status |
|--------|--------|
| Deploy | Static prerender → **https://genesys.kineticgain.com/** |
| Hardening | `v1.0-prod` — CI + Pages workflow green on `main` at HEAD; v0.1-shipped operator-surface preserved |
| Data posture | Synthetic Genesys journey and queue snapshots only; no tenant identifiers, customer recordings, or live PureCloud OAuth tokens in repo |
| Governance language | Frames as readiness/evidence/posture per `feedback_compliance_public_language`; never "compliant" or "certified" |
| Role in v2 strategy | **Phase 0 anchor #2** — enterprise workflow / CX flagship (alongside [`ibm-watsonx-governance-bridge`](https://github.com/mizcausevic-dev/ibm-watsonx-governance-bridge)) |

## Why this exists

- Bot, IVR, and queue launches often split disclosure proof, consent chronology, and escalation routing across CX, legal, and release teams.
- Genesys-centric shops still need one operator-readable picture before a launch or audit window hardens.
- This surface turns synthetic journey and packet exports into lane, gap, and review posture evidence without pretending to be a live tenant console.

## Why this matters

This repo demonstrates the Workflow / CX evidence-routing primitive for enterprise buyers: bot notices tied to missing proof, stale consent packets, queue handoff blockers, and release-safe escalation paths. A B2B buyer would care because disclosure and consent posture often need to surface inside customer-facing CX operations without exposing unsafe contact-center systems or write-heavy backends. Kinetic Gain Embedded extends this into security-first in-product analytics for review-aware and evidence-aware workflows, see [kineticgain.com/embedded](https://kineticgain.com/embedded).

## Monetization ladder

- Tier 1 now: public repo, dashboard, analyzer, and docs surface
- Tier 2 planned: paid packet templates, launch checklists, and queue-governance starter packs
- Tier 3 contingent: hosted preview when product rail and billing are ready
- Tier 4 by engagement: embedded CX disclosure and evidence-routing workflows

## Surface map

- `/`
- `/cx-lane`
- `/disclosure-gaps`
- `/review-posture`
- `/verification`
- `/docs`

Structured APIs:

- `/api/dashboard/summary`
- `/api/cx-lane`
- `/api/disclosure-gaps`
- `/api/review-posture`
- `/api/verification`
- `/api/sample`

## Screenshots

![Overview](./screenshots/01-overview-proof.png)
![CX lane](./screenshots/02-cx-lane-proof.png)
![Review posture](./screenshots/03-review-posture-proof.png)

## Local usage

```powershell
git clone https://github.com/mizcausevic-dev/genesys-cx-disclosure-board.git
cd genesys-cx-disclosure-board
npm install
npm run verify
npm run prerender
npm run render:assets
```

Start the local server:

```powershell
npm run dev
```

Useful routes:

- [http://127.0.0.1:5524/](http://127.0.0.1:5524/)
- [http://127.0.0.1:5524/cx-lane](http://127.0.0.1:5524/cx-lane)
- [http://127.0.0.1:5524/disclosure-gaps](http://127.0.0.1:5524/disclosure-gaps)

CLI example:

The package is not on npm. Clone the repository and run the CLI from the build:

```powershell
git clone https://github.com/mizcausevic-dev/genesys-cx-disclosure-board.git
cd genesys-cx-disclosure-board
npm ci
npm run build
node dist/cli.js fixtures/genesys-cx-disclosures-clean.json --format summary
```

## Release discipline

| Guardrail | Posture |
| --- | --- |
| Data handling | Synthetic, non-customer, non-tenant-identifying queue and disclosure packets only. No live transcripts or customer records. |
| Deploy | Static prerender → **https://genesys.kineticgain.com/** (GitHub Pages, [pages workflow](./.github/workflows/pages.yml)) |
| SEO | `robots.txt`, `sitemap.xml`, canonical routes, and crawlable docs included |
| Theme | Dark Kinetic Gain operator shell aligned to the current public dashboard standard |
| Tests | `npm run verify` covers lint, typecheck, vitest coverage, build, demo, and smoke |

## Platform note

This is an independent operator-surface demonstration for teams working with Genesys-style CX platforms. It is not an official vendor site, SDK, or tenant integration.

## Part of the Kinetic Gain Suite

Operator surface in the [Kinetic Gain Suite](https://suite.kineticgain.com/) — a portfolio of buyer-readable control planes spanning security posture, compliance evidence, data-platform governance, FinOps, and operator workflows. See the suite index for related surfaces. Apex: [kineticgain.com](https://kineticgain.com/).
