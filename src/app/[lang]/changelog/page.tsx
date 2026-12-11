import type { Metadata } from "next";
import { SubpageShell } from "@/components/seo/subpage-shell";
import { changelog } from "@/content/changelog";
import { htmlLang } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(await getLocale(), "changelog");
}

export default async function ChangelogPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const p = t.pages.changelog;
  const formatDate = new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: "long", timeZone: "Europe/Zurich" });

  return (
    <SubpageShell locale={locale} page="changelog" t={t}>
      <header className="max-w-prose">
        <p className="font-hand text-2xl text-pen">{p.eyebrow}</p>
        <h1 className="mt-1 text-balance font-display text-4xl font-black text-ink sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-pretty text-lg text-ink-muted">{p.lead}</p>
      </header>

      <ol className="relative mt-14 space-y-12 border-l-2 border-accent-tint pl-8 sm:ml-40 sm:pl-10">
        {changelog.map((entry) => (
          <li key={`${entry.date}-${entry.title.en}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[calc(2rem+7px)] size-3 rounded-full bg-accent ring-4 ring-paper sm:-left-[calc(2.5rem+7px)]"
            />
            <article>
              <time
                dateTime={entry.date}
                className="block font-hand text-xl text-pen sm:absolute sm:top-0 sm:-left-[12.5rem] sm:w-36 sm:text-right"
              >
                {formatDate.format(new Date(`${entry.date}T12:00:00Z`))}
              </time>
              <h2 className="mt-1 text-balance font-display text-2xl font-extrabold text-ink sm:mt-0">
                {entry.title[locale]}
              </h2>
              <p className="mt-2 max-w-prose text-pretty leading-relaxed text-ink-muted">{entry.body[locale]}</p>
            </article>
          </li>
        ))}
      </ol>
    </SubpageShell>
  );
}
