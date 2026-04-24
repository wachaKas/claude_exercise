# Pricing

**RFP #MC-2026-0417 — Meridian Components Dashboard Modernization**
**Submitted by:** Accenture
**Date:** April 24, 2026

---

## Fixed-Fee Proposal — R1–R4

| Item | Description | Fixed Fee |
|---|---|---|
| R1 — Reports Remediation | Full audit, defect register, all fixes, Options API migration, i18n gaps | $18,000 |
| R2 — Restocking View | Recommendation engine, UI, budget ceiling logic, CSV export | $28,000 |
| R3 — Automated Browser Testing | Playwright suite for 4 critical flows, delivered in parallel with R1 | $14,000 |
| R4 — Architecture Documentation | Interactive HTML diagram, API reference, tech debt inventory | $8,000 |
| **Total — R1–R4** | | **$68,000** |

---

## Optional Scope — D1–D3 (Time & Materials, NTE)

| Item | Description | NTE |
|---|---|---|
| D1 — UI Modernization | Design token refresh, component visual update | $10,000 |
| D2 — Internationalization | Full i18n extension, Japanese labels (copy by Meridian) | $8,000 |
| D3 — Dark Mode | CSS custom property theme toggle, localStorage persistence | $4,000 |
| **Total — D1–D3** | | **$22,000** |

D1–D3 are billed as T&M against the NTE ceiling. Unused budget is not charged.

---

## Payment Schedule

| Milestone | Amount | Trigger |
|---|---|---|
| Project start | $20,400 (30%) | Contract signed, kickoff completed |
| Phase 1 milestone | $27,200 (40%) | IT sign-off on R1 + R3 (production deployments unblocked) |
| Final acceptance | $20,400 (30%) | Acceptance protocol signed at engagement close |

Payment terms: net 30 from invoice date.

---

## Pricing Assumptions

The fixed fee above is based on the following assumptions. Material deviations will be flagged immediately and scoped as a change order before additional work proceeds.

1. **Repository and staging access** provided by Meridian by kickoff (W1). Delays beyond 5 business days shift the timeline accordingly with no fee impact.
2. **No database migration.** Data remains in JSON files in `server/data/`. Any requirement to introduce a database is out of scope.
3. **No CI/CD pipeline work.** Playwright tests are delivered for local execution. Pipeline integration (GitHub Actions, etc.) is a separate item if required.
4. **Defect register capped at 15 items** for R1 fixed-fee purposes. If the audit surfaces more than 15 distinct defects, we will present options: prioritize within budget, or adjust scope via change order.
5. **Japanese copy for D2** reviewed and approved by Meridian's Tokyo team. Accenture will not translate into Japanese — we will implement translations supplied by Meridian.
6. **Single staging environment.** Multi-environment deployment (dev/staging/prod) is not in scope.
7. **Weekly reviews** (1 hour) with R. Tanaka are the primary feedback mechanism. Ad hoc requests beyond 2 hours/week are billed at T&M rate of $195/hour.

---

## T&M Rate Card (reference)

Should Meridian request work outside the fixed-fee scope:

| Role | Rate |
|---|---|
| Senior Engineer | $195/hour |
| QA Engineer | $165/hour |
| Engagement Lead | $220/hour |
