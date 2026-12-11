# Landing v1: progress

Spec: `docs/superpowers/specs/2026-12-11-landing-design.md`. Prototype (look A = Notebook): `docs/superpowers/specs/assets/prototype-a-b.html`.
Base branch: `feat/landing-v1`. Workers run in `../landing-wt/<task>` on `feat/landing-<task>`; the orchestrator merges into `feat/landing-v1`. Never push.

| Task | Branch | Owns | Status |
|---|---|---|---|
| sections | feat/landing-sections | `src/app/[lang]/page.tsx`, `src/components/sections/**`, `src/components/ui/**`, `globals.css` additions | started |
| copy | feat/landing-copy | values in `messages/en.json`, `messages/de.json` (keys fixed) | merged (e08de3b) |
| seo | feat/landing-seo | `src/lib/seo.ts`, `src/components/seo/**`, `robots.ts`, `sitemap.ts`, OG image, icons, `public/llms.txt`, `/[lang]/changelog`, `/[lang]/impressum`, `/[lang]/datenschutz`, `src/content/changelog.ts` | started |
| waitlist | feat/landing-waitlist | `src/components/waitlist/**`, `src/lib/waitlist/**`, server action, `../mobile/supabase/migrations/*_waitlist.sql`, Vercel Analytics | started |
