# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-06

## Product Overview
**One-liner:** Rezi Saktiva's personal portfolio — a product builder's brand home: fullstack proof, an AI-orchestration way of working, and a soft path to contact.
**What it does:** Showcases identity, shipped work, and ways of thinking as a professional identity stage. Opens a soft, non-aggressive contact path for job opportunities and client/project work. Publishes 50+ ADRs as public proof of how decisions were actually made.
**Product category:** Personal portfolio / brand site (not a SaaS product, not a design agency, not a freelance landing page).
**Product type:** Content/brand site. Bilingual (ID/EN), geo-aware default locale.
**Business model:** No revenue from the site itself. Value is brand equity plus qualified soft inbound (job opportunity, client/project) — see `business-model.md`. **Pricing is intentionally N/A** for the site (`pricing-strategy.md`, ADR-008) — no packages, rate card, or checkout ever appear on-site.

## Target Audience
**Target companies/context:** Digital product / tech — SaaS, app, platform, tools. Core geography: SEA (Indonesia home base + SG, MY, regional).
**Decision-makers:** Founders, co-founders, indie builders, and product owners — the people who decide whether to bring Rezi in.
**Primary use case:** Assessing "is Rezi a fit as a builder for my idea / initiative?" fast, without assembling the story from GitHub + CV + chat.
**Jobs to be done:**
- Confirm builder fit before reaching out (skip the cold-pitch risk)
- See real shipped proof, not a tech-stack list
- Find one trustworthy contact path

**Use cases:**
- A founder with an early idea needs an end-to-end builder
- A product owner at an existing company needs execution on a feature/initiative
- A hiring manager is scanning for role fit
- A potential client is deciding whether to hire per engagement

## Personas (two equal primary personas — SEA)
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| Early founder / indie builder | Shipped proof, product thinking (not just code), an easy way to reach out | Limited resources; can't afford a bad hire | A coherent product-builder story + proof, with a natural low-pressure contact path |
| Product owner (company/startup) | Collaboration/communication signal, credible product thinking, team fit | Needs to trust an outside builder with a real initiative | Ship + collaboration credibility, documented decision process (ADRs) as trust signal |

Secondary (supported, not optimized for): hiring manager / tech lead, potential project client, peer/community builder, founder/PO outside SEA.

## Problems & Pain Points
**Core problem (chain):** Weak visibility → incoherent narrative (reads as "developer" not "product builder") → friction in evaluation and contact. Scattered profiles (LinkedIn, GitHub, CV, chat) force the audience to assemble the story themselves.
**Why alternatives fall short:**
- LinkedIn: exists, but not built as a curated product-builder narrative
- GitHub: strong developer signal, weak outcome/product narrative
- CV: static, sent after context already exists, not a discovery surface
**What it costs them:** Missed or delayed opportunities; every evaluation repeats the explanation from zero.
**Emotional tension:** Founder/PO uncertainty about builder fit before committing time or money; Rezi's own risk of defaulting to a "coder" perception he doesn't want.

## Competitive Landscape
Personal portfolios rarely have named direct rivals — what competes is **attention during evaluation**. Treated as category competitors, not a rival to out-market:
- **Direct/category:** LinkedIn + GitHub profile — strong as technical proof, weak as product-outcome narrative. These stay satellites, not the main stage.
- **Secondary:** Developer-stack portfolios (tech list + projects) — reads like an engineering CV, lacks product thinking.
- **Indirect:** Designer/agency portfolios and productized freelance landing pages — strong aesthetics or clear "hire me," but wrong framing (designer-for-hire, not product builder) or too hard-sell for this site's model.

Named craft/positioning references (not competitors): bepatrickdavid.com, dunks1980.com, lauren-waller.com, p5aholic.me, cristianoronaldo.com, karolinahess.com, mazurbartek.com — see `product-discovery/01-business/competitor-analysis.md` for the lesson each contributes. Locked priority order: **clarity → presence → craft** (ADR-006).

## Differentiation
**Key differentiators:**
- Product-builder narrative on top of a fullstack foundation (~6 years), not stack-CV framing
- AI as an honest working edge — subagents execute in parallel, Rezi owns every architectural and product decision
- 50+ public ADRs as verifiable proof of how decisions were actually made, not claimed
**How we do it differently:** Doc-first method — business, UX, and architecture lock as baseline before code; material changes go through a new ADR, never "just change it in chat."
**Why that's better:** Visitors get verifiable process proof (not just a highlight reel), and a skippable trust-building signal for teams who care how decisions get made, not only what shipped.
**Why customers choose us:** Clear story + strong technical proof + current AI-orchestration relevance, without overclaiming "AI specialist" status the fullstack foundation doesn't back up.

## Objections & Anti-Personas
| Objection | Response |
|-----------|----------|
| "Is this just an AI hype page?" | AI is the current way of working, not the pitch — fullstack experience (~6 years) is the credibility foundation; the ADR vault proves human-led decisions. |
| "How do I know the work is really his?" | Case pages name the stack, period, and outcome; 50+ ADRs are public and dated. |
| "Can he work with my team, not just solo?" | Workflow page shows the human-lead / AI-orchestration split explicitly, including PR review and typecheck/lint/test gates before merge. |

**Anti-persona:** People shopping for a pure designer/design agency; buyers wanting a pure "AI specialist" without a product/engineering foundation; enterprise procurement or a classic heavy B2B sales funnel; anyone expecting public pricing or service packages (there are none, by design).

## Switching Dynamics (JTBD Four Forces)
**Push:** Scattered profiles (LinkedIn, GitHub, CV, chat) don't convert into confident outreach; evaluators give up or default to "coder" framing.
**Pull:** One coherent story, real shipped proof, and a documented decision trail (ADRs) in a single place.
**Habit:** Default reflex is still "check LinkedIn / check GitHub" — the site has to earn being the first stop, not replace those satellites.
**Anxiety:** Whether an AI-orchestrated workflow produces reliable, reviewed work rather than unchecked AI output; whether communication/collaboration will actually feel right.

## Customer Language
**How they describe the problem (verbatim, from locked discovery docs):**
- "What has he shipped? Can he talk product, not just code? Is it easy to contact him?"
- "Is his thinking product-oriented? Can he collaborate with a team? Is he credible for digital product context?"
**How they describe us / what the site says back:**
- "Senior web engineer. [N] years shipping fullstack products." (home hero)
- "AI executes the code. I drive the decisions." (workflow headline)
- "I'll tell you plainly whether I'm the right person for it, what I'd do first, and what I'd leave out." (contact copy)
**Words to use:** product builder, fullstack foundation, AI edge / AI orchestration, decision-driven, ADR, shipped.
**Words to avoid:** "AI specialist" (unqualified), "designer," "agency," "hire me" hard-sell framing, any pricing/package language.
**Glossary:**
| Term | Meaning |
|------|---------|
| ADR | Architecture Decision Record — a written Decision/Reason/Alternatives entry; 50+ public on the Workflow page |
| Soft CTA | A low-pressure contact invitation, never a hard sales push or public price |
| Decision-driven way | Rezi's locked method: documents baseline first, AI subagents execute in parallel under his review |

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Direct | Says plainly what will and won't happen | Blunt or cold | "I'll tell you plainly whether I'm the right person for it, what I'd do first, and what I'd leave out." |
| Documentation-driven | Backs claims with written, dated records | Dry or bureaucratic | "50+ real records from this project: status, context, decision, and rejected alternatives." |
| Grounded, not hyped | Leads with fullstack foundation before AI | Downplaying AI capability | "AI executes the code. I drive the decisions." |
| Low-pressure | Invites contact without selling | Passive or indifferent | "A few honest lines are plenty." |

**Tone by context:**
- Support: not applicable (no product support surface on this site)
- Launch (new case/project added): factual, outcome-first, names the stack and period
- Errors (e.g. contact form fail): plain, gives a direct fallback ("write straight to my email")
- Sales (contact replies): honest about fit, says what he'd do first and what he'd leave out
- Social: not currently an active channel for this brand (see Business Model — active distribution is out of MVP scope)
**Terms we own:** "decision-driven," ADR vault, product builder.
**Never use (and why):** "AI specialist" standalone — overclaims past the honest fullstack-foundation-plus-AI-edge positioning (ADR-002); public pricing language — site model is brand-first with soft inbound, not a sales page (ADR-008).

## Proof Points
**Metrics:**
- ~6 years of fullstack experience (career start June 2020)
- 50+ public ADRs documenting real decisions
- Social media management platform: 770+ commits, built directing role-specific AI subagents
- Cook It Real Good (CMS migration): ~500 recipes migrated from legacy WordPress in 1–2 days, SEO preserved via structured data
- Cook It Real Good Skill: one private CLI + four agent skills shipped for a company's editorial team (keyword research, recipe draft, image edit, setup)
**Customers/workplace:** Insvire Omni Technologies, Bandung.
**Testimonials:** None captured yet — gap, not a decision (flag for Rezi: worth collecting after an engagement).
**Value themes:**
| Theme | Proof |
|-------|-------|
| Ships real products | Case pages with named stack, period, outcome |
| Leads AI orchestration responsibly | Workflow page: human-lead/AI-execute split, PR review gates |
| Decisions are transparent | Public ADR vault, dated and reasoned |

## Goals
**Primary business goal:** Dual north star — brand recall ("Rezi = product builder, fullstack + AI edge") and qualified soft inbound (collaboration, job opportunity, or project), equally weighted. Not vanity traffic, not award-site craft. (`success-metrics.md`, ADR-009)
**Key conversion action:** Contact form submission (`/contact`) — or, failing that, direct email.
**Current metrics:** Pre-Validation / early Phase 1 — no hard numeric targets yet by design (`success-metrics.md`); directional signals only (clarity self-check, qualified-outreach quality log).

## Paid Ads
N/A — the site does not run paid ads. Skip per skill instructions (optional section).

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| | | | | |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v1 (2026-12-06) — Initial context, auto-drafted from `product-discovery/01-business/` baseline (locked 2026-08-07) and current site copy (`content/home.ts`, `about.ts`, `workflow.ts`, `contact.ts`, `site-meta.ts`, `data/projects.json`).
