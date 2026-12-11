# Landing v1: progress

Spec: `docs/superpowers/specs/2026-12-11-landing-design.md`. Prototype (look A = Notebook): `docs/superpowers/specs/assets/prototype-a-b.html`.
Base branch: `feat/landing-v1`. Workers run in `../landing-wt/<task>` on `feat/landing-<task>`; the orchestrator merges into `feat/landing-v1`. Never push.

| Task | Branch | Owns | Status |
|---|---|---|---|
| sections | feat/landing-sections | `src/app/[lang]/page.tsx`, `src/components/sections/**`, `src/components/ui/**`, `globals.css` additions | merged |
| copy | feat/landing-copy | values in `messages/en.json`, `messages/de.json` (keys fixed) | merged (e08de3b) |
| seo | feat/landing-seo | `src/lib/seo.ts`, `src/components/seo/**`, `robots.ts`, `sitemap.ts`, OG image, icons, `public/llms.txt`, `/[lang]/changelog`, `/[lang]/impressum`, `/[lang]/datenschutz`, `src/content/changelog.ts` | merged |
| waitlist | feat/landing-waitlist | `src/components/waitlist/**`, `src/lib/waitlist/**`, server action, `../mobile/supabase/migrations/*_waitlist.sql`, Vercel Analytics | merged |

## Status 2026-12-11 evening
All four tasks merged into `feat/landing-v1`; worktrees removed (branches kept). Orchestrator fixes after merge: site URL required in production, `Vary: Accept-Language` on the locale redirect, `cn` knows the custom text tokens, fade-ins render visible without JS, compare table no longer widens the page at 375 px, price (CHF 20/month after 7 free days) in JSON-LD and llms.txt, marketing context v2.
Checks: build, lint, tsc, 22 Vitest tests; Lighthouse mobile /de: 100 / 100 / 96 (Vercel insights 404 locally) / 100.

## Founder to-do before launch
- Approve the founder quote (`messages/*.json` → `founder.quote`).
- Domain → `NEXT_PUBLIC_SITE_URL`; Vercel project; Supabase keys in `.env.local` / Vercel env.
- Apply `../mobile/supabase/migrations/20261211180000_waitlist.sql` (not committed in mobile).
- Impressum + Datenschutz text (TODO placeholders; pages are noindex until filled).
- Co-founder proofreads the German.
- Confirm cancellation terms for the subscription and whether past exam tasks may be named publicly.
