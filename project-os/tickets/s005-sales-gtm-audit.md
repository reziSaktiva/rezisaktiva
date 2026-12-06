# S-005 Tickets — Sales & GTM Audit

This file tracks the work approved in `specs/S-005.md`. Locked constraint: no public pricing, no hard-sell funnel (ADR-007, ADR-008) — do not treat any upstream skill's default sales motion as applicable here without checking it against that first.

---

## T-089 — Sales-enablement framing check within the locked soft-CTA model; consolidated fix list

* **Status:** Open
* **Domain:** Marketing / Sales & GTM
* **Read first:** `specs/S-005.md`, `.cursor/skills/sales-enablement/SKILL.md`, `.cursor/skills/pricing/SKILL.md`, `.cursor/skills/prospecting/SKILL.md`, `.cursor/skills/competitor-profiling/SKILL.md`, `.agents/product-marketing.md`, `product-discovery/01-business/business-model.md`, `product-discovery/01-business/pricing-strategy.md`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Read-only audit, soft-CTA model stays locked | Any public pricing, rate card, or package page (ADR-008) |
| One consolidated fix list, split "fits the model" vs. "needs an ADR change" | Outbound prospecting campaigns or a sales funnel (ADR-007) |
| Flag pricing/prospecting conflicts instead of silently skipping or silently applying them | Shipping a visible copy change without Boss Rezi's approval |

### Subtasks

- [ ] **T-089.1** — Run `sales-enablement` against Work case pages and Contact: do they let a hiring manager/project client self-qualify before reaching out? Write findings.
- [ ] **T-089.2** — Check `pricing` and `prospecting` against the locked business model; write down what conflicts (would need an ADR change) vs. what's already compatible as-is.
- [ ] **T-089.3** — Check `competitor-profiling` only if a specific company (not a named rival category) becomes relevant; otherwise note "not applicable, see `competitor-analysis.md`."
- [ ] **T-089.4** — Consolidate into one fix list. Update `AVAILABLE_TICKETS.md`.

---
