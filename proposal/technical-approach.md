# Technical Approach

**RFP #MC-2026-0417 — Meridian Components Dashboard Modernization**
**Submitted by:** Accenture
**Date:** April 24, 2026

---

## Approach Philosophy

Our engagement follows a single principle: stabilize what exists before extending it. Meridian's current system has a functional core — the previous vendor's architecture (Vue 3 + FastAPI) is sound. The problems are in completeness, not in fundamentals. We will not rebuild what works; we will finish and extend it.

Testing is a precondition, not a final step. We treat R3 (automated browser testing) as infrastructure that runs in parallel from week one, so that by the time new features are ready for production, the path to IT approval is already clear.

---

## R1 — Reports Module Remediation

**Objective:** Resolve all known and discovered defects in the Reports page, leaving it consistent with the rest of the application in behavior, API patterns, and code style.

**Audit first.** In Week 1, before making any changes, we will conduct a full module audit and produce a defect register. This register will document every issue found — not only the eight logged by Meridian's team, but any additional inconsistencies we discover. Meridian will review and prioritize this list before we begin fixes, ensuring no surprises mid-engagement.

**What we expect to find and fix:**

- *Filter wiring:* The Reports module filters (Time Period, Warehouse, Category, Order Status) are not fully wired to the API query parameters. We will align filter behavior with the established pattern used across other views — filters applied via `api.js`, reactive computed properties on derived data.
- *i18n gaps:* Key labels and status strings in the Reports view are missing translations. We will audit all user-visible strings and add entries to the existing locale files.
- *Console errors:* Browser console noise on page load will be eliminated. These are typically symptom of missing null checks, unhandled async states, or lifecycle hook misuse.
- *API pattern inconsistency:* Some Reports components call the API directly rather than through the shared `client/src/api.js` abstraction. We will refactor these to use the established pattern, reducing surface area for future bugs.
- *Options API components:* The Reports module was not migrated to Vue 3 Composition API before contract end. We will complete this migration, making the module consistent with the rest of the codebase and easier to test.
- *Empty states:* Views do not handle the case where filtered data returns zero results. We will add appropriate empty-state UI.

**Definition of done:** All items in the defect register resolved, no console errors, all filters functional, Playwright tests passing for Report flows.

---

## R2 — Restocking Recommendations

**Objective:** Deliver a new Restocking view that recommends purchase orders based on current stock levels, demand forecast, and an operator-supplied budget ceiling.

**Data sources.** The existing system already exposes the data we need:

- `/api/inventory` — current stock levels per SKU, filterable by warehouse and category
- `/api/demand` — demand forecast data
- `/api/orders` — historical order data for trend calculation

We will not introduce new data integrations. Our assumption is that the existing endpoints provide sufficient signal; if Meridian's team identifies gaps during W1 kickoff, we will scope a data amendment before R2 development begins.

**Recommendation algorithm.** The engine will classify each SKU into one of three tiers:

1. *Critical shortage* — stock below safety threshold relative to forecast demand
2. *Major shortage* — stock sufficient for near-term demand but below reorder point
3. *Preventive restock* — stock healthy but reorder would be cost-efficient at current supplier terms

Given an operator-supplied budget ceiling, the system will optimize the recommended order list — prioritizing critical shortages, then filling budget with major shortages, then preventive items. The output is a ranked list of recommended purchase orders with SKU, quantity, estimated cost, and supplier.

**User interface.** The Restocking view will follow the existing dashboard layout conventions:
- Budget input field at the top (the operator's only required input)
- Warehouse and category filters consistent with other views
- Sortable table of recommendations with priority tier, quantity, and estimated cost
- Running total that updates as the operator adjusts the budget or filters
- CSV export of the current recommendation set

**Definition of done:** Restocking view accessible from main navigation, recommendations generated correctly for all three warehouses, budget ceiling respected, Playwright tests passing.

---

## R3 — Automated Browser Testing

**Objective:** Establish end-to-end browser test coverage for critical user flows, giving Meridian's IT team the confidence to approve production changes.

**Tool.** We will use Playwright, which is already configured as an MCP server in this repository. This means the same tooling used to verify features during development also produces the test suite — tests are written against the running application, not against mocks.

**Critical flows covered:**

| Flow | Why it's critical |
|---|---|
| Browse inventory by warehouse and category | Core daily operation for Tanaka's team |
| Apply filters in the Reports view | The most-reported defect area; regression risk is high |
| Generate a Restocking recommendation | New capability; must be verified before IT approval |
| Navigate between all main views | Catches routing regressions that affect all users |

**Delivery timing.** Test development begins in W2, in parallel with R1 fixes. By W5, when R1 is complete, the test suite is also complete — so IT can review reports, tests, and the R2 feature together, without a separate testing cycle.

**Scope boundary.** Tests run against `localhost:3000`. CI pipeline integration (GitHub Actions, etc.) is outside the current scope but can be added as a discrete work item if Meridian's IT team requests it.

**Definition of done:** All four critical flows covered, tests passing consistently against the local development environment, test files committed to the repository with a README on how to run them.

---

## R4 — Architecture Documentation

**Objective:** Deliver a current-state architecture overview suitable for handoff to Meridian IT, in a format that requires no special tooling to view.

**Format.** A self-contained interactive HTML file — opens in any browser, no dependencies. It will include:

- Component diagram: frontend views, shared components, API client, backend routes, data layer
- Data flow: how a user action in Vue propagates to FastAPI and back
- API endpoint reference: all current endpoints with filters, response shapes, and known quirks
- Tech debt inventory: incomplete Options API migration, JSON-file data layer limitations, missing test coverage areas (as a baseline for future teams)

**Timing.** R4 is our first deliverable, completed by end of Week 1. Delivering the architecture overview before we make any changes gives both our team and Meridian IT a shared baseline — and surfaces any surprises (undocumented endpoints, config differences between environments) before they become blockers.

**Definition of done:** HTML file delivered to Meridian IT, reviewed and accepted by IT contact before end of W1.

---

## D1–D3 — Desired Requirements

These items are evaluated but not mandatory. We scope them as a follow-on phase, delivered after R1–R4 sign-off, under a separate work order.

**D1 — UI Modernization.** We will refresh the visual layer using design tokens (CSS custom properties for color, spacing, and typography). Component markup will not be restructured — the goal is a coherent visual update, not a rebuild. Estimated: 1.5 weeks.

**D2 — Internationalization.** The application uses vue-i18n. We will extend the existing translation files to cover all views currently missing translations, with Japanese as the priority language for the Tokyo team. Estimated: 1 week, assuming Meridian provides Japanese copy review.

**D3 — Dark Mode.** Implemented as a CSS custom property theme toggle with a user preference persisted in localStorage. No JavaScript runtime logic required for the theme itself — the toggle simply swaps a `data-theme` attribute on the document root. Estimated: 0.5 weeks, typically delivered alongside D1.

---

## Assumptions and Constraints

| # | Assumption |
|---|---|
| A1 | Meridian provides repository access and a staging environment by the start of W1 |
| A2 | The existing JSON data files in `server/data/` are authoritative — no database migration is in scope |
| A3 | Weekly 1-hour review sessions with R. Tanaka throughout the engagement |
| A4 | IT sign-off turnaround: maximum 48 hours after test report delivery |
| A5 | Demand forecast data from `/api/demand` is sufficient for the Restocking algorithm; no new data sources required |
| A6 | Japanese copy for D2 (if ordered) is reviewed and approved by Meridian's Tokyo team |
| A7 | CI pipeline integration for Playwright tests is out of scope for R3 |

Material deviations from these assumptions may require scope or timeline adjustment, which we will flag immediately upon discovery.
