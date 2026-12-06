# T-087.2 — AI-SEO (AEO/GEO/LLMO) Audit Findings

Checked against the `ai-seo` skill. Goal per `.agents/product-marketing.md`: get cited/recommended when a founder/PO asks an AI assistant something like "find me a fullstack product builder in SEA" or "who is Rezi Saktiva."

## What's fine (no action)

- **No crawler blocking** — `robots.txt` is `Allow: /` for `User-Agent: *`, which covers GPTBot, ClaudeBot (Brave), PerplexityBot, Google-Extended, and Bing/Copilot's crawler. Nothing is deliberately hidden from AI engines.
- **Content is server-rendered (SSG)** — verified with a plain `curl` (no JS execution): the hero text, about section, and work outcomes are all present in the raw HTML. AI crawlers that don't execute JavaScript (most don't) can read the full page on the first fetch — this is the single biggest agent-readiness factor and it's already correct.
- **One clear identity statement exists** — the home hero + about section give a concise, consistent answer to "who is this and what do they do" (product builder, fullstack, ~6 years, AI-orchestration edge) that an AI engine could lift as a citation.
- **Per the product-marketing context**, Google AI Overviews mostly reward standard SEO (handled in T-087.1); this findings file focuses on the non-Google engines (ChatGPT, Perplexity, Claude/Brave) that reward extractable structure.

## Findings (prioritized)

| # | Priority | Finding | Fix | Touches |
|---|----------|---------|-----|---------|
| 1 | Medium | No `llms.txt` | Optional/emerging, not an established requirement (per skill's own caveat) — but cheap to add: a short machine-readable summary (who, what, proof points, contact) at `/llms.txt`. Would need a new static file or route. **Flag for Boss Rezi**: worth doing, not urgent. | new `public/llms.txt` or `app/llms.txt/route.ts` |
| 2 | Medium | No single page states quantified proof points in one extractable block (e.g. "~6 years, 50+ ADRs, 770+ commits, ~500 recipes migrated in 1–2 days") | These numbers exist, scattered across case pages and About. A short, well-structured summary block (even just in `llms.txt` per #1) would let an AI engine cite exact figures instead of paraphrasing. Low effort once #1 exists; **this is a copy-adjacent decision — needs Boss Rezi's call**, not something to ship silently. | content, pending approval |
| 3 | Low | No Search Console / Bing Webmaster Tools / Brave index submission confirmed | Can't verify from this agent whether the site is indexed by Bing (Copilot) or Brave (Claude) — both need manual account access. **Flag as a manual follow-up**, not a code fix. | N/A — manual, Boss Rezi's accounts |

## Bottom line

The two factors that matter most — crawler access and JS-free readability — are already correct, which is the hard part most sites get wrong. The remaining upside is a lightweight `llms.txt` with the proof points already scattered across the site consolidated into one citable block. That's a copy decision, not a code fix, so it needs Boss Rezi's go-ahead before anything ships.
