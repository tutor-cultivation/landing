import type { Dictionary } from "@/i18n/dictionaries";

type Section = { title: string; lines: { text: string; todo?: boolean }[] };
type Props = {
  title: string;
  draftNote: string;
  sections: Section[];
  labels: Dictionary["pages"]["common"];
};

/** Imprint / privacy body. Lines with `todo: true` are founder placeholders and render as clearly marked gaps. */
export function LegalPage({ title, draftNote, sections, labels }: Props) {
  return (
    <article className="rounded-2xl border border-line bg-surface px-6 py-8 shadow-lip-line sm:px-10 sm:py-10">
      <p className="inline-flex items-center rounded-full bg-highlighter px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-ink">
        {labels.draft}
      </p>
      <h1 className="mt-4 text-balance font-display text-4xl font-black text-ink sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-prose text-pretty text-ink-muted">{draftNote}</p>
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title} aria-labelledby={slug(section.title)}>
            <h2 id={slug(section.title)} className="font-display text-xl font-extrabold text-ink">
              {section.title}
            </h2>
            <div className="mt-3 max-w-prose space-y-3 leading-relaxed text-ink">
              {section.lines.map((line) =>
                line.todo ? (
                  <p
                    key={line.text}
                    className="rounded-md border-2 border-dashed border-mark-x/60 bg-paper px-3 py-2 text-ink-muted"
                  >
                    <strong className="mr-2 font-extrabold uppercase tracking-wide text-mark-x">
                      {labels.todo}:
                    </strong>
                    {line.text}
                  </p>
                ) : (
                  <p key={line.text} className="text-pretty">{line.text}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function slug(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
