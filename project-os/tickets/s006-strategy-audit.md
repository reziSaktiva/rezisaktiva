# S-006 Tickets — Strategy Audit

This file tracks the work approved in `specs/S-006.md`. Findings are proposals against the locked baseline, not revisions to it.

---

## T-090 — Customer-research, marketing-psychology, reverse-engineer-marketing, and marketing-ideas check; consolidated fix list

* **Status:** Open (T-090.1 to T-090.5 audited 2026-12-07; fix list awaits Boss Rezi's decisions; `AVAILABLE_TICKETS.md` is updated by the orchestrator)
* **Domain:** Marketing / Strategy
* **Read first:** `specs/S-006.md`, `.cursor/skills/customer-research/SKILL.md`, `.cursor/skills/marketing-psychology/SKILL.md`, `.cursor/skills/reverse-engineer-marketing/SKILL.md`, `.cursor/skills/marketing-ideas/SKILL.md`, `.agents/product-marketing.md`, `product-discovery/01-business/product-vision.md`, `product-discovery/01-business/target-market.md`, `product-discovery/01-business/competitor-analysis.md`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Findings tied to a specific locked document they support or question | Changing `product-vision.md`, `target-market.md`, or any ADR directly |
| Teardown limited to the already-approved references in `competitor-analysis.md` section A | New named competitors without Boss Rezi's input |
| Marketing ideas filtered against `product-vision.md`'s explicit Out of Scope list | Proposing blog-as-business, aggressive funnels, or design-agency framing as if they were in scope |

### Subtasks

- [x] **T-090.1** — Run `customer-research`: do the two locked personas have real voice-of-customer evidence, or are they assumption-only? If assumption-only, note the cheapest way to get a first data point. Findings below.
- [x] **T-090.2** — Run `marketing-psychology` against home/about/contact copy. Findings below.
- [x] **T-090.3** — Run `reverse-engineer-marketing` as a teardown of 1–2 already-approved references. Findings below (local-doc teardown; see its evidence note).
- [x] **T-090.4** — Run `marketing-ideas`, filtered against `product-vision.md`'s Out of Scope list. Findings below.
- [x] **T-090.5** — Consolidated fix list below. The `AVAILABLE_TICKETS.md` update is left to the orchestrator (not edited in this lane). Ticket stays Open until Boss Rezi decides on the fix list.

---

## Method and evidence note

Read-only audit of local documents and the three copy files (`content/home.ts`, `about.ts`, `contact.ts`, as of 2026-12-07). No live site visits and no web research were used, so nothing below is claimed about how the reference sites look today. Where a statement comes from `competitor-analysis.md`, it is labelled as recorded, not observed. Any visible copy change is a proposal that needs Boss Rezi's approval per surface (same bar as T-084).

---

## T-090.1 — Customer research: are the personas evidenced?

**Verdict: assumption-only.** Both personas rest on synthesis plus Boss Rezi's validation, with no outside voice yet.

| # | Finding | Evidence | Locked doc it supports or questions |
|---|---------|----------|--------------------------------------|
| 1 | The user baseline says so itself: "Baseline evidence = assumptions + Boss Rezi validation; live journey confidence remains medium until draft/live + lightweight research." | `product-discovery/03-user/insights.md` (Key Observation 6) | Supports `target-market.md` (personas are labelled as assumption-led, not misrepresented) |
| 2 | The "customer language" in `.agents/product-marketing.md` is not voice-of-customer. The two quoted questions are copied from the persona sections of `target-market.md`, so they are Rezi's own phrasing of what founders and POs might think. | `.agents/product-marketing.md` (Customer Language) vs `target-market.md` (Persona 1 and 2, "Question in mind") | Questions the "verbatim" label in `product-marketing.md`; does not question the baseline |
| 3 | No testimonial or recommendation is captured. `product-marketing.md` already flags it as a gap, not a decision. | `.agents/product-marketing.md` (Proof Points: "Testimonials: None captured yet") | Supports `success-metrics.md` (Pre-Validation, no numeric targets) |
| 4 | The research plan already exists and has not run: assumption A6 "3–5 short conversations with founders/POs / peers in the SEA network". `success-metrics.md` separately asks for 3–5 people for the spontaneous-recall check. | `product-discovery/03-user/discovery-plan.md` (A6, optional research); `insights.md` (A6 "Planned"); `success-metrics.md` (Spontaneous recall) | Supports `insights.md` A6 and A4 ("If hiring becomes the main opportunity source → ADR") |

**Cheapest first data point (fits locked direction):** merge the two existing 3–5-person plans into one short session per person: show the Home for about a minute, then ask (1) "What does Rezi do, in your words?" (recall check) and (2) "What would you want to know before writing to him?" (evaluation question). Record the wording they use. One person from each persona is enough to start. This costs about 20 minutes per person and needs no new tooling.

**Second cheap source:** the first real contact-form messages. The form already collects a `need` choice (`hiring`, `product`, `build`, `ai`, `other`) and a free-text "what's in the way" field in `content/contact.ts`. Log each message in the qualified-outreach quality log that `success-metrics.md` already calls for. Not verified in this audit: whether the `need` value reaches the delivered email (the Route Handler in `app/api/contact/` was not read). Check before relying on it.

**Persona balance signal to watch:** if the log shows `hiring` dominating, `insights.md` A4 requires an ADR before the site shifts its message.

---

## T-090.2 — Marketing psychology against Home, About, and Contact copy

**Verdict: the copy is consistent with "honest, not hyped".** No urgency, scarcity, countdown, or fake social proof anywhere in the three files. Findings below are small and mostly about what is missing.

### What works (supports `product-marketing.md` Brand Voice and `product-vision.md` Out of Scope on aggressive funnels)

| Mental model | Where | Why it fits |
|--------------|-------|-------------|
| Candor as a trust signal (costly signalling) | `contact.ts` intro: "I'll tell you plainly whether I'm the right person for it, what I'd do first, and what I'd leave out." | Admits he may say no. This is the strongest honest-voice line on the site. |
| Specificity over adjectives | `home.ts` lede: "From headless WordPress migrations to real-time auctions." | Named kinds of work, not "passionate builder". |
| Verifiable claim | `about.ts` body: "The 50+ behind this site are public." | A claim the visitor can check, which is the ADR vault proof point. |
| Friction reduction (lowers the effort of the first step) | `contact.ts`: "A few honest lines are plenty." and "Rough notes are fine." Optional company field. | Soft CTA per `product-vision.md`; lowers the barrier without pressure. |
| Business framing (cost and value) | `about.ts` body: Business Management degree, "I judge a feature by its cost and value". | Supports the product-builder story in `ADR-002` rather than the stack-CV story. |

### Findings that undercut or leave a cheap win (all need Boss Rezi's approval before any copy change)

| # | Finding | Evidence | Locked doc it supports or questions |
|---|---------|----------|--------------------------------------|
| P1 | **"Product builder" does not appear on Home, About, or Contact.** The hero reads "Senior web engineer. [N] years shipping fullstack products."; About says "I lead architecture and code review on web products". The locked brand story is "Product builder"; `product-marketing.md` lists "product builder" as a term the brand owns. The problem chain in `problem-statement.md` names the default "developer" framing as the thing to avoid. Visitors see "engineer" first and have to infer "product builder" from the Business Management and cost-and-value line. ADR-054 point 4 left hero wording open for T-084.2 and Boss Rezi approved the current wording on 2026-11-23, so this is a question about an approved choice, not a defect. | `content/home.ts` heroLines, `content/about.ts` lead; `product-vision.md` (Product Positioning table, "Brand story"); `.agents/product-marketing.md` (Words to use, Terms we own); `target-market.md` (Persona 1 "Risk of wrong message") | Questions ADR-002 positioning vs the approved hero; supports brand-recall success criterion in `product-vision.md`. See open question 1. |
| P2 | **Hiring is listed before building.** Home contact title: "Hiring, or building something?". Contact intro leads with "If you're hiring for a web engineering role" and the first need option is "Hiring / a role". Hiring manager is a secondary audience; founder/PO is primary. | `content/home.ts` contactTitle; `content/contact.ts` intro, `needs`; `target-market.md` (Secondary Target Markets); `insights.md` A1 ("monitor tone bias in copy") | Questions the order only, not the content. `insights.md` A1 asks for exactly this monitoring. |
| P3 | **No expectation after sending.** The page says "I reply by email" and the success state says "Thanks. I'll reply by email." with no timeframe. Uncertainty after a commitment is a known source of drop-off. A reply-time line would help, but only if it is a fact. The T-083 contract forbids "hours or availability that are not facts", so a true reply window is allowed; an invented one is not. | `content/contact.ts` intro and `sentBody`; `project-os/tickets/s002-monolith-redesign.md` (T-083 Contract) | Supports T-083 contract and `product-marketing.md` tone for errors and replies ("plain, gives a direct fallback"). Needs Boss Rezi to state a real window. |
| P4 | **No third-party voice anywhere.** The only social proof is self-reported (years, ADR count). That is honest, but it leaves the "Can he work with my team?" objection answered only by Rezi himself. One real, consented line from a past employer or client would be the cheapest consistent win. Do not invent or paraphrase one. | `.agents/product-marketing.md` (Objections table, Testimonials gap); `content/home.ts`, `about.ts`, `contact.ts` (no third-party quote) | Supports `product-marketing.md` gap flag; a new Home block would conflict with ADR-054 (see fix list B3). |
| P5 | Minor: CTA labels are generic ("Get in touch", "Hubungi saya"). This is line-level copy, so it belongs to S-004 (T-088), not this audit. Noted only so it is not lost. | `content/home.ts` contactCta | Out of scope for S-006 per `specs/S-006.md` |

---

## T-090.3 — Teardown of approved references (`competitor-analysis.md` section A)

**Evidence limit:** based on what `competitor-analysis.md` records for each reference, plus the site's own copy. The reference sites were not opened. No new named competitors were added. Facts about the references below are "as recorded in the baseline", not freshly observed.

### Reference 1 — bepatrickdavid.com (recorded role: persona, case, memorable "available")

| Play (as recorded) | Taken by rezisaktiva? | Notes |
|--------------------|-----------------------|-------|
| Curated case | Yes — Work cards and case pages | Supports `competitor-analysis.md` lesson order (presence). |
| Brand presence | Yes — About on Home, Quick Info, portrait | Done through ADR-040 and the Monolith redesign. |
| **Soft, memorable availability signal** | **No** | The baseline lists "soft availability" as something to take. The site has a "Right now" label on Contact (`nowLabel`) and a Now line on About (ADR-037), but no dated statement of whether Rezi is open to new work. T-083 allows availability only when it is a fact. This is a Boss Rezi decision about a true statement, not a copy-writing task. |
| *Do not copy:* designer or agency framing; award-chase | Respected | No such framing in the three copy files. |

### Reference 2 — lauren-waller.com (recorded role: clean IA, one credible claim, proof on the surface)

| Play (as recorded) | Taken by rezisaktiva? | Notes |
|--------------------|-----------------------|-------|
| Clean IA: Work / About / Contact | Yes | Home, Work, Workflow, Contact. |
| One credible claim | Partly | Hero states the claim ("Senior web engineer. ... fullstack products."), but it is the engineer claim, not the locked product-builder claim (see P1). |
| **Concrete proof on the surface** | **Partly** | The lede names kinds of work but no outcome. Verified outcomes already exist in `content/data/projects.json` ("~500 recipes ... in 1–2 days, with SEO kept through structured data"; "770+ commits"). The Work cards on Home may already show them. Not checked against the rendered Home in this audit. |

**Play worth taking (fits locked direction):** put one verified outcome next to the hero claim, reusing a fact already in `projects.json` (for example the ~500-recipe migration). This serves the highest-priority lesson, clarity (ADR-006 order clarity → presence → craft), and adds no new claims. Needs Boss Rezi's approval as visible copy; first confirm the rendered Home does not already show it in the Work cards.

---

## T-090.4 — Marketing ideas, filtered against Out of Scope

Filter used: `product-vision.md` Out of Scope (no design portfolio or agency, no store, no aggressive funnel / hard pricing / heavy lead magnet, no large blog as the main focus, no "designer" identity), plus `business-model.md` ("Active distribution ... not an MVP cost ... can follow later") and `competitor-analysis.md` ("Differentiation not pursued": Awwwards as KPI, productized pricing).

### Ideas that fit (idea numbers from `marketing-ideas`)

| Idea | How it maps to this site | Why it fits | Status |
|------|--------------------------|-------------|--------|
| Customer language (#139) | Capture wording from the 3–5 conversations in T-090.1 into `product-marketing.md` | Pure research; no public surface | Fits; do first |
| Referrals (#137) | Make the single URL easy to forward after a good conversation (already one URL, bilingual) | Matches "one public source of truth" (`product-vision.md`) and the peer/community role | Fits; no build needed |
| Review sites (#123–130 range) | A LinkedIn recommendation from a past colleague or client, linked as a satellite | LinkedIn stays a satellite per `competitor-analysis.md`; answers the testimonial gap (P4) | Fits; Rezi's own action |
| Powered-by marketing (#87) | A small credit on client work Rezi built, only with the client's consent | Passive, honest, no funnel | Fits only with consent; low priority |
| Engineering as marketing (#15) | The public ADR vault already is this | Already taken (Workflow page, 50+ ADRs) | Done; keep current |

### Ideas deferred (allowed later, not now)

| Idea | Why deferred | Locked doc |
|------|--------------|------------|
| LinkedIn audience building, community posting (#35 to #44 range) | Active distribution is "not yet — optional later" | `business-model.md`; `product-marketing.md` (Social: not an active channel) |
| Short writing about the build process (content formats) | The vision allows it as long-term growth, not as the main focus; a blog channel would need its own decision | `product-vision.md` (Long-Term Vision, Out of Scope) |
| Meetup or conference talks (#65 to #72 range) | Supports peer/community role but is an active-distribution effort | `target-market.md` (peer role "not a CTA driver") |

### Ideas rejected as conflicting with locked direction

| Idea family | Conflict |
|-------------|----------|
| Free tools, calculators, lead magnets, email sequences (#14 to #22, #45 to #53) | "Heavy lead magnet" and aggressive funnel are Out of Scope |
| Paid ads, retargeting (#23 to #34) | `product-marketing.md` Paid Ads: N/A |
| Product Hunt, launches, giveaways, lifetime deals (#77 to #86) | Rezi is not a SaaS product; "store / public SaaS" and "aggressive sales funnel" are Out of Scope |
| Comparison and alternative pages, marketing jiu-jitsu (#11 to #13) | Would require naming competitors; the framework keeps LinkedIn, GitHub, and others as unnamed categories |
| Programmatic SEO, glossary, blog as acquisition (#1 to #10) | "Large blog/media as the main focus" is Out of Scope; SEO belongs to S-003 |
| Pricing, packages, productized offers | ADR-008 (pricing N/A) |
| Awards as strategy (#110 to #122 range) | `competitor-analysis.md`: Awwwards as core KPI is not pursued |
| Agency or designer positioning, portfolio-as-service pages | Out of Scope; `product-marketing.md` anti-persona |

Most of the 139 ideas assume a SaaS product with a funnel. That is expected, not a skill failure. The idea bank adds nothing beyond the items in the first table.

---

## Consolidated Fix List (T-090.5)

Summary: the locked direction holds up. There is no finding that proves the baseline wrong. The main gap is evidence, because the personas are still assumption-only. Two copy questions (P1, P2) are about alignment between approved copy and the locked brand story.

### A. Fits locked direction (no ADR change)

Items marked "copy approval" change visible text and need Boss Rezi's approval per surface before anyone edits `content/`.

| # | Item | Type | Source | Supports or questions |
|---|------|------|--------|----------------------|
| A1 | Run the A6 lightweight research: 3–5 people, one script combining the recall check and "what would you want to know before writing?"; at least one founder and one PO | Research (Rezi's action) | T-090.1 #4 | `discovery-plan.md` A6; `success-metrics.md` recall check |
| A2 | Log real contact-form messages in the qualified-outreach quality log; first verify the `need` value reaches the email | Process + check | T-090.1 | `success-metrics.md` NS-2 |
| A3 | Replace the "verbatim" customer-language entries in `.agents/product-marketing.md` with wording captured in A1; use the Learnings table, which is empty | Docs, no ADR | T-090.1 #2 | `.agents/product-marketing.md` |
| A4 | Collect one consented testimonial or LinkedIn recommendation from a past employer or client; never invent or paraphrase | Research (Rezi's action) | T-090.2 P4, T-090.4 | `product-marketing.md` gap |
| A5 | Decide whether "product builder" should be named on Home or About (hero or lede, or the About lead) | **Copy approval** | P1 | ADR-002; `product-vision.md` positioning |
| A6 | Consider placing one verified outcome from `projects.json` beside the hero claim, after checking the rendered Work cards | **Copy approval** | T-090.3 (Lauren) | ADR-006 clarity |
| A7 | Consider balancing hiring-first order in the Home contact title, Contact intro, and `needs` list | **Copy approval** | P2 | `insights.md` A1 |
| A8 | If Boss Rezi has a real reply window, add one factual line to the Contact page and sent state | **Copy approval** | P3 | T-083 contract (facts only) |
| A9 | Optional: a "Now"-style dated availability statement, only if true and kept current | **Copy approval** | T-090.3 (Patrick) | `competitor-analysis.md` row 1 take; T-083 contract |
| A10 | Make forwarding the single URL easy and ask for a LinkedIn recommendation after good engagements | Rezi's own action | T-090.4 | `product-vision.md` mission |

### B. Would need an ADR change (or an explicit decision first)

| # | Item | Why an ADR is needed | Locked doc |
|---|------|----------------------|-----------|
| B1 | Start active distribution (LinkedIn posting, community, talks) | The baseline says "not yet — optional later"; a start changes the business model's cost assumptions | `business-model.md`; ADR-009 |
| B2 | Run a writing or build-notes channel | Vision allows it only as a later, non-core addition; a regular channel changes the content model and SSG shape | `product-vision.md` Long-Term Vision; ADR-015 |
| B3 | Add a testimonial or proof block to Home | Home IA is fixed as hero, About, Work cards, footer | ADR-054 point 4 (amends ADR-032, ADR-038) |
| B4 | Shift site weight toward hiring if A2 shows hiring dominates | The baseline requires an ADR if hiring becomes the main opportunity source | `insights.md` A4; ADR-005 |
| B5 | Change the hero from engineer-led to product-builder-led *and* alter the approved hero wording as a locked decision | Only an ADR if Boss Rezi considers the 2026-11-23 hero approval a locked decision. ADR-054 left wording open, so A5 is the default route. | ADR-054 point 4; ADR-002 |

### Rejected (conflicts with locked direction, not for implementation)

Lead magnets and free-tool funnels, paid ads, launch and giveaway campaigns, comparison pages naming competitors, blog-as-acquisition and programmatic SEO, pricing or packages, awards as strategy, and agency or designer framing. Details are in the T-090.4 rejected table.

### Open questions for Boss Rezi

1. **Hero versus the product-builder story (P1).** Do you want "product builder" visible on Home or About, or is "Senior web engineer" an intentional choice? If intentional, should the ADR-002 brand-story line stay as the strategic layer only?
2. **Reply window (P3).** Is there a real reply time you can commit to? If not, A8 is dropped.
3. **Availability line (A9).** Do you want any dated availability statement at all?
4. **A1 research.** Do you want to run the 3–5 conversations yourself, and should the results go into `insights.md` or only into `product-marketing.md` Learnings?

**Next step:** Boss Rezi picks which A items to approve. A1 to A4 and A10 need no copy review. A5 to A9 each need copy approval. B items stay parked unless Boss Rezi opens an ADR.
