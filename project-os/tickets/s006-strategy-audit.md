# S-006 Tickets — Strategy Audit

This file tracks the work approved in `specs/S-006.md`. Findings are proposals against the locked baseline, not revisions to it.

---

## T-090 — Customer-research, marketing-psychology, reverse-engineer-marketing, and marketing-ideas check; consolidated fix list

* **Status:** Open
* **Domain:** Marketing / Strategy
* **Read first:** `specs/S-006.md`, `.cursor/skills/customer-research/SKILL.md`, `.cursor/skills/marketing-psychology/SKILL.md`, `.cursor/skills/reverse-engineer-marketing/SKILL.md`, `.cursor/skills/marketing-ideas/SKILL.md`, `.agents/product-marketing.md`, `product-discovery/01-business/product-vision.md`, `product-discovery/01-business/target-market.md`, `product-discovery/01-business/competitor-analysis.md`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Findings tied to a specific locked document they support or question | Changing `product-vision.md`, `target-market.md`, or any ADR directly |
| Teardown limited to the already-approved references in `competitor-analysis.md` section A | New named competitors without Boss Rezi's input |
| Marketing ideas filtered against `product-vision.md`'s explicit Out of Scope list | Proposing blog-as-business, aggressive funnels, or design-agency framing as if they were in scope |

### Subtasks

- [ ] **T-090.1** — Run `customer-research`: do the two locked personas have real voice-of-customer evidence, or are they assumption-only? If assumption-only, note the cheapest way to get a first data point.
- [ ] **T-090.2** — Run `marketing-psychology` against home/about/contact copy: any mental model that undercuts the "honest, not hyped" brand voice, or a cheap consistent win left on the table?
- [ ] **T-090.3** — Run `reverse-engineer-marketing` as a teardown of 1–2 already-approved references (not new named rivals): a concrete play worth copying that isn't taken yet?
- [ ] **T-090.4** — Run `marketing-ideas`, filtered against `product-vision.md`'s Out of Scope list. Most generic ideas won't fit — that's expected.
- [ ] **T-090.5** — Consolidate T-090.1–.4 into one fix list, separating "fits locked direction" from "would need an ADR change." Update `AVAILABLE_TICKETS.md`.

---
