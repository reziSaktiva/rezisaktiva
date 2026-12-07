# AVAILABLE TICKETS

Open work only. Completed ticket history lives in `tickets/`.

## Current Focus

**S-002** Monolith redesign migration ([`specs/S-002.md`](specs/S-002.md), ADR-052, ADR-053). T-075 and T-077 are done (ADR-054). Surfaces T-076 and T-078 to T-083 are done (Preview walk 2026-11-23). T-085 quality gates are done (2026-11-23). T-084 copy blocks T-084.1 to T-084.6 are approved (2026-11-23). **T-086** cutover merged to production 2026-11-23 (PR #112). T-086.4 production smoke done (Contact real send confirmed, Workflow LCP +0.5 s accepted). Open: T-086.5 24 h watch, T-086.6 cleanup, T-084.7 Postific + social screenshots. Ticket details: [`tickets/s002-monolith-redesign.md`](tickets/s002-monolith-redesign.md). Earlier history: [`tickets/r2.md`](tickets/r2.md).

**S-003** Marketing content audit ([`specs/S-003.md`](specs/S-003.md)). **T-087** audits (T-087.1–.4) are done; consolidated fix list is in [`tickets/s003-marketing-audit.md`](tickets/s003-marketing-audit.md). 2 of 3 safe fixes committed (sitemap `lastModified`, `CreativeWork.image`) — PR #120, not yet merged; `Person.image` rejected (locked test). `llms.txt` + proof-point consolidation still waiting on Boss Rezi's copy call.

**S-004 / S-005 / S-006** Content & Copy, Sales & GTM, and Strategy audits — opened 2026-12-06, same shape as S-003. **T-088 / T-089 / T-090** audits done 2026-12-07; consolidated fix lists are in `tickets/s004-content-copy-audit.md`, `tickets/s005-sales-gtm-audit.md`, `tickets/s006-strategy-audit.md`. Every visible-copy item waits on Boss Rezi's approval. [`specs/S-004.md`](specs/S-004.md) / [`specs/S-005.md`](specs/S-005.md) / [`specs/S-006.md`](specs/S-006.md).

## Open Tickets

| Ticket | Title | Branch | Blocked by |
| ------ | ----- | ------ | ---------- |
| **T-084** | Approved copy, ID and EN, per surface | `redesign/monolith` | Copy done (T-084.1–.6); open: T-084.7 work images (Boss Rezi sends Postific + social-platform screenshots) |
| **T-086** | Cutover | `main` ← `redesign/monolith` | T-084, Boss Rezi approval |
| **T-087** | SEO, AI-SEO, and schema audit; consolidated fix list | `main` | Audit done; `llms.txt` + proof-point items wait on Boss Rezi's pick |
| **T-088** | Content & Copy audit; consolidated fix list | `main` | Audit done; fix list (15 items) waits on Boss Rezi's pick |
| **T-089** | Sales & GTM audit within locked soft-CTA model; consolidated fix list | `main` | Audit done; fix list (9 fit the model, 5 need an ADR change) waits on Boss Rezi's pick |
| **T-090** | Strategy audit; consolidated fix list | `main` | Audit done; fix list (10 fit, 5 need an ADR change) waits on Boss Rezi's pick |

## Queue Rules

- This file lists unfinished work only.
- Do not reuse task IDs.
- Keep completed work in the ticket files and git history.
- `PROJECT_STATE.md` keeps only the short snapshot and active focus.
