# S-003 Tickets — Marketing Content Audit

This file tracks the work approved in `specs/S-003.md`. The site's live copy is not changed without Boss Rezi's approval per surface (same bar as T-084).

---

## T-087 — SEO, AI-SEO, and schema audit; consolidated fix list

* **Status:** Open
* **Domain:** Marketing / SEO / Engineering
* **Read first:** `specs/S-003.md`, `.cursor/skills/seo-audit/SKILL.md`, `.cursor/skills/ai-seo/SKILL.md`, `.cursor/skills/schema/SKILL.md`, `.agents/product-marketing.md`, `lib/json-ld.ts`, `content/site-meta.ts`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Read-only audit against the live site and current code | Shipping a visible copy change without Boss Rezi's approval |
| One consolidated, prioritized fix list as the deliverable | New ADR unless a finding needs one |
| Safe-to-apply fixes (schema/meta mechanics, no copy change) may ship after this ticket, on their own small PR | New pages, routes, or IA changes — flag as a recommendation, don't build it here |

### Subtasks

- [ ] **T-087.1** — Run `seo-audit` against the live site (meta, headings, sitemap/robots, title tags, internal linking). Write findings as a list: what's missing, what's wrong, what's fine.
- [ ] **T-087.2** — Run `ai-seo` against the live site (AI-answer-engine readiness: AEO/GEO/LLMO signals). Write findings the same way.
- [ ] **T-087.3** — Run `schema` against `lib/json-ld.ts` and the rendered structured data. Check it against what `seo-audit`/`ai-seo` findings expect (e.g. Person, WebSite, BreadcrumbList, CreativeWork for case pages).
- [ ] **T-087.4** — Consolidate T-087.1–.3 into one fix list: split **safe to apply directly** (schema/meta mechanics, no visible copy change) vs. **needs Boss Rezi's approval** (any visible text change). Each item names the file(s) it touches. Update `AVAILABLE_TICKETS.md` with what's ready to ship vs. pending approval.

---
