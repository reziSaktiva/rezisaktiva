# T-087.1 — SEO Audit Findings

Checked against the `seo-audit` skill's priority order (crawlability → technical → on-page → content → authority). Checked both code (`app/robots.ts`, `app/sitemap.ts`, `lib/page-metadata.ts`) and the live site (`https://www.rezisaktiva.space`), home + one case page (`/en/projects/cook-it-real-good`).

## What's fine (no action)

- **Crawlability** — `robots.txt` allows everything, points to `sitemap.xml`. No accidental noindex/disallow found.
- **Sitemap** — all 4 R1 surfaces × 2 locales + 5 case pages are listed, canonical URLs only.
- **Canonical + hreflang** — every page has a self-referencing canonical, `id`/`en` alternates, and `x-default` → `en`. Verified live on home and a case page.
- **Title/description** — present and sane length on every page checked (title ~30–40 chars, description ~90–150 chars — both comfortably under SERP truncation limits).
- **OpenGraph/Twitter** — `og:title`, `og:image` (1200×630), `twitter:card=summary_large_image` all present and resolve.
- **robots meta** — `index, follow` on checked pages; nothing accidentally noindexed.
- **H1 structure** — one semantic `<h1>` per page. The home hero's apparent "duplicate" text is intentional: `reveal/split-lines.tsx` renders a real `.sr-only` text node plus an `aria-hidden` decorative animation copy — correct pattern, not a bug.
- **Internal linking** — home links every case page; case pages chain via "Next project"; nav covers all surfaces. No orphan pages.

## Findings (prioritized)

| # | Priority | Finding | Fix | Touches |
|---|----------|---------|-----|---------|
| 1 | Low | Sitemap entries have no `<lastmod>` | Added `lastModified` (build-time date) to every route in `app/sitemap.ts`. **Committed — PR #120, not yet merged.** | `app/sitemap.ts` |
| 2 | Low | No automated Core Web Vitals check in this audit | Run PageSpeed Insights / Search Console manually (no API key available to this agent) — flag as a manual follow-up, not a code fix | N/A — manual |
| 3 | Info | Case pages reuse the site-wide OG image, not a per-project screenshot | Already a documented decision in code (`lib/page-metadata.ts`: "Share card = site asset; per-work OG is not a blocker") — not a gap, just confirming it's intentional | N/A |

## Bottom line

Technical SEO foundation is solid — canonicalization, hreflang, sitemap, robots, and on-page metadata are all correctly implemented. The only concrete fix is adding `lastmod` to the sitemap (safe to apply directly, no copy change). Core Web Vitals need a manual check outside this agent's tool access.
