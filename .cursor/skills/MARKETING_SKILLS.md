# Marketing Skills

17 of these skill folders in `.cursor/skills/` are vendored, unmodified, from
[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT license):

`product-marketing`, `copywriting`, `copy-editing`, `content-strategy`, `seo-audit`, `ai-seo`,
`site-architecture`, `schema`, `competitors`, `competitor-profiling`, `sales-enablement`,
`prospecting`, `pricing`, `marketing-ideas`, `marketing-psychology`, `customer-research`,
`reverse-engineer-marketing`.

## Why this subset

The upstream repo ships ~53 skills across SEO, CRO, paid ads, analytics, retention, sales, and
strategy. This portfolio site is not a SaaS product — no ads, no paywall, no churn to manage — so
only the skills relevant to **Content & Copy, SEO, Sales & GTM, and Strategy** were installed.
`product-marketing` is included because every other marketing skill reads it first for product,
audience, and positioning context.

## Usage

- `.agents/product-marketing.md` is the shared context file these skills read/write. It does not
  exist yet for this project — the first marketing skill invoked should offer to draft it from
  `content/`, `product-discovery/`, and this repo's README.
- Skills are invoked by intent ("audit my SEO", "write homepage copy") or directly (`/seo-audit`,
  `/copywriting`), same as the project's process skills.
- These are content/knowledge skills, not process skills: they do not follow
  `project-os-navigator` governance and do not require ticket IDs.

## Updating

To refresh a skill from upstream, re-copy its folder from a fresh clone of
`coreyhaines31/marketingskills` at `skills/<name>/`. Do not hand-edit vendored files; if a skill
needs a project-specific tweak, note it in this file instead of silently diverging from upstream.

## Not vendored here

`skill-agent-builder` (in this same directory) is an original skill written for this project. It
documents the pattern used on the Cook It Real Good engagement — shipping a private CLI that
installs agent skills into a client's editorial/dev tooling — and is not part of the upstream
marketingskills repo.
