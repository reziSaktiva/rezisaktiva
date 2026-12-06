# T-087.3 — Schema (Structured Data) Audit Findings

Checked `lib/json-ld.ts` against the `schema` skill's current Google-feature-support guidance, plus live verification (home + one case page) that the JSON-LD actually renders server-side and parses.

## What's fine (no action)

- **JSON-LD, not microdata** — matches Google's recommended format, in `<head>`, server-rendered (confirmed live, not JS-injected).
- **`@graph` with stable `@id` references** — `Person`, `WebSite`, and page nodes cross-reference each other (`isPartOf`, `about`, `author`, `mainEntity`) correctly. This is a more connected graph than most sites bother with.
- **Correct type choice for a personal brand** — `Person` + `WebSite` (not `Organization`), matching the product-marketing positioning ("product builder," not a company). Right call per Google's own guidance for individual sites.
- **No retired-feature markup** — no `FAQPage` (Google retired FAQ rich results May 2026), no `HowTo` (retired 2023), no `WebSite.potentialAction/SearchAction` (sitelinks search box retired Nov 2024). Nothing here is chasing a dead rich result.
- **`BreadcrumbList` present where it should be** — Workflow, Contact, Work index, and every case page. Correctly omitted on Home (root page doesn't need one).
- **Case pages carry `CreativeWork`** with `name`, `description`, `dateCreated`, `author`, `url`, and `sameAs` (live links) — accurate, not over-claimed.
- Live-verified on `/en` (Person, WebSite, WebPage) and `/en/projects/cook-it-real-good` (Person, WebSite, WebPage, BreadcrumbList, CreativeWork) — both parse and match what the code builds.

## Findings (prioritized)

| # | Priority | Finding | Fix | Touches |
|---|----------|---------|-----|---------|
| ~~1~~ | — | ~~`Person` node has no `image`~~ | **Corrected, not a gap.** `lib/json-ld.test.ts` already locks this on purpose: `personNode()` deliberately omits `image` because the About artwork is a stylized/anonymized placeholder, not an identifiable portrait of Rezi (alt text: "eyes redacted"). The audit's first pass missed that test; implementing it was caught by `pnpm test` and reverted before shipping. | `lib/json-ld.ts` (reverted) |
| 2 | Low | `CreativeWork` nodes have no `image` | Add `image: item.imageSrc` (the case hero screenshot, already in `WorkItem`) in `creativeWorkNode()`. Data already exists, just wasn't wired into the graph. No test blocks this. **Committed — PR #120, not yet merged.** | `lib/json-ld.ts` |
| 3 | Low | Not validated against Google's Rich Results Test live | This agent didn't run the external validator (risk of interactive-form/CAPTCHA issues in an automated browser session). **Flag as a manual follow-up**: paste a page URL into https://search.google.com/test/rich-results. | N/A — manual |

## Bottom line

The structured data is already more complete and more correctly scoped (no retired-feature chasing) than most sites this size — including a deliberate, test-locked decision to *not* claim a real portrait where there isn't one. `CreativeWork.image` was the one real, safe gap and is now committed (PR #120, not yet merged).
