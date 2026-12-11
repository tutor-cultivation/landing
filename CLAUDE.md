# Gymi Mathe – landing page

Marketing site for the Gymi Mathe app (ZAP1 math prep for the Zurich Gymi exam).
Goal of the page: **waitlist signups from Zurich parents**. The app is not in the stores yet (TestFlight only).
Sister repo: `../mobile` (the app, the Supabase backend, the research library).

## Commits
Follow Conventional Commits 1.0.0 (https://www.conventionalcommits.org/en/v1.0.0/).
`<type>(<scope>): <description>`, lowercase type, imperative description.
Types: feat, fix, build, chore, ci, docs, style, refactor, perf, test, revert.
Breaking change: `!` after type/scope, or a `BREAKING CHANGE:` footer.
`.githooks/commit-msg` rejects other formats and any Claude/Anthropic co-author trailer. Never add AI attribution to commits or PRs.

## Stack
@AGENTS.md

Next.js 16 (read `AGENTS.md`: check `node_modules/next/dist/docs/` before using a Next API; `cacheComponents` is on).
Next.js (App Router, TypeScript, `src/`), Tailwind 4, shadcn/ui, `motion`, `next-intl`. npm.
- Animated components come from the Magic UI and Animate UI registries via the shadcn CLI (`npx shadcn@latest add ...`). Check the component name and props in the official docs first (context7 / `source-driven-development`). Copy only the components the page uses. Other sources for patterns: Vengeance UI (stats counter), UILora, ForgeUI (animated form).
- Brand name, site URL and other constants live in `src/lib/site.ts`.

## Design
- `src/app/globals.css` (`@theme`) is the single source of design tokens. Use the same token names as `../mobile/src/global.css` where they exist. No hard-coded colours or sizes in components.
- Every animation respects `prefers-reduced-motion` (fall back to an opacity fade or no motion). Animate below-the-fold content only when it enters the viewport.
- The interface skills in `.claude/skills/` (`better-*`, `interface-review`, `viewport-audit`, `break`, `variant`, `state-machine`, `explain-interface`) are written for the web: apply them as written.
- Run the `design-reviewer` agent before merging UI changes.

## Copy and i18n
- German (`de`, Swiss Standard German) is the default locale, English (`en`) a toggle. Every user-facing string lives in `messages/de.json` and `messages/en.json`; no strings in components.
- Swiss German: "ss", never "ß". Amounts as "Fr. 12.50". Terms: Gymiprüfung, ZAP, Langzeitgymnasium.
- Write copy with the `copywriting` + `product-marketing` skills; the product context is `.agents/product-marketing.md` (read it first). The founder reads English: write English first, then German; the co-founder reviews the German.
- Run every new text through the `humanizer` skill, then the `copy-reviewer` agent.
- **Never fabricate** testimonials, quotes, ratings, user counts or results. Only cite numbers that exist in `../mobile/research/` (e.g. 20 past ZAP1 exams, 179 tasks, 205 skills). The testimonials section stays hidden while `src/content/testimonials.ts` is empty.
- "ETH": text only ("Gegründet von Studierenden der ETH Zürich"), never the ETH logo.
- No guilt, fear or scarcity copy ("last chance", "your child will fall behind").

## SEO / AEO / GEO
- Per-locale metadata with canonical and hreflang (`de-CH`, `en`, `x-default`), `sitemap.ts`, `robots.ts` (AI crawlers allowed), dynamic OG images, JSON-LD (`Organization`, `WebSite`, `MobileApplication`, `FAQPage`), `public/llms.txt`.
- Answer-first content: each FAQ answer starts with the direct answer in one sentence.
- Use the `seo-audit`, `ai-seo` and `schema` skills; run the `seo-geo-auditor` agent before merging changes to pages, metadata or structured data.

## Backend
Waitlist rows go to Supabase (the same project as the app). Schema changes go in migrations in `../mobile/supabase/migrations/`; enable RLS on every table. The anon key may only insert into `waitlist`, never select.

## Herdr (agent workflow)
The founders run Claude Code inside the Herdr app. Use `hc` (herdr-core CLI, ships with the app), not `herdr`. Run `hc --skill` for the full manual.
- Big or multi-task work: don't do it all in one session. Start one worker per task with `hc run --bg --name <task> --cwd <dir> claude --permission-mode auto "<task>; report with hc send $HC_TERMINAL_ID when done or stuck"`. Each worker gets its own context.
- Wait with `hc wait --children all` (one wait per tool call, never sleep/poll). Check with `hc ls`, `hc read --lines 80 <name>`, `hc send <name> "..."`.
- Workers never start more agents unless told to. Parallel workers each use their own git worktree.
- Track multi-task progress in a file (e.g. `.superpowers/sdd/<plan>/progress.md`) so a fresh session can resume.
