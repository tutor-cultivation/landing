# Landing page v1: design

Date: 2026-12-11. Approved plan: founder session of 2026-12-11.

## Intent
A public page for Gymi Mathe while the app is TestFlight-only. Its one job: **Zurich parents join the waitlist**. Secondary: be found and cited for "Gymiprüfung Mathe üben / ZAP vorbereiten" in Google and AI answers.

## Decided by the founder
- Look: **version A, Notebook** (paper, 5 mm grid, ink, royal-blue accent, Nunito + Caveat pen notes, highlighter marks, 3D lip buttons). Prototype: two versions shown side by side, A chosen.
- Audience parents; German default (`/de`), English toggle (`/en`). Brand "Gymi Mathe".
- Founder story from the founder's portfolio: 8 years of tutoring, 20+ students, MSc Computer Science at ETH Zurich.
- Animations inspired by Magic UI, Animate UI, Vengeance UI, UILora, ForgeUI.
- Add the humanizer skill; write copy with the marketingskills copywriting skills.

## Builder's calls (founder may override)
- **"Sie" for parents** in German; children in examples addressed with "du".
- **No verbatim exam tasks on the page.** Copy says "built on all 20 past ZAP1 exams" and "task types … with fresh numbers"; the phone demo uses our own exam-style task (¾ of 2 h 40 min). Reason: the licence for public use of past exam tasks is still open.
- **Founder quote is a draft** written from the portfolio entry; the founder edits or approves it before launch.
- **Native Next.js 16 dictionaries** (`next/root-params`, `messages/*.json`) instead of next-intl: fewer moving parts with `cacheComponents`; all pages stay static.
- FAQ uses native `<details>` (answers in the HTML for SEO; Animate UI's accordion needs an outdated package).
- Testimonials component exists but renders nothing until `src/content/testimonials.ts` has real quotes.

## Sections (in order)
Nav · Hero (word-rotate, highlighter, iPhone demo loop, waitlist form) · Proof marquee + ETH line · How it works (3 steps) · Features bento · Stats (number ticker, real numbers only) · Why it works · Testimonials (hidden) · Compare · FAQ · Founder · Final CTA · Footer. Plus `/[lang]/changelog`.

## Constraints
Tokens only from `src/app/globals.css`; every string from `messages/*.json`; reduced motion everywhere; no fabricated proof; Swiss Standard German; RLS on the waitlist table; no push without the founder.

## Left to the builders
Exact spacing and motion values (use `better-motion` / `better-ui`), component internals, OG image design, changelog entries.
