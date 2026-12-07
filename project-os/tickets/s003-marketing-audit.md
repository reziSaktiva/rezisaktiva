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

- [x] **T-087.1** — Run `seo-audit` against the live site (meta, headings, sitemap/robots, title tags, internal linking). Findings: [`s003-findings/seo-audit.md`](s003-findings/seo-audit.md).
- [x] **T-087.2** — Run `ai-seo` against the live site (AI-answer-engine readiness: AEO/GEO/LLMO signals). Findings: [`s003-findings/ai-seo.md`](s003-findings/ai-seo.md).
- [x] **T-087.3** — Run `schema` against `lib/json-ld.ts` and the rendered structured data. Findings: [`s003-findings/schema.md`](s003-findings/schema.md).
- [x] **T-087.4** — Consolidated fix list below. Safe items #2 and #3 shipped in PR #120 (merged). #1 stays rejected. #4 and #5 are drafted in `public/llms.txt`, awaiting Boss Rezi's wording approval. T-087 stays Open.

---

## Consolidated Fix List (T-087.4)

Three audits, one live site, no major gaps — the SEO/schema foundation is already solid. Everything below is incremental.

### Safe to apply directly (no visible copy change, mechanics only)

| # | Item | File(s) | Source | Status |
|---|------|---------|--------|--------|
| ~~1~~ | ~~Add `Person.image`~~ | — | schema #1 | **Rejected** — `lib/json-ld.test.ts` locks this on purpose: the About artwork is not an identifiable portrait (eyes redacted). Caught by `pnpm test`, reverted. |
| 2 | Add `CreativeWork.image` per case, using the existing `WorkItem.imageSrc` | `lib/json-ld.ts` | schema #2 | ✅ Merged — PR #120 |
| 3 | Add `lastModified` to sitemap entries (build time, every entry) | `app/sitemap.ts` | seo-audit #1 | ✅ Merged — PR #120 |

Verified: `pnpm typecheck`, `pnpm lint` (0 errors), `pnpm test` (92/92 passed) all clean after these two changes.

### Needs Boss Rezi's approval (visible content, new file, or account access)

| # | Item | What it needs | Source | Status |
|---|------|----------------|--------|--------|
| 4 | Add `/llms.txt` with a short machine-readable identity + proof-points summary | New file; wording is a copy decision | ai-seo #1 | Draft prepared in `public/llms.txt`, awaiting Boss Rezi's wording approval |
| 5 | Consolidate scattered proof-point numbers (career years from June 2020, 50+ ADRs, 770+ commits, ~500 recipes) into one citable block (inside #4) | Copy decision | ai-seo #2 | Draft prepared in `public/llms.txt`, awaiting Boss Rezi's wording approval |

### Manual follow-ups (outside this agent's tool access)

- Run PageSpeed Insights / Search Console Core Web Vitals check (seo-audit #2)
- Confirm Bing Webmaster Tools / Brave index coverage (ai-seo #3)
- Validate live pages in Google's Rich Results Test (schema #3)

**Next step:** Boss Rezi reviews the `public/llms.txt` wording (#4 and #5). Those two items are not approved and are not done. #1 stays rejected. #2 and #3 are already merged (PR #120).

**Coupling:** `public/llms.txt` lists the case as "CIRG Skills Package". If T-088 fix #12 renames it, update the file in the same change. The file holds no year count, so it does not go stale each year.
