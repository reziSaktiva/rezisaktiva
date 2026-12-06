# S-004 Tickets — Content & Copy Audit

This file tracks the work approved in `specs/S-004.md`. No live copy changes without Boss Rezi's approval per surface.

---

## T-088 — Copy-editing, copywriting, and content-strategy audit; consolidated fix list

* **Status:** Open
* **Domain:** Marketing / Content
* **Read first:** `specs/S-004.md`, `.cursor/skills/copy-editing/SKILL.md`, `.cursor/skills/copywriting/SKILL.md`, `.cursor/skills/content-strategy/SKILL.md`, `.agents/product-marketing.md`, `content/home.ts`, `content/about.ts`, `content/workflow.ts`, `content/contact.ts`, `content/work.ts`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Read-only audit against live copy | Shipping a visible copy change without Boss Rezi's approval |
| One consolidated fix list as the deliverable | New ADR unless a finding needs one |
| Every fix-list item flagged as needing approval (no "safe to apply" category for copy) | New pages or IA changes — flag, don't build |

### Subtasks

- [ ] **T-088.1** — Run `copy-editing` against home, about, workflow, work index, case pages, contact. Write findings: what's weak, redundant, or unclear.
- [ ] **T-088.2** — Run `copywriting` on anything T-088.1 flags as needing a rewrite, not just a trim.
- [ ] **T-088.3** — Run `content-strategy` against `product-discovery/01-business/`: is anything in the locked vision/target-market missing from the live site's content?
- [ ] **T-088.4** — Consolidate into one fix list, each item naming the surface/file and the specific proposed change. Update `AVAILABLE_TICKETS.md`.

---
