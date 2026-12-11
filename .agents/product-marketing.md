# Product Marketing Context

**Document version:** v2
**Last updated:** 2026-12-11

*Auto-drafted from the mobile repo (`competitors/`, `research/`, `docs/roadmap/`, `docs/superpowers/specs/2026-12-11-roadmap-design.md`, `docs/design/visual-direction.md`). Every "TODO (founder)" is a gap: do not fill it with invented facts.*

## Product Overview
**One-liner:** Gymi Mathe is a phone app that prepares Zurich 6th graders for the math part of the Gymiprüfung (ZAP1), in short daily lessons.
**What it does:** Short lessons, one exercise per screen, built from all 20 past ZAP1 math exams (2007–2026). Each lesson mixes formats (tiles, number lines, bar models, cubes), gives instant feedback with a "Warum?" explanation and 3 hints that never give away the answer, and brings old topics back so the child remembers them on exam day. Timed Probe-ZAP mock exams in the real 60-minute format come later.
**Product category:** Gymiprüfung / ZAP-Vorbereitung (exam prep), math learning app. Parents search for "Gymiprüfung Vorbereitung", "ZAP Vorbereitung", "Gymi Mathe".
**Product type:** Native mobile app. iOS first. Today in TestFlight only, not in the App Store yet.
**Business model:** Subscription: CHF 20 a month after a 7-day free trial (founder decision 2026-12-11). No ads, no in-app purchases beyond the subscription. Platforms: iPhone now; iPad and web coming soon; no Android yet.

## Target Audience
**Target companies:** None (consumer). Families in the canton of Zurich with a child in 5th or 6th grade who will sit ZAP1 for the Langzeitgymnasium. Exam day: 8 March 2027.
**Decision-makers:** The parent decides and installs; the child (11–12) uses it daily.
**Primary use case:** Daily math practice for ZAP1 that the child does on their own, aligned with the real exam.
**Jobs to be done:**
- "Help my child get ready for the math part of the Gymiprüfung without a CHF 2,000+ course."
- "Show me that the practice matches the real ZAP, not general school math."
- "Give my child something they will open by themselves for 10 minutes a day."
**Use cases:**
- 5th grader starting early, a few lessons a week.
- 6th grader in the last months before March, mixed review plus mock exams.
- Child already in a Vorbereitungskurs who wants extra practice at home.
- Non-German-speaking family: English toggle, with the German exam words shown on tap.

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| Parent (decides, would pay later) | Fit with the real ZAP, child's stress level, cost, data safety, screen time that is worth it | Courses cost CHF 1,195–3,000, tutors CHF 80–120/h; hard to judge which app is serious | Practice built from every past ZAP1 math task for CHF 20 a month (7 days free), no ads, no dark patterns. TODO (founder): verbatim parent wording |
| Child 11–12 (user) | Not boring, not babyish, feeling of progress, not feeling stupid | School lessons don't cover the exam; practice sheets are dull | Short lessons with things to touch and solve, kind feedback ("Nicht ganz", never red), visible progress |
| Adult retaker / learner | Clear, grown-up design; refresh math basics | Most prep apps look like kids' games | Same app with no cartoon look, works at any age. TODO (founder): who exactly is this person, and do we market to them at all now? |

## Problems & Pain Points
**Core problem:** About 4,772 children sat ZAP1 for the 2026 exam, and for the Lang and Kurz gymnasium exams together the pass rate was 48.2% (Bildungsdirektion ZH, May 2026). Pupils say regular lessons do not cover the exam (UZH survey, reported by Tsri, July 2026). So families buy extra prep.
**Why alternatives fall short:**
- Private courses and tutors are expensive (CHF 1,500 for a 5-day intensive, CHF 2,000–3,000 per season, CHF 80–120/h for Gymi tutors).
- The deepest ZAP platform (GoGymi) is web-first, built for schools, and costs CHF 49/month or CHF 390/year.
- Cheaper apps are broad (StudySwiss: 12 cantons, all subjects) or thin (Fit4Gymi: AI scanner, little curriculum).
- Big learning apps (Duolingo Math, Brilliant, Knowunity) have no Swiss or ZAP content.
**What it costs them:** Money (see above), family time and evenings spent on worksheets. TODO (founder): hours per week families spend, from interviews.
**Emotional tension:** Fear that the child falls behind kids with paid courses, pressure on a 12-year-old, doubt about whether practice matches the exam. TODO (founder): verbatim parent and child quotes.

## Competitive Landscape
**Direct:** GoGymi ("ZAP-Vorbereitung für das Lang- und das Kurzzeitgymnasium in Zürich") — falls short because it is a web platform for schools, not a phone-first daily habit; costs CHF 49/month. Strong: city and canton backing, 2,461 children, real exams, solution videos.
**Direct:** StudySwiss ("Keine Noten. Keine Serie. Kein Druck.") — falls short because it spreads across 12 cantons and all subjects, and refuses any game feel. CHF 99/year.
**Direct:** Fit4Gymi ("ZAP Vorbereitung & KI-Tutor") — falls short because it is a solo side project, its learning core is AI-generated (the listing admits the AI can "halluzinieren"), iPhone only. CHF 149/year.
**Secondary:** Private Vorbereitungskurse and Gymi tutors (Nachhilfe) — fall short on price (CHF 1,195–3,000 per season) and fixed times; good on human attention.
**Secondary:** Free municipal school courses — not for everyone (e.g. Stadt Zürich requires grade 5 in German and math), fixed schedule. A canton proposal (July 2026) may make them mandatory in every municipality.
**Indirect:** General apps (Duolingo Math: "Math is hard, so we made it fun"; Brilliant: "Your personal tutor for math and coding"; Knowunity) — no ZAP alignment, English or German-Abitur content.
**Indirect:** Past-paper PDFs and worksheets at home — free but no feedback, no plan, the parent must explain.

## Differentiation
**Key differentiators:**
- Only ZAP1 math, mapped in full: 179 past tasks broken into 205 small skills, most-tested types first.
- Native phone app with game-like lessons (many formats, things to touch), not a web portal or worksheet.
- One price (CHF 20 a month, 7 days free), with no ads, gems, energy limits or paid extras.
- German by default, full English toggle, with the German exam word on tap.
- Later: a Socratic AI tutor that asks questions after a mistake and never gives the answer, off by default. Built on the founder's ETH master thesis.
**How we do it differently:** Each lesson moves from a puzzle to a worked example, to practice in at least 4 formats, to a real ZAP-style task. Retries use fresh numbers. Old topics come back on a schedule planned back from exam day.
**Why that's better:** The child practises what the exam actually tests, remembers it in March, and does it by choice in short sessions.
**Why customers choose us:** TODO (founder): no customers yet; fill in after TestFlight families.

## Objections
| Objection | Response |
|-----------|----------|
| "CHF 20 a month for an app?" | One tutoring hour costs CHF 80–120; a season course CHF 1,195–3,000. Try 7 days free, no ads, no extras, cancel any time (TODO founder: confirm cancellation terms). |
| "Is it really aligned with the ZAP?" | Built from all 20 past ZAP1 math exams (2007–2026), 179 tasks, 205 skills. TODO (founder): may we say "echte ZAP-Aufgaben" publicly before the Bildungsdirektion licence? |
| "AI with my 12-year-old?" | No live AI in lessons today. The planned tutor is off by default, needs parent consent, never gives answers, and its numbers are checked by code. |
| "Why not GoGymi, which my child's school uses?" | Use both if you like. Gymi Mathe is the 10-minute daily habit on the phone, math only, CHF 20 a month after 7 free days. |
| "Another app = more screen time / more pressure." | Short sessions, no guilt streaks, no countdown in red, notifications off by default. |
| "It's not in the App Store." | Correct: TestFlight with test families first. The waitlist gets access first. TODO (founder): public release date wording. |

**Anti-persona:** ZAP2 / Kurzgymnasium candidates (later), families who want German or essay prep (later), other cantons (later), Android-only families (iOS first), parents who want a pass guarantee or a grade prediction, kids who want a game with prizes.

## Switching Dynamics
**Push:** Course prices, fixed course times, dull worksheets, a child who won't practise alone, apps that are not about the ZAP.
**Pull:** Affordable (CHF 20 a month, 7 days free), ZAP-specific, phone-first, short lessons the child likes, built by ETH learning-science people.
**Habit:** "We already booked a course", the school's GoGymi licence, printed past papers, a known tutor.
**Anxiety:** Is an app worth CHF 20 a month? Is the content correct? Is my child's data safe? Will it replace real practice on paper (the exam is on paper)?

## Customer Language
**How they describe the problem:**
- TODO (founder): collect verbatim lines from Zurich parents (interviews, WhatsApp parent groups, forums).
**How they describe us:**
- TODO (founder): none yet; collect from TestFlight families.
**Words to use:** Gymiprüfung, ZAP, ZAP1, Langzeitgymnasium (also Langgymnasium), Aufnahmeprüfung, Gymi-Vorbereitung, üben, Lektion, Probe-ZAP, "5 Minuten am Tag", Matheteil.
**Words to avoid:** "falsch" in product copy (use "Nicht ganz" / "Noch nicht"); fear lines like "Nur noch 88 Tage!" or "Wenn du die ZAP nicht schaffst…" (research: threat messages lower motivation); "garantiert bestehen" (we have no proof); "KI beantwortet alles" (our AI never gives answers); "Kinder-App", mascots, "Super!!! 🎉" (not babyish); "ß" (Swiss).
**Swiss German wording:** Write Swiss Standard German: "ss", never "ß" (Spass, gross, Strasse); amounts as "Fr. 12.50" or "CHF 12.50". Terms parents use, all seen in the research sources: Gymiprüfung, ZAP, Langzeitgymnasium / Langgymnasium, Aufnahmeprüfung, Nachhilfe, Vorbereitungskurs / Gymi-Vorbereitungskurs. Children are addressed with "du". Parents are addressed with "Sie" on the website (builder's call, 2026-12-11); the co-founder should proofread all German.
**Glossary:**
| Term | Meaning |
|------|---------|
| ZAP1 | Zurich entrance exam for the Langzeitgymnasium, end of 6th grade. Math is 9 tasks, 36 points, 60 min. Pass mark 4.5 (4.75 with the Vornote) |
| ZAP2 | Exam for the Kurzzeitgymnasium (after 2nd/3rd Sek). Not covered yet |
| Vornote | School grade that counts together with the exam |
| Probe-ZAP | Our timed mock exam in the real format |
| Knacknuss | A real ZAP-style task at the end of a lesson |
| Warum? | Explanation button after every answer |
| Frag Gymi | Planned AI chat, limited to math and the current lesson |
| KC (knowledge component) | Internal term for one small skill. Don't use in marketing; say "Fähigkeiten" / "skills" |

## Brand Values
*All proposed. Derived from what the product already refuses (competitors README "What we avoid", roadmap anti-goals). Founder to confirm.*

**1. Practice is never locked.** (proposed) You can keep practising whenever you want; no hearts or energy that run out.
*Costs us:* TODO (founder): what do we give up? (Context: Duolingo and Knowunity use hearts/energy to drive upgrades.)

**2. Nothing to buy inside a lesson.** (proposed) No gems, no ads, no paid cosmetics; your child's attention is not sold.
*Costs us:* TODO (founder): confirm the revenue we refuse.

**3. Your child is not ranked against strangers.** (proposed) No public leagues, no contact upload.
*Costs us:* TODO (founder).

**4. Correct math, or no math.** (proposed) No live AI answers without checks; every exercise is solved blind before it ships, and AI numbers are checked by code.
*Costs us:* TODO (founder).

**5. No guilt, no fear.** (proposed) No guilt-driven streaks, no red countdown, no "you will fail the Gymi" copy.
*Costs us:* TODO (founder).

**Where each one is enforced:** (documents only; code citations not yet verified)
1. `mobile/competitors/README.md` "What we avoid"; roadmap spec §3 anti-goals. TODO (founder): code or feature reference.
2. Same two documents. TODO (founder): code or feature reference.
3. Same two documents. TODO (founder): code or feature reference.
4. Roadmap spec §3 and §8; `check-content` blind-solve skill. TODO (founder): confirm.
5. Roadmap spec §3, §4 (neutral grey "Noch nicht", never red), §7 (weekly plan, never a red countdown). TODO (founder): confirm.

## Brand Voice
*Draft from product design docs, not from copy that performed. TODO (founder): add 10–20 samples of your own writing and any copy that worked.*
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Calm | Plans and facts, not alarm | Flat or uninterested | "Noch 88 Tage · dein Plan: 3 Lektionen pro Woche" (research draft) |
| Kind but honest | Says when an answer is wrong, without shame | Praise for everything | "Nicht ganz" (shipped feedback title) |
| Grown-up | Clean, clear, works for a 12-year-old and an adult | Cold or school-like | "Warum?" / "Weiter" / "Prüfen" (shipped buttons) |
| Specific | Numbers and real exam facts over adjectives | Jargon (KCs, FSRS) | "20 Prüfungen, 179 Aufgaben" |

**Tone by context:**
- Support: Answer first, own mistakes in the first line.
- Launch: One concrete thing that is new and who it is for; no superlatives.
- Errors: What happened, what to do next; never blame the child.
- Sales (website, waitlist): Parent to parent, plain, one ask (join the waitlist).
- Social: The founders' own voice; learning science made simple.
**Terms we own:** Gymi Mathe, Probe-ZAP, Knacknuss, "Warum?", Frag Gymi.
**Never use (and why):** "falsch" (shames; we say "Nicht ganz"), exclamation-mark hype and emoji (babyish), fear and failure framing (research shows it hurts), "garantiert" (no proof), mascot talk (design decision: no characters).

## Proof Points
**Metrics:** 20 past ZAP1 math exams analysed (2007–2026), 179 tasks, 205 knowledge components mapped (verified in `research/zap1-concept-inventory.md`). Planned path: 35 units, 253 lessons. Current build: 49 lessons, 10 digitized exams. No user numbers yet. TODO (founder): TestFlight family count and results once they exist.
**Customers:** None yet. TODO (founder).
**Testimonials:**
> TODO (founder): none yet. Do not invent.
**Value themes:**
| Theme | Proof |
|-------|-------|
| Deep ZAP1 fit | 20 exams, 179 tasks, 205 skills; most-tested types (e.g. motion problems in 18 of 20 years) first |
| Built on learning science | Founder's ETH master thesis on Socratic AI tutoring, productive failure, knowledge tracing. TODO (founder): names, bios, permission to use "ETH" |
| Affordable | CHF 20 a month (7 days free) vs. CHF 99–390/year apps and CHF 1,195–3,000 courses |
| Safe for kids | No ads, no in-app purchases, AI off by default, notifications off by default (roadmap) |

## Goals
**Business goal:** Prove the product in Zurich with test families before ZAP on 8 March 2027, then a public launch for the 2028 cohort.
**Conversion action:** Waitlist signup by Zurich parents on the website.
**Current metrics:** TODO (founder): waitlist count, site visitors, conversion rate (none yet).

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| 2026-12-11 | ~~Do not mention price; free for a long time~~ superseded the same day | Founder decision (roadmap spec §2) | All copy | retired |
| 2026-12-11 | State the price openly: CHF 20 a month after a 7-day free trial; iPad and web coming soon | Founder decision (landing session) | Website copy, JSON-LD, llms.txt | active |
| 2026-12-11 | German is the default language; offer English as a full toggle | Founder decision; one founder does not speak German | Website, app | active |
| 2026-12-11 | Lessons that open with text cards and one format feel boring | Founder test of the MVP, n=1 | Product claims, demo videos | watch |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v2 (2026-12-11): price is now public (CHF 20/month after a 7-day trial), platforms updated, "Sie" for parents. Founder decisions from the landing session.
- v1 (2026-12-11) — v1 auto-drafted from mobile repo research.
