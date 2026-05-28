# Changelog

## v1.0.0-prod — 2026-05-28
- Production hardening pass on Codex's v0.1-shipped scaffold. Confirmed `ci` workflow + Dependabot runs green on `main` at HEAD before tagging `v1.0-prod`.
- README: added the standard `Production status` block and appended the `Part of the Kinetic Gain Suite` SEO footer (descriptive dofollow anchors up to the suite hub + apex per `reference_seo_interlinking`). Codex's scaffold already carried the `Monetization ladder` block with honest tier wording per the v2 strategy ("Tier 1 now · Tier 2 planned · Tier 3 contingent · Tier 4 by engagement").
- Added `genesys.kineticgain.com` to `procurement-pulse-engine/universe.csv` per the v2 "every deploy enters universe" rule.
- **Phase 0 anchor #2** under the v2 repo-strategy matrix (enterprise workflow / CX flagship), alongside `ibm-watsonx-governance-bridge` (anchor #1, founder-credibility flagship) and `klaviyo-flow-consent-audit` (anchor #3, Growth Ops flagship, still pending).
- No `src/`, README narrative, docs, or screenshot edits — squad doctrine v1.1 respects the v0.1-shipped operator surface as Codex shipped it.

### Anti-overlap justification (6-field, per v2 strategy)

| Field | Answer |
|---|---|
| Core primitive | Operator-readable disclosure coverage, consent evidence, queue handoff posture, and review-safe launch routing on a contact-center stack. |
| Target buyer | VP CX / Head of Contact Center / CISO at a mid-to-large B2B SaaS or regulated-industry shop running Genesys Cloud in production. |
| Target platform | Genesys Cloud (REST API + AuditQuery + OAuth) — the contact-center workflow upstream. |
| Monetization tier path | Tier 1 now · Tier 2 planned · Tier 3 contingent on EIN→Stripe → KGE billing rail · Tier 4 by engagement. |
| Nearest existing repo | `regulatory-comment-intelligence-hub` (workflow-shaped but GovTech intake) and `ibm-watsonx-governance-bridge` (different upstream — model gating not contact-center routing). |
| Why distinct | Genesys is contact-center-native; the disclosure object is consent/queue/handoff posture, not regulatory comments (different vertical) and not LLM call-gating (different layer of the stack). Same operator-surface pattern, different lane. |

## 0.1.0 - 2026-05-28
- initial public release of `genesys-cx-disclosure-board`
- shipped a contact-center operator surface for CX disclosure coverage, consent evidence, queue handoff routing, and review-safe escalation posture
- added an offline analyzer + CLI for synthetic Genesys journey and queue snapshots
- published GitHub Pages deployment to `https://genesys.kineticgain.com/`
