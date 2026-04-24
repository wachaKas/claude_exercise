# Timeline

**RFP #MC-2026-0417 — Meridian Components Dashboard Modernization**
**Submitted by:** Accenture
**Date:** April 24, 2026

---

## Assumptions

- Kickoff week of **May 19, 2026** (one week after contract signing)
- Meridian provides repository access and staging environment by May 19
- Weekly 1-hour review sessions with R. Tanaka throughout
- IT sign-off turnaround: maximum 48 hours after delivery of test reports

---

## Phase Overview

| Phase | Weeks | Focus | Exit Milestone |
|---|---|---|---|
| Phase 0 — Kickoff & Audit | W1 | Architecture review, defect register | R4 delivered; defect list approved by Meridian |
| Phase 1 — Stabilization | W1–W5 | Reports remediation + test suite | IT unblocks production deployments |
| Phase 2 — Build | W4–W6 | Restocking view | Tanaka demo + UAT sign-off |
| Phase 3 — Close | W7 | Hardening, documentation, handoff | Acceptance protocol signed |

---

## Week-by-Week Plan

### Week 1 (May 19–23) — Kickoff & Audit
- Kickoff call: environment check, repo access, reporting cadence
- Full codebase walkthrough
- Produce **defect register** for Reports module (R1 prerequisite)
- Deliver **architecture documentation** (R4) — interactive HTML for IT
- *Milestone: R4 accepted by IT*

### Week 2 (May 26–30) — Reports Remediation begins / Tests begin
- Begin R1 fixes: filter wiring, console errors, empty states
- Begin R3: Playwright test infrastructure set up, first flows written
- Weekly review with Tanaka

### Week 3 (Jun 2–6) — Reports Remediation continues
- R1: API pattern unification, Options API → Composition API migration
- R3: Stock browsing and navigation flows covered
- Weekly review with Tanaka

### Week 4 (Jun 9–13) — Reports closes / Restocking begins
- R1: i18n gaps filled, final defects resolved
- R3: Report filtering flows covered
- R2 begins: data layer integration (`/api/inventory`, `/api/demand`, order history)
- Weekly review with Tanaka

### Week 5 (Jun 16–20) — Stabilization milestone
- R1: complete — all defect register items resolved
- R3: complete — all four critical flows covered, suite passing
- *Milestone: IT reviews Reports + test suite → production deployments unblocked*
- R2 continues: recommendation algorithm, budget ceiling logic

### Week 6 (Jun 23–27) — Restocking complete
- R2: UI complete (table, filters, budget input, CSV export)
- R3: Restocking flow added to test suite
- Internal QA pass
- *Milestone: R2 demo for Tanaka; UAT period begins*

### Week 7 (Jun 30–Jul 4) — Hardening & Handoff
- UAT feedback incorporated
- Final documentation updated
- Handoff package prepared for Meridian IT
- *Milestone: Acceptance protocol signed — engagement complete*

---

## Optional Phase — D1–D3 (if ordered)

| Item | Estimated duration | Earliest start |
|---|---|---|
| D1 — UI Modernization | 1.5 weeks | W7 (can overlap with close) |
| D2 — Internationalization | 1 week | W8 (requires Japanese copy from Meridian) |
| D3 — Dark Mode | 0.5 weeks | W7 (typically delivered with D1) |

D1–D3 can begin in W7 under a separate work order without blocking the core engagement close.

---

## Risk & Mitigation

| Risk | Likelihood | Mitigation |
|---|---|---|
| Defect register larger than expected (>12 items) | Medium | W1 audit gates R1 scope; we will flag before starting fixes |
| IT sign-off delays beyond 48h | Low | Flagged in kickoff; Tanaka as escalation path |
| Demand data insufficient for Restocking algorithm | Low | Validated in W1 kickoff; scope amendment process agreed upfront |
| Staging environment not ready by W1 | Low | Local development environment as fallback; staging required before W5 milestone |
