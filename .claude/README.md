# AI coding setup (Claude Code) – landing

Shared for the whole team in `.claude/settings.json`. Mirrors `../mobile/.claude/` minus the app-only tools (expo, mobile-mcp, lesson-content skills).

| Tool | What it does | Install |
|---|---|---|
| ponytail | Makes Claude write the smallest code that works | Auto (plugin) |
| caveman | Short, compressed answers | Auto (plugin) |
| graphify | Code map so Claude reads fewer files | Auto (plugin). Run `/graphify .` once |
| rtk | Shortens command output before Claude reads it | Manual, once per computer: `brew install rtk-ai/tap/rtk` |
| superpowers | Planning skills ("let's brainstorm X") | Auto (plugin) |
| context7 | Up-to-date library docs (Next.js, Tailwind, shadcn, motion, next-intl) | Auto (plugin) |
| supabase | Waitlist table (same project as the app) | Auto (plugin). Log in the first time |
| mobbin | Screens from real apps for design ideas | Auto (plugin). Needs a Mobbin account |
| herdr | Worker sessions via `hc` (see CLAUDE.md) | Install the Herdr app; `hc` comes with it |
| scrapling | Scraping / screenshots of reference sites | Auto (`.mcp.json`, approve once) |

## Skills in `.claude/skills/`

| Group | Skills | Source |
|---|---|---|
| Interface design | `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-motion`, `better-typography`, `better-ui`, `better-writing`, `interface-review`, `viewport-audit`, `break`, `variant`, `state-machine`, `explain-interface`, `build-design`, `upskill` | github.com/jakubkrehel/skills at `db4bc36` (MIT), copied from `../mobile` |
| Engineering | `code-review-and-quality`, `constraint-driven-development`, `doubt-driven-development`, `source-driven-development` | addyosmani/agent-skills (MIT), copied from `../mobile` |
| Workflow | `afk`, `scrapling` | copied from `../mobile` |
| Marketing: foundation | `product-marketing` (writes/updates `.agents/product-marketing.md`, read by all marketing skills), `marketing-psychology`, `customer-research`, `competitors`, `competitor-profiling` | github.com/coreyhaines31/marketingskills at `0e8a518` (MIT) |
| Marketing: copy | `copywriting`, `copy-editing` | same |
| Marketing: conversion | `cro`, `signup`, `launch` | same |
| Marketing: SEO / AEO / GEO | `seo-audit`, `ai-seo`, `schema`, `site-architecture`, `programmatic-seo`, `content-strategy` | same |
| Writing | `humanizer` (removes AI-writing tells from copy; run on every text before review) | github.com/blader/humanizer at `a32f244` (MIT) |
| Marketing: measurement | `analytics`, `conversion-tracking` | same |

Marketing skills were copied without their `evals/` folders. Some reference files link to `tools/` in the upstream repo (partner integrations); those links are not vendored. To update: clone the upstream repo again, copy the same skill folders, and update the SHA above.

## Agents in `.claude/agents/` (all read-only)

| Agent | Use it |
|---|---|
| `design-reviewer` | Before merging any UI change |
| `seo-geo-auditor` | Before merging changes to pages, metadata, structured data, robots, sitemap, llms.txt |
| `copy-reviewer` | After writing or changing copy in `messages/*.json` |

## First time on a new computer

1. `brew install node uv rtk-ai/tap/rtk`
2. Open Claude Code in this folder, trust it, accept the plugins and the `scrapling` server, restart.
3. If you commit without Claude: `git config core.hooksPath .githooks`
