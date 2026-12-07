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

- [x] **T-089.1** — Run `sales-enablement` against Work case pages and Contact: do they let a hiring manager/project client self-qualify before reaching out? Findings: [T-089.1 findings](#t-0891-findings--sales-enablement-on-case-pages-and-contact) below.
- [x] **T-089.2** — Check `pricing` and `prospecting` against the locked business model; write down what conflicts (would need an ADR change) vs. what's already compatible as-is. Findings: [T-089.2 findings](#t-0892-findings--pricing-and-prospecting-vs-the-locked-model) below.
- [x] **T-089.3** — Check `competitor-profiling` only if a specific company (not a named rival category) becomes relevant; otherwise note "not applicable, see `competitor-analysis.md`." Result: not applicable, see below.
- [x] **T-089.4** — Consolidate into one fix list. Update `AVAILABLE_TICKETS.md`. Fix list is written below; `AVAILABLE_TICKETS.md` updated at the end of the wave (2026-12-07).

Audit date: 2026-12-07. Read-only: no code, content, or other doc was changed. Method: the five sales/GTM skills were read as framing only; every skill default that assumes a sales motion (decks, proposals, pricing pages, outbound) was checked against ADR-007 and ADR-008 first.

---

## T-089.1 Findings — `sales-enablement` on case pages and Contact

**Adaptation.** `sales-enablement` is a B2B rep-collateral skill (decks, one-pagers, objection docs, battle cards, proposals). On this site the only fitting jobs are the *self-qualification* ones: proof a visitor can verify, an honest answer to "is this person right for me," and a low-friction way to reach out. Everything else (demo scripts, battle cards, proposals, win/loss) has no surface here and is not applicable.

**What already works (fits the soft-CTA model)**

| # | Observation | Evidence |
|---|-------------|----------|
| 1 | Each case page gives a hiring manager the facts needed to judge role fit: role (`services`), employer, year, period, stack, named outcome. | `content/work-case.ts:46-71` (labels), `:73-94` (fields); data in `content/data/projects.json` (e.g. Cook It Real Good `:121-186`) |
| 2 | Outcomes are specific and defensible, not inflated: "~500 recipes in 1–2 days", "770+ commits", "validated with 500 test users". Unfinished work is labeled as such ("2026 – in progress", "One recipe draft has been tried live"). This matches the skill's "claims reps can defend" rule. | `projects.json:15-17`, `:72-74`, `:89-92`, `:135-137`; backend outcome `:415-416` |
| 3 | Contact tells the visitor who should write (hiring for a web engineering role, or starting something and wanting a second opinion) and sets an honest-fit expectation ("whether I'm the right person… what I'd do first… what I'd leave out"). That is the objection-handling job, done in one line. | `content/contact.ts:117-119` (EN), `:62-64` (ID) |
| 4 | The form is a real pre-qualifier: a closed "What do you need?" list, optional company/site, and a details field that asks for goal, users, and blocker. No budget field, no hard sell. | `content/contact.ts:22` (ids), `:127-131` (form intro), `:150-162` (fields) |
| 5 | A fallback path exists: direct email plus LinkedIn and GitHub. | `content/contact.ts:166-170`, `content/data/links.json` |
| 6 | The Contact CTA reaches every page, including case pages, through the global footer ("Hiring, or building something?"), so a case page needs no inline sales CTA. | `content/home.ts:59-62`, `app/[locale]/layout.tsx:25` |

**Gaps (a visitor cannot yet self-qualify fully)**

| # | Gap | Who it hurts | Evidence |
|---|-----|--------------|----------|
| G1 | **Engagement type is unclear for a project client.** All six public cases are employer work at Insvire Omni Technologies. Contact's "Right now" row shows that employer, and nothing says whether Rezi takes outside projects, what kind (advice, build, role), or when. Hiring managers have the same blind spot on availability. A "no hours or availability claims" rule is already locked for Contact (T-083), so this is a deliberate omission, not an accident. | Project client, hiring manager | `content/contact.ts:9-10`, `app/[locale]/_components/contact-page.tsx:85-96`, `projects.json` `locationOrCompany` (all Insvire) |
| G2 | **Intro and form disagree on project scope.** The intro offers "a second opinion on how to build it", while the "What do you need?" list also offers "Fullstack build" and "AI and orchestration". A visitor may not know if Rezi builds for outside clients or only advises. Two valid readings, not locked anywhere I found. | Project client | `content/contact.ts:117` vs `:153-157` |
| G3 | **No "who this is not for" signal.** The anti-persona (pure designer/agency shoppers, pure "AI specialist" buyers, enterprise procurement, anyone expecting pricing) lives only in `.agents/product-marketing.md` (Objections & Anti-Personas). Nothing public helps those visitors self-disqualify before writing. | Rezi's inbox quality | `.agents/product-marketing.md` (Anti-persona paragraph) |
| G4 | **No reply expectation.** "I reply by email" and "I'll reply by email" give no timeframe, so a hiring manager cannot judge how long to wait. | Hiring manager | `content/contact.ts:119`, `:167` |
| G5 | **No CV/resume link.** Contact offers only email, LinkedIn, GitHub. A hiring manager who wants a one-page fit check has to assemble it from case pages. This is a product/IA decision, not a copy fix. | Hiring manager | `content/data/links.json` (2 links only) |
| G6 | **Case pages do not show Rezi's role inside a team.** Some state "Led" or "Tech Lead"; others (Gamestalgia, Minerank) do not say whether it was solo or team work. The "Can he work with my team?" objection is answered only on Workflow, not on the case pages. I cannot fill this in without inventing facts. | Product owner, hiring manager | `content/data/projects.json` (`services` fields), `.agents/product-marketing.md` (objection table) |
| G7 | **No testimonials.** `.agents/product-marketing.md` already records this as "a gap, not a decision". `sales-enablement` treats third-party proof as the strongest objection answer. | All | `.agents/product-marketing.md` (Proof Points → Testimonials) |
| G8 | **Dead copy.** `WorkPageCopy.ctaQuestion` / `ctaLink` ("Want to talk about one? / Get in touch") are defined and translated but have no consumer in `app/` (only `h1`, `lead` are read, and `lead` also feeds `site-meta`). The footer CTA replaced it. Not visible, but it can mislead the next editor. | Maintainers | `content/work.ts:42-43`, `:104-111`; no usage found in `app/` |

---

## T-089.2 Findings — `pricing` and `prospecting` vs the locked model

Locked baseline: no direct revenue from the site, brand first, soft inbound (ADR-007 point 1); growth is destination + light magnet, with active distribution deferred (ADR-007 points 2-3); no prices, packages, or rate cards on the site, and fee talk happens off-site after human evaluation (ADR-008 points 3-4; `pricing-strategy.md` Decision Rules).

### `pricing`

The skill is built for SaaS tiers, value metrics, freemium, and pricing pages. It has no portion that fits a site that deliberately sells nothing.

| Skill element | Verdict | Why |
|---------------|---------|-----|
| Tiers, packaging, value metric, per-seat/usage, freemium/trial | **Conflicts, needs an ADR change** | Any of these means a public package or rate card, which ADR-008 point 3 and `pricing-strategy.md` Decision Rules forbid ("Do not add a rate card or pricing package… without an ADR that changes the value model"). |
| Pricing page, "from $X" hints, "starting at" lines in copy | **Conflicts, needs an ADR change** | Same rule; also on the product-marketing "never use" list. |
| Willingness-to-pay research, price tests, raising prices | **Not applicable** | There is nothing priced to test. |
| Keeping private fee/salary thinking for off-site talks | **Already compatible** | `pricing-strategy.md` ("Future Considerations") sends any private fee range to `private/` or a non-repo channel. No change needed. |

### `prospecting`

The skill outputs a verified, scored lead list for outbound. Only its ICP phase overlaps with this project.

| Skill element | Verdict | Why |
|---------------|---------|-----|
| Phase 1, define the ICP and disqualifiers | **Already compatible** | Done in `.agents/product-marketing.md` (personas, anti-persona) and `target-market.md`. |
| Lead lists, enrichment, email verification, sequences, any of the four branches (SaaS, B2B, Local SMB, Demand-signal) | **Conflicts, needs an ADR change** | Active outbound is ADR-007 option C, "deferred; high effort for MVP". It is deferred, not banned outright, but turning it on changes the growth model and needs a new ADR. S-005 treats it as out of scope. The Demand-signal branch is the closest fit (finding first clients from public pain signals) but is still outbound. |
| Treating the contact form as a lead-capture funnel (scoring, nurture, follow-up sequences) | **Conflicts, needs an ADR change** | ADR-007 says the site is a destination, not a lead-gen engine. |
| A private, off-repo reply approach for inbound messages (honest-fit reply, "what I'd do first / leave out") | **Already compatible** | This is the "Sales (contact replies)" voice already in `.agents/product-marketing.md` (Brand Voice, Tone by context). It responds to inbound, so it is not prospecting. |

---

## T-089.3 Result — `competitor-profiling`

**Not applicable, see `product-discovery/01-business/competitor-analysis.md`.** That document records that there is no named rival (the competing resource is a founder's/PO's attention during evaluation) and lists category alternatives (LinkedIn/GitHub, developer-stack portfolios, designer/agency, productized freelance pages) plus seven craft references that are not competitors. The skill needs a list of competitor URLs to profile. No specific company has become relevant: the only company named across the audited surfaces is the employer Insvire Omni Technologies, which is a workplace, not a rival. Revisit if a specific company starts competing for the same evaluation slot (`competitor-analysis.md` already says it would then need an update).

---

## Consolidated Fix List (T-089.4)

Overall: the soft-CTA model holds. Case pages and Contact already carry the proof and the honest-fit tone the model needs. The gaps are about *signal for self-qualification*, not about adding a sales motion. No item below applies pricing, packaging, or outbound; those are listed only so they are not silently skipped.

### A. Fits the model (no ADR change)

Every item that changes visible copy or adds a visible element needs Boss Rezi's approval per surface before it ships. None of these is applied here.

| # | Item | File(s) | Source | Needs Boss Rezi approval? |
|---|------|---------|--------|---------------------------|
| A1 | Decide how Contact should describe engagement scope for a project client: advice only, or also builds (resolve the intro vs "Fullstack build" mismatch). Then align one side to the other. | `content/contact.ts` (intro `:117`, needs `:153-157`; ID twin `:62`, `:94-100`) | G1, G2 | **Yes.** Two valid readings; visible copy; the scope is not locked in the baseline. |
| A2 | Add one low-pressure line on who the site is *not* for (no packages, not a design agency, not pure AI specialism), drawn from the existing anti-persona wording. No price talk. | `content/contact.ts` (form intro or intro); ID + EN | G3 | **Yes.** Visible copy, both locales. |
| A3 | Add a plain reply expectation (for example a typical reply window) to the intro or to the sent message. Rezi must supply the real window; do not invent one. | `content/contact.ts` (`:119`, `:167`; ID twin) | G4 | **Yes.** Visible copy, and the fact is Rezi's to give. |
| A4 | Decide whether a "role in the team / solo vs team" line belongs on case pages. Facts have to come from Rezi; the data model has no field for it. | `content/data/projects.json`, `content/work-case.ts` | G6 | **Yes.** New visible content and possibly a new field. |
| A5 | Capture testimonials after an engagement and add them as proof on case pages or About. | `content/data/projects.json` or `content/about.ts` | G7 | **Yes.** Needs real quotes with permission. |
| A6 | Decide whether a CV/resume link belongs in Contact's "Elsewhere" row. | `content/data/links.json`, `app/[locale]/_components/contact-page.tsx` | G5 | **Yes.** New visible link and an IA decision; the file itself must be supplied by Rezi. |
| A7 | Remove the unused `ctaQuestion` / `ctaLink` from `WorkPageCopy` and its ID/EN entries (no rendered change), or wire them in deliberately. Removal is mechanical; wiring them in is a visible change. | `content/work.ts:42-43`, `:104-111` | G8 | Removal: no (no visible change; confirm `pnpm typecheck` and `content/work.test.ts` still pass). Wiring in: yes. |
| A8 | Keep reply handling private and off-repo: an honest-fit reply approach for inbound messages, plus any private fee range, outside the public repo (`private/` or a non-repo channel). | `private/` or non-repo | T-089.2 | No (nothing public). |
| A9 | Record the `.agents/product-marketing.md` "Learnings" table entry for this audit once Boss Rezi picks which fixes to ship. | `.agents/product-marketing.md` (Learnings) | process | No (docs only, after approval). |

### B. Needs an ADR change (do not apply; flagged only)

| # | Item | Conflicts with | Source |
|---|------|----------------|--------|
| B1 | Any public pricing, rate card, package page, "from $X" line, or tier (from `pricing`). | ADR-008 point 3; `pricing-strategy.md` Decision Rules; ADR-007 point 4 | T-089.2 |
| B2 | A budget or fee field on the Contact form (a common `sales-enablement`/`prospecting` qualification step). It would move fee talk onto the site. A timeline field would not conflict (it is not a price), but it is a visible form change and falls under A-level approval. | ADR-008 point 3 ("fee/salary discussion happens off-site after human evaluation") | T-089.1, T-089.2 |
| B3 | Outbound prospecting: lead lists, enrichment, email sequences, any `prospecting` branch. | ADR-007 point 3 (active distribution deferred, option C) | T-089.2 |
| B4 | Treating the form as a funnel: lead scoring, nurture, follow-up sequences, a public "book a call" or proposal flow. | ADR-007 (destination, not a lead-gen engine); `business-model.md` Revenue Model ("not a sales funnel on the page") | T-089.2 |
| B5 | Productized offers, templates, or paid writing as a revenue path. | `pricing-strategy.md` Future Monetization (needs a vision/business-model ADR) | T-089.2 |

### Notes for Boss Rezi

- Ticket "Read first" lists `specs/S-005.md`; the file is actually at `project-os/specs/S-005.md`. Minor path drift, no impact on the audit.
- `AVAILABLE_TICKETS.md` was updated at the end of the wave (2026-12-07).
- Decisions needed from Boss Rezi: which of A1-A7 to ship, and the scope answer for A1 (it changes how A2 and A3 should be worded).

---
