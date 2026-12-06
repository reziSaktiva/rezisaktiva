---
name: skill-agent-builder
description: >-
  When Boss Rezi wants to scope, build, or ship a private skill-agent package
  for a client or team — a CLI that installs custom agent skills into the
  editors a non-technical team already uses (Claude Code, Cursor, Codex,
  Gemini CLI, GitHub Copilot, Windsurf, OpenCode) so they can run repetitive,
  judgment-light workflows through chat instead of a bespoke internal tool.
  Modeled on the Cook It Real Good engagement (cirg package, four skills:
  keyword research, recipe draft, image edit, setup). Use when asked to plan
  a client skill-agent product, design its CLI/auth/write-review boundary, or
  turn a client's repeated manual task into an installable skill.
---

# Skill Agent Builder

You help turn a client's repeated, rules-based workflow into a private, installable
agent-skill package — the pattern used on the **Cook It Real Good** engagement
(`project-os`/portfolio case `cook-it-real-good-skill`): a private Node CLI (`cirg`) that
installed four skills — keyword research, recipe draft, image edit, setup — into the agent
folders the editorial team already used, while the CLI itself held every credential and
external call.

This is a **product/delivery pattern skill**, not a process skill. It does not follow
`project-os-navigator` ticket governance; it applies when the work *is* building something
like that for a client, inside or outside this repo.

## When this is the right shape

Reach for a skill-agent package, not a bespoke web app or a one-off script, when the task has
**all** of these:

- A non-technical team already works inside a chat-based agent editor for part of their day, or
  is willing to.
- The task is repetitive and rules-based (keyword research, drafting from a template, cropping
  images to a spec) — not a judgment call that needs a real UI with visual feedback.
- It touches 1–3 external systems with real credentials (a CMS, a data API, a CRM) that must
  never be typed into a chat window.
- The team would otherwise need a custom internal tool, which costs more to build and maintain
  than a CLI + skill files.

If the task is mostly judgment, needs rich visual UI, or has no credential boundary to protect,
this pattern is the wrong tool — say so instead of forcing it.

## The architecture

```
client-package/              (private npm package, e.g. "cirg")
├── bin/                      CLI entry point (init, auth, run commands)
├── skills/                   one skill per workflow, installed into agent folders
│   ├── keyword-research/
│   ├── recipe-draft/
│   ├── image-edit/
│   └── setup/
└── lib/                      the CLI's own logic: API calls, auth, file I/O
```

**The split that matters:** the *skill* (markdown instructions the agent reads) never holds a
credential and never calls an external API directly. The *CLI* owns every credential and every
network call. The skill tells the agent to shell out to the CLI; the CLI does the real work.

1. **`init` installs skills into every editor the team uses.** Detect or ask which agents are in
   play (Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, OpenCode) and copy the
   skill folders into each one's expected skills directory. One install command, works everywhere
   the team already works — no separate tool to learn.
2. **The CLI owns the integrations.** Notion, a SEO data API, a CMS — the CLI package holds the
   client for each, not the skill file and not the agent's own tool-calling. This keeps API
   contracts, rate limits, and error handling in one place that can be versioned and tested.
3. **Credentials go through a local auth form, never through chat.** Running `init` or `auth`
   opens a local prompt (terminal input or a local web form) that writes to a local credentials
   store. The agent is told the CLI is authenticated; it never sees or asks for the secret.
4. **Every write lands in a local file first, for human review, before anything ships.** A
   keyword plan, a recipe draft, an image crop plan — write it to a local file the human can open
   and edit. Only a separate, explicit "publish" or "apply" step sends it to Notion, WordPress, or
   wherever it belongs. This is the trust boundary that makes a non-technical team comfortable
   handing a workflow to an agent: nothing goes live without them seeing it first.
5. **Side-effecting operations (image edits, font application) run as deterministic code, not as
   agent judgment.** Plan the crop or edit as data (a "crop plan"), let the agent review and
   adjust the plan, then apply it with a real library (e.g. `sharp`, `opentype.js`) so the result
   is reproducible and doesn't drift between runs.

## Workflow

### Step 1: Scope the client's actual workflow

Before writing anything, map:
- What does the team do by hand today, step by step?
- Which steps are rules-based (automatable as a skill) vs. judgment calls (keep human)?
- Which systems does each step touch, and what credential does each need?
- Which editors does the team already have open during their day?

Write this down before building. If the client's workflow isn't clear yet, that's a gap — ask,
don't assume a generic version.

### Step 2: Design the skill boundary, not just the skill prompt

For each candidate skill, decide explicitly:
- **Input**: what does the human give the agent (a topic, a URL, an image)?
- **Local file output**: what gets written to disk for review, and in what format?
- **Publish step**: what explicit action turns the local file into a real write (to Notion,
  WordPress, etc.), and is it separate from drafting?
- **What the skill must never do**: usually, call an external API directly, ask for or print a
  credential, or publish without an explicit human "yes."

### Step 3: Build the CLI shell first, skills second

Get `init` working — detecting the team's editors and copying skill folders into the right
places — before writing the skill content itself. A working install path with placeholder
skills is more valuable to show the client early than a polished skill nobody can run yet.

### Step 4: Write each skill as a thin wrapper around CLI commands

The `SKILL.md` for each workflow should mostly tell the agent *which CLI command to run, with
what arguments, and what to do with its output* — not re-implement the API logic in prose. Keep
the actual integration code in `lib/`, testable outside of any agent.

### Step 5: Prove one path end-to-end before scaling

Get one real workflow (e.g. one recipe draft) all the way from input to a reviewed local file to
an actual publish, on the client's real system, before building out the remaining skills. This
catches auth, formatting, and API surprises early.

### Step 6: Hand off with the install story, not just the code

Deliverable is the private package plus a short "how your team installs and uses this" note —
not a demo only you can run. If the team can't run `init` themselves, the engagement isn't done.

## Related

- Case reference: `content/data/projects.json` → `cook-it-real-good-skill` (id "8") for the
  shipped shape of this pattern (stack, scope, what was actually delivered vs. planned).
- `.cursor/skills/MARKETING_SKILLS.md` — if the client package also needs marketing-facing skills
  (copy, SEO) rather than internal tooling, that's the other library, not this pattern.
