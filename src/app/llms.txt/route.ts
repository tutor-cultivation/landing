import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

// llms.txt (https://llmstxt.org): a plain-text summary for AI systems. Generated so the links are absolute
// and follow site.url. Only verifiable facts (see .agents/product-marketing.md and ../mobile/research/).
export function GET() {
  const body = `# Gymi Mathe

> Gymi Mathe is a phone app that prepares 6th graders in the canton of Zurich, Switzerland, for the math part of the ZAP1 Gymiprüfung, the central entrance exam for the Langzeitgymnasium. Children practise in short daily lessons built on all 20 past ZAP1 math exams (2007 to 2026). The app is in testing with a small group of families and is not in the App Store yet; parents can join a waitlist on this website.

## Who it is for

- Parents in the canton of Zurich whose child will sit the ZAP1 (end of 6th grade) for the Langzeitgymnasium. The parent decides; the child (age 11 to 12) uses the app.
- Not covered yet: the ZAP2 for the Kurzzeitgymnasium, the German part of the exam, and exams in other cantons.

## Key facts

- Exam: ZAP1 math (Zentrale Aufnahmeprüfung, canton of Zurich): 9 tasks, 36 points, 60 minutes. The next exam day is 8 March 2027.
- Content basis: all 20 past ZAP1 math exams from 2007 to 2026, 179 tasks, broken down into 205 small skills and 25 recurring task types.
- Lessons: one task per screen, instant feedback, a "Warum?" (Why?) explanation after each answer, and hints that ask a guiding question instead of giving the answer. Topics come back on a schedule so the child still remembers them on exam day.
- Mock exams: timed, in the 60-minute ZAP format.
- Price: free during the beta, with no ads and no in-app purchases.
- Platform: iPhone and iPad first; Android later.
- Languages: German (default) and English.
- Status: in testing with a small group of families (not yet in the App Store). Waitlist open.
- Founded by students of ETH Zurich; founder Thösam Norlha-Tsang (MSc Computer Science, ETH Zurich) has tutored more than 20 students in math and science over eight years. Gymi Mathe is not an official service of ETH Zurich or of the Zurich education department.

## Pages

- [Home (German)](${absoluteUrl("de")}): what the app does, how it works, FAQ, waitlist
- [Home (English)](${absoluteUrl("en")}): the same page in English
- [Changelog (German)](${absoluteUrl("de", "changelog")}): dated product milestones
- [Changelog (English)](${absoluteUrl("en", "changelog")}): dated product milestones
- [Sitemap](${new URL("/sitemap.xml", site.url)})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
