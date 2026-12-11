
## Rules for every worker
- Work only in your worktree (your cwd). Your branch is already checked out. First run `npm ci`.
- Read `CLAUDE.md`, `AGENTS.md` and `docs/superpowers/specs/2026-12-11-landing-design.md` first. Next.js is v16.5 with `cacheComponents`: check `node_modules/next/dist/docs/` before using a Next API.
- Touch only the files your task owns (see `.superpowers/sdd/landing-v1/progress.md`). If you need a change elsewhere, say so in your report instead.
- Never invent testimonials, quotes, user counts, ratings or results. Never push. Never start hc workers or other Claude sessions (Claude subagents via the Agent tool for the review agents named in your task are fine).
- Commit on your branch with Conventional Commits (`feat(landing): ...`), no AI attribution. `npm run build`, `npm run lint` and `npx tsc --noEmit` must pass before your last commit.
- If you start a dev server, use the port given in your first message, and stop it when done.
- When done or stuck, report in under 15 lines with `hc send <parent id> "<report>"` (the parent id is in your first message): what you built, files, checks run, open questions.
