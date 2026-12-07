# S-004 Tickets — Content & Copy Audit

This file tracks the work approved in `specs/S-004.md`. No live copy changes without Boss Rezi's approval per surface.

---

## T-088 — Copy-editing, copywriting, and content-strategy audit; consolidated fix list

* **Status:** Audit done (2026-12-07). Fix list awaits Boss Rezi's per-surface approval; no copy has been changed.
* **Domain:** Marketing / Content
* **Read first:** `specs/S-004.md`, `.cursor/skills/copy-editing/SKILL.md`, `.cursor/skills/copywriting/SKILL.md`, `.cursor/skills/content-strategy/SKILL.md`, `.agents/product-marketing.md`, `content/home.ts`, `content/about.ts`, `content/workflow.ts`, `content/contact.ts`, `content/work.ts`

### Contract

| Keep | Forbidden |
| ---- | --------- |
| Read-only audit against live copy | Shipping a visible copy change without Boss Rezi's approval |
| One consolidated fix list as the deliverable | New ADR unless a finding needs one |
| Every fix-list item flagged as needing approval (no "safe to apply" category for copy) | New pages or IA changes — flag, don't build |

### Subtasks

- [x] **T-088.1** — Run `copy-editing` against home, about, workflow, work index, case pages, contact. Findings: [Copy-editing findings](#copy-editing-findings-t-0881).
- [x] **T-088.2** — Run `copywriting` on anything T-088.1 flags as needing a rewrite, not just a trim. Findings: [Copywriting findings](#copywriting-findings-t-0882).
- [x] **T-088.3** — Run `content-strategy` against `product-discovery/01-business/`. Findings: [Content-strategy findings](#content-strategy-findings-t-0883).
- [x] **T-088.4** — Consolidated fix list: [Consolidated Fix List](#consolidated-fix-list-t-0884). The `AVAILABLE_TICKETS.md` update is deferred to the orchestrator (lane constraint); this file is already updated.

---

## Scope And Method

- **Read:** `content/home.ts`, `about.ts`, `contact.ts`, `work.ts`, `work-case.ts`, `workflow.ts`, `quick-info.ts`, `person.ts`, `site-meta.ts` (mentions only), `content/data/projects.json`, `services.json`, `tools.json`. Business baseline: `product-vision.md` and `target-market.md`. Context: `.agents/product-marketing.md`.
- **Audited public work:** 5 case pages (Postific, CIRG Skills Package, Cook It Real Good, Minerank, backend platform sosial). Gamestalgia (`id` 6) is in `hiddenIds` (`projects.json:2`) and has no public route, so it was not audited.
- **Mode:** `copy-editing` mode B (real voice present). The brand voice is intact, so the voice is preserved and only specific lines change. Every proposed line passed the leave-it-alone test: it has a stated reason.
- **Not touched:** SEO, schema, and meta copy (S-003), and sales or strategy (S-005, S-006).
- **Facts:** Nothing here is invented. Where a fix needs a fact only Boss Rezi has, it is marked `[NEED: ...]`.

**Overall verdict:** The copy is in good shape. It is direct, specific, and honest, and it matches the brand voice table in `.agents/product-marketing.md`. The findings are targeted: one positioning gap, three clarity gaps, a handful of unsupported or vague claims, and some language drift. No page needs a full rewrite.

---

## Copy-Editing Findings (T-088.1)

Seven sweeps plus the AI-tell check, per surface. `F-` IDs are referenced by the fix list.

### Home (`content/home.ts`) and About (`content/about.ts`)

| ID | Sweep | Finding | Evidence |
|----|-------|---------|----------|
| F1 | So What / Voice | The brand story is "product builder" (`product-vision.md`, Product Positioning table). The phrase appears nowhere in `content/*.ts`. The hero and About lead frame Rezi as an engineer ("Senior web engineer", "I lead architecture and code review"), which is the "default developer framing" the problem statement names as the pain. | `home.ts:34`, `home.ts:50`, `about.ts:91`, `about.ts:98` |
| F2 | Clarity | "ADR" is used on Home/About and throughout Workflow, and the acronym is never expanded anywhere in `content/`. The primary audience is founders and product owners, who may not know it. | `about.ts:92`, `about.ts:99`, `workflow.ts:226`, `workflow.ts:429` |
| F3 | Voice | The audience reads "who is this for" in the contact block. The question title puts hiring first, but the primary persona is the founder/PO, with hiring a secondary soft path (ADR-002). | `home.ts:43`, `home.ts:59` |
| F4 | Voice / Terms | Term drift for the same idea: "AI agents" (Home lede), "role-specific AI subagents" (About, Postific), "AI-assisted workflow" (Quick Info). "AI-assisted" undersells the stated AI-orchestration position. | `home.ts:54`, `about.ts:99`, `quick-info.ts:44` |

Kept as written (passes all sweeps): Home lede (`home.ts:54`, specific, concrete, no tell), About body's Business Management line (`about.ts:99`, a real product-thinking signal), Work CTA question, Home contact body.

### Workflow (`content/workflow.ts`)

| ID | Sweep | Finding | Evidence |
|----|-------|---------|----------|
| F5 | AI-tell (contrast reveal) | "…so the process fits the team, not the other way round." and "Not decoration. Three of…" are contrast reveals. | EN `workflow.ts:375`, `workflow.ts:429`; ID `workflow.ts:172`, `workflow.ts:226` |
| F6 | Clarity / language | The Indonesian page keeps a lot of English UI copy: kicker, compare labels ("The Chat Chaos", "The Decision-Driven Way"), "Operating system", "My Role: Human Lead", "AI Role: Orchestration" (×8), "Context/Decision/Alternatives considered", and ADR titles. The body copy is localized and these labels are not, so the page reads half-translated. | `workflow.ts:96`, `workflow.ts:118`, `workflow.ts:140`, `workflow.ts:178-218`, `workflow.ts:228-230` |
| F7 | Clarity (jargon) | "MoSCoW", "SoT", "vibe coding", "re-litigates", and "Hybrid lean" are used without a gloss. The ADR samples use them in-text. | `workflow.ts:93`, `workflow.ts:101`, `workflow.ts:316`, `workflow.ts:354`, `workflow.ts:453` |

Borderline, kept: the contrast phrasing in the Discover/Design/Build steps ("ready for review, not blind trust", "not design from a blank canvas", "not a one-shot of the whole repo", `workflow.ts:386`, `398`, `410`). Each states a real distinction that answers the "unchecked AI output" anxiety in `product-marketing.md`. The three together are close to the one-per-section cap, so these are flagged rather than fixed.

### Work index (`content/work.ts`) and case pages (`content/data/projects.json`, `work-case.ts`)

| ID | Sweep | Finding | Evidence |
|----|-------|---------|----------|
| F8 | Prove It | The Work lead says "Work from six years at Insvire Omni Technologies". `CAREER_START` is June 2020 as a *career* start (`person.ts:33`). No file in `content/` or `product-marketing.md` states Rezi's tenure at Insvire. The sentence may over-attribute six years to one employer. | `work.ts:103`, `work.ts:109`, `person.ts:33` |
| F9 | Consistency | The project is named "CIRG Skills Package". The acronym is never expanded, and every other surface says "Cook It Real Good" (slug `cook-it-real-good-skill`; `product-marketing.md` uses "Cook It Real Good Skill"). It reads as a different client. | `projects.json:6-7` |
| F10 | Consistency | `name` is "backend platform sosial": lowercase, Indonesian, and shown on the English site too. `name` is a single-locale string. | `projects.json:399`, `work.ts:27` |
| F11 | So What | The Postific outcome leads with a commit count ("770+ commits"). It measures effort, not outcome. The honest outcome is stage ("staging live, in progress"). | `projects.json:73-74` |
| F12 | Prove It | "Core Web Vitals kept in range" has no number or source. "In range" is unfalsifiable. | `projects.json:224` (EN description), `321`, `327` |
| F13 | Prove It | "millions of automatic triggers" is a large unqualified number. It may well come from the CV (T-021.5), but I cannot verify it from the repo. | `projects.json:493`, `498` |
| F14 | Clarity | "…so the headless frontend stays consistent and generated" — "generated" has no clear meaning for the reader. | `projects.json:173`, `179` |
| F15 | AI-tell (em dash) | Em dashes inside body copy: CIRG description (two per sentence), the Cook It Real Good component bullet, and the backend-platform bullet. Short strings in particular should avoid them. | `projects.json:28-29`, `173`, `179`, `458`, `466` |

Kept as written: the Cook It Real Good outcome (`projects.json:136-137`) is the model line (number, timeframe, mechanism). So are the backend-platform outcome and its closing sentence on the product being stopped "for business reasons, not technical ones" (`projects.json:~455`; an honesty signal that fits the voice). The Minerank outcome (`projects.json:~216`) is clear. `work-case.ts` labels are clean.

### Contact (`content/contact.ts`) and Quick Info (`content/quick-info.ts`)

| ID | Sweep | Finding | Evidence |
|----|-------|---------|----------|
| F16 | Voice | The intro leads with "hiring for a web engineering role", before "starting something". Same ordering issue as F3. The `need` option list also opens with `hiring`, the secondary path. | EN `contact.ts:118`, ID `contact.ts:62`; list `contact.ts:23`, `97`, `158` |
| F17 | Zero Risk | The form promises a reply by email but gives no expectation of when. The T-083 contract forbids hours or availability claims (`contact.ts:9`), so the gap cannot be closed with an invented window. | `contact.ts:119`, `contact.ts:63`, `contact.ts:9` |
| F18 | Clarity / language | The Indonesian Quick Info keeps "Services", "Tools", and "Links" in English while "Proyek" is localized. "Services" also sits oddly beside the no-service-packages / no-agency stance. | `quick-info.ts:32`, `34`, `38`; `.agents/product-marketing.md` (Words to avoid) |
| F19 | UI | Required-field `*` is part of the placeholder text, so the marker disappears as soon as the field is filled. This is a form behaviour issue, not a copy decision. | `contact.ts:79`, `84`, `93`, `105`, `135`, `140`, `149`, `161` |

Kept as written: Contact title and intro sentence 2 (the best-voice lines on the site, and the source for the brand voice table), `formIntro`, the error messages, and the sent/failed states.

---

## Copywriting Findings (T-088.2)

Run only on the items T-088.1 flagged as needing a real rewrite. Diagnosis for all: **Situation B** (a real voice is present), so the voice and vocabulary are kept. Each proposed line was run through the three-question gate (can the reader picture it; can it be proven true or false; does it fail the swap test).

| Rewrite | Why a trim is not enough | Result |
|---------|--------------------------|--------|
| About lead (F1) | The fix is a positioning claim, not a word swap. | Prepends the locked brand-story phrase ("product builder on a fullstack foundation", straight from the Positioning table) to the existing lead. Passes: it is falsifiable and fails the swap test for a generic "web engineer". |
| Postific outcome (F11) | The line needs a different lead fact. | Keeps "770+ commits" (a real proof point in `product-marketing.md`) but moves stage and the subagent claim to the front of the story. No new fact. |
| Contact title and intro (F3, F16) | Reordering changes who the sentence speaks to. | Same words, new order: founder first, hiring second. |
| ID labels on Workflow (F6) | The ID page needs a translated pair per label. | Short Indonesian equivalents, with the signature brand terms left in English (see item 6 options). |

**Declined claim, with unlock (copywriting rule):** I did *not* write a "Core Web Vitals score" line or a quantified trigger count. Unsupported by the repo, so the proposal drops the unsupported part. Unlock: the CWV figures from Minerank (PageSpeed/Search Console), or the CV source for "millions of triggers".

**Guardrails kept:** no "AI specialist", "designer", "agency", pricing, or availability language in any proposed line.

---

## Content-Strategy Findings (T-088.3)

Checked `product-vision.md` and `target-market.md` against live content. A gap means a locked baseline point that is not represented on the site.

| ID | Baseline point | On the live site? | Verdict |
|----|----------------|-------------------|---------|
| G1 | **Brand story = "product builder"** (vision: Positioning table; Success Definition #1 "Rezi = product builder (fullstack + AI edge)") | Absent. No `content/*.ts` string uses it. The hero is "Senior web engineer" (`home.ts:34`). | **Gap.** Fix list #1. Hero change is a positioning decision (see Open Questions). |
| G2 | **Founder/PO are the primary audience; hiring is secondary** (ADR-002, ADR-005) | Contact leads with hiring (`home.ts:59`, `contact.ts:118`, need option order `contact.ts:23`). | **Mismatch.** Fix list #2. |
| G3 | **Persona 2 (Product owner) needs collaboration and team-fit signal** (target-market, Persona 2: "Can he collaborate with a team?"; risk of "indie hustle") | Workflow page covers process (PR review, gates, `workflow.ts:406`). The case pages name a role and stack but give no team context (size, who reviewed, who used it). | **Gap in proof**, input needed (see Open Inputs). Not written. |
| G4 | **Proof = shipped work with outcomes, not a stack list** | Mostly met. Cook It Real Good, Minerank, backend platform give outcomes. Postific gives effort (F11). | Partial. Fix list #11. |
| G5 | **Soft CTA, no pricing or hard sell** (vision Out of Scope; ADR-008) | Met. No pricing, rate, or availability language found in the files read (`rg` for pricing/rate/harga/tarif/available: no hits). | Aligned. No action. |
| G6 | **AI as an honest edge, not "AI specialist"** | Met. "AI specialist" never appears; fullstack leads. | Aligned. Term drift is minor (F4, fix list #8). |
| G7 | **Testimonials** (`product-marketing.md` Proof Points: "None captured yet — gap, not a decision") | Absent. | Known gap; input needed from Boss Rezi. Not written. |
| G8 | **SEA relevance** (target-market: core geo SEA; "narrative not sacrificed for global generic") | Only "Bandung, Indonesia" signals location (`contact.ts:67`, `quick-info.ts:31`, `site-meta.ts`). No other regional signal. | **Observation, no fix proposed.** Location is stated and bilingual content is delivered. Adding SG/MY context would be a new claim, so this is for Boss Rezi to decide. |
| G9 | **Long-term vision: deeper case studies, short writing about the build process** | Not yet (deliberate: R2+). | Out of scope for this audit; no new page recommended here. |

---

## Consolidated Fix List (T-088.4)

**Every item needs Boss Rezi's approval.** Nothing below has been applied. 15 items in priority order (P1 = positioning, factual, or trust; P2 = clarity and consistency; P3 = polish). Cite format: file:line. Where a surface is bilingual, both ID and EN are given.

### P1 — Positioning and factual accuracy

| # | Surface / file | Change proposed | Source |
|---|----------------|-----------------|--------|
| 1 | **About lead**, `content/about.ts:91` (ID), `:98` (EN) | **EN:** "I'm a product builder on a fullstack foundation. I lead architecture and code review on web products, from frontend to backend." **ID:** "Saya product builder dengan fondasi fullstack. Saya memimpin arsitektur dan code review produk web, dari frontend sampai backend." Hero (`home.ts:34`, `:50`) left as is: see Open Question 1. | F1, G1 |
| 2 | **Contact order**, `content/home.ts:43` (ID), `:59` (EN); `content/contact.ts:62` (ID intro 1), `:118` (EN intro 1) | **Home title EN:** "Building something, or hiring?" **ID:** "Membangun sesuatu, atau merekrut?" **Contact intro 1 EN:** "If you’re starting something and want a second opinion on how to build it, or hiring for a web engineering role, write to me. A few honest lines are plenty." **ID:** "Kalau kamu sedang memulai sesuatu dan butuh pendapat kedua soal cara membangunnya, atau sedang merekrut untuk posisi web engineering, tulis ke saya. Beberapa baris jujur sudah cukup." Option order in `CONTACT_NEED_IDS` (`contact.ts:23`) is code and is flagged only; it should follow the same founder-first order if approved. | F3, F16, G2 |
| 3 | **Work index lead**, `content/work.ts:103` (ID), `:109` (EN) | **Needs a fact first** `[NEED: Boss Rezi to confirm how long he has been at Insvire Omni Technologies]`. The "six years" is computed by `yearsOfExperienceWord()` from `CAREER_START` (June 2020, a career start, `person.ts:33`), not from an Insvire start date. If tenure is shorter, replace. **EN:** "Work at Insvire Omni Technologies: the role I held, the stack, and what shipped." **ID:** "Pekerjaan di Insvire Omni Technologies: peran saya, stack-nya, dan apa yang dirilis." The years already appear in the hero. If tenure is six years, keep as is. | F8 |
| 4 | **Postific outcome**, `content/data/projects.json:73` (ID), `:74` (EN) | **EN:** "A social media management platform in a Next.js + Bun monorepo (770+ commits, in progress). Staging is live on Railway; I direct role-specific AI subagents across the build." **ID:** "Platform manajemen media sosial di monorepo Next.js + Bun (770+ commit, masih berjalan). Staging aktif di Railway; saya mengarahkan AI subagent berperan spesifik di seluruh proses." Uses only facts already in the description (`projects.json:85-86`). | F11, G4 |
| 5 | **Minerank Core Web Vitals claim**, `content/data/projects.json:224` (EN description), `:223` (ID), bullets `:321` (ID), `:327` (EN) | Drop the unsupported clause unless numbers are provided. **EN bullet:** "WordPress as the CMS, Next.js as the headless UI on /blog." **ID bullet:** "WordPress sebagai CMS, Next.js sebagai UI headless di /blog." Same clause removed from the description in both languages. `[NEED: PageSpeed/Search Console CWV figures]` would unlock a quantified version. | F12 |
| 6 | **Backend platform "millions of triggers"**, `content/data/projects.json:493` (ID), `:498` (EN) | **Verify, not rewrite.** `[NEED: Boss Rezi to confirm the figure against the CV]`. If the CV does not support "millions", change to a supported figure or "a high volume of automatic triggers" (ID: "volume trigger otomatis yang tinggi"). If supported, no change. | F13 |

### P2 — Clarity and consistency

| # | Surface / file | Change proposed | Source |
|---|----------------|-----------------|--------|
| 7 | **Expand "ADR" once**, `content/about.ts:92` (ID), `:99` (EN); `content/workflow.ts:226` (ID vaultNote), `:429` (EN vaultNote) | **About EN:** "…and log every decision as an ADR (Architecture Decision Record). The 50+ behind this site are public." **About ID:** "…dan mencatat setiap keputusan sebagai ADR (Architecture Decision Record). Lebih dari 50 ADR di balik situs ini terbuka untuk dibaca." **Vault note EN (also removes the "Not decoration." contrast reveal):** "Three of the 50+ real Architecture Decision Records (ADRs) from this project: status, context, decision, and rejected alternatives. Old plans are superseded, not deleted." **Vault note ID:** "Tiga dari 50+ Architecture Decision Record (ADR) nyata di proyek ini: status, konteks, keputusan, dan alternatif yang ditolak. Rencana lama di-supersede, bukan dihapus." | F2, F5 |
| 8 | **Quick Info bio, AI term**, `content/quick-info.ts:31` (ID), `:44` (EN) | **EN:** "…now directing role-specific AI subagents, with every decision documented." replacing "now with an AI-assisted workflow where every decision is documented". **ID:** "…kini mengarahkan AI subagent berperan spesifik, dengan setiap keputusan didokumentasikan." replacing "kini dengan alur kerja berbantuan AI yang mendokumentasikan setiap keputusan". Aligns with About and Postific wording. | F4 |
| 9 | **Quick Info labels**, `content/quick-info.ts:32`, `:34`, `:38` (ID); `:45`, `:47`, `:51` (EN) | **ID:** "Services" → "Fokus"; "Tools" → "Alat"; "Links" → "Tautan". **EN:** "Services" → "Focus" (avoids the service-package reading; the values are Product / Fullstack / AI & Orchestration, `services.json`). "Tools" and "Links" stay in EN. If Boss Rezi prefers to keep "Services", only the ID localization applies. | F18 |
| 10 | **Workflow, Indonesian labels**, `content/workflow.ts:178-218` (8 role labels), `:228-230` | **Option A (recommended):** localize the repeated labels only. "My Role: Human Lead" → "Peran saya: Pemimpin"; "AI Role: Orchestration" → "Peran AI: Orkestrasi"; "Context" → "Konteks"; "Decision" → "Keputusan"; "Alternatives considered" → "Alternatif yang dipertimbangkan". Keep "The Chat Chaos", "The Decision-Driven Way", "Operating system", "How I Work", and the ADR titles in English as brand terms. **Option B:** keep everything as is and record the "English brand labels on the ID page" rule in `content/README.md`. Boss Rezi picks. | F6 |
| 11 | **Workflow pipeline note**, `content/workflow.ts:172` (ID), `:375` (EN) | Cut the contrast reveal. **EN:** "…(wave planning, UI review, work reports), so the process fits the team." **ID:** "…(perencanaan wave, review UI, laporan kerja), jadi prosesnya mengikuti tim." | F5 |
| 12 | **CIRG Skills Package name**, `content/data/projects.json:7` | **Name (both languages):** "Cook It Real Good Skills". The slug `cook-it-real-good-skill` stays. Avoids the unexpanded acronym; the case page's `locationOrCompany` and outcome already tell the reader it is a separate engagement from the migration. Note the card then sits next to "Cook It Real Good" in the list: Boss Rezi confirms that is acceptable or picks "Skills for Cook It Real Good". | F9 |
| 13 | **backend platform sosial name**, `content/data/projects.json:399` | **EN:** "Social Platform Backend". **ID:** "Backend Platform Sosial". Because `name` is a single string (`content/work.ts:27`), a bilingual name needs a small content-model change (name becomes `{id, en}`), which is a code change and is flagged only. Interim, if the model stays: capitalize to "Backend Platform Sosial". | F10 |

### P3 — Polish

| # | Surface / file | Change proposed | Source |
|---|----------------|-----------------|--------|
| 14 | **Cook It Real Good component bullet**, `content/data/projects.json:173` (ID), `:179` (EN); also the matching text in the description at `:148-149` is unaffected | **EN:** "WordPress pieces (WPRM, Feast, Kadence) became custom Next.js components, including recipe cards and lists, so recipes render consistently on the headless frontend." **ID:** "Komponen WordPress (WPRM, Feast, Kadence) jadi custom component Next.js, termasuk kartu dan daftar resep, supaya tampilan resep konsisten di frontend headless." Removes the unclear "generated" and the em dashes. | F14, F15 |
| 15 | **Em dashes in remaining case copy**, `content/data/projects.json:28` (ID) and `:29` (EN) CIRG description; `:458` (ID) and `:466` (EN) backend-platform bullet | **CIRG EN:** "init installs four skills (keyword research, recipe draft, image edit, and setup) into the agent folders editors already use (…)". **ID:** "Perintah init memasang empat skill (riset kata kunci, draf resep, olah gambar, dan setup) ke folder agen yang dipakai editor (…)". **Backend EN:** "One backend is shared by mobile, web, and admin clients. I also built the admin panel frontend." **ID:** "Satu backend dipakai klien mobile, web, dan admin panel. Frontend admin panel saya kerjakan juga." | F15 |

### Open Inputs (gaps with no proposed text, until Boss Rezi supplies facts)

- **Team context on case pages (G3):** `[NEED: team size or collaboration facts per project]`. This would address the product-owner persona question "can he collaborate with a team?" Not written, to avoid invented facts.
- **Testimonials (G7):** `[NEED: a quote or reference from an engagement]`. This is already a known gap in `product-marketing.md`.
- **Reply expectation on Contact (F17):** `[NEED: a typical reply window]`. The T-083 contract currently forbids availability claims (`contact.ts:9`), so this needs a contract decision first.

### Observations (no copy change proposed)

- **Required `*` inside placeholders (F19):** a form UI behaviour issue (`contact.ts:79`, `84`, `93`, `105`, `135`, `140`, `149`, `161`). Forward to engineering. A visible required marker on the label would fix it.
- **SEA signal (G8):** only the Bandung location signals the region. No change proposed.
- **Digits vs words:** the hero spells the years word ("Six years", `home.ts:51`) while Quick Info and `site-meta` use digits ("6+"). Harmless, and consistent with their surfaces.
- **Description vs bullets overlap in `projects.json`** is likely intentional (meta and JSON-LD reuse). No action.

### Open Questions for Boss Rezi

1. **Hero positioning.** The hero says "Senior web engineer." (`home.ts:34`, `:50`) and `PERSON.jobTitle` is "Senior Web Engineer" (`person.ts:19`). The locked brand story is "product builder" (vision, Positioning table). Item 1 fixes the About lead only. Putting "product builder" in the hero would amend ADR-054 point 4 / ADR-038 and `person.ts` (and likely `site-meta.ts`), so it would need a new ADR. Do you want that, or is the About lead enough?
2. **Decisions needed per item:** #3 (Insvire tenure), #6 (CV figure), #10 (Option A or B), and #12 (name choice).

### Next step

Boss Rezi approves, edits, or rejects per item. Approved copy ships as small per-surface PRs: copy that touches `content/*.ts` and `projects.json` goes through a normal PR, and S-002 redesign copy goes through the branch flow in `.cursor/rules/redesign-branch-flow.mdc` if it applies. Item 13's content-model change and the contact option order in #2 are code work and need their own ticket.

---
