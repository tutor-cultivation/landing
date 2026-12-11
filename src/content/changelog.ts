import type { Locale } from "@/i18n/config";

export type ChangelogEntry = {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  title: Record<Locale, string>;
  body: Record<Locale, string>;
};

// Real milestones only, newest first. Sources: ../mobile git history and ../mobile/research/.
// Add an entry when something ships; never list plans as done.
export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-11",
    title: {
      en: "Every ZAP1 math exam since 2007, mapped",
      de: "Alle ZAP1-Matheprüfungen seit 2007 ausgewertet",
    },
    body: {
      en: "We broke the 179 tasks of all 20 past ZAP1 math exams into 205 small skills. The new lesson path is planned around this map, starting with the task types the exam tests most often.",
      de: "Wir haben die 179 Aufgaben aller 20 bisherigen ZAP1-Matheprüfungen in 205 kleine Fähigkeiten zerlegt. Der neue Lernpfad baut auf dieser Karte auf und beginnt mit den Aufgabentypen, die am häufigsten geprüft werden.",
    },
  },
  {
    date: "2026-12-11",
    title: {
      en: "A new look: the Notebook",
      de: "Ein neuer Look: das Notizheft",
    },
    body: {
      en: "We picked one calm design for the app and this website: squared paper, ink and a yellow highlighter.",
      de: "Wir haben ein ruhiges Design für die App und diese Website gewählt: Karopapier, Tinte und gelber Leuchtstift.",
    },
  },
  {
    date: "2026-12-10",
    title: {
      en: "First working version of the app",
      de: "Erste lauffähige Version der App",
    },
    body: {
      en: "A learning path with 49 lessons, one task per screen with instant feedback, and timed 60-minute mock exams in the ZAP format.",
      de: "Ein Lernpfad mit 49 Lektionen, eine Aufgabe pro Bildschirm mit sofortiger Rückmeldung und Probeprüfungen im ZAP-Format mit 60 Minuten Zeit.",
    },
  },
];
