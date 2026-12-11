import Link from "next/link";
import type { ReactNode } from "react";
import { htmlLang, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type PagePath } from "@/lib/seo";
import { site } from "@/lib/site";
import { LogoMark } from "./logo-mark";

type Props = {
  locale: Locale;
  page: PagePath;
  t: Pick<Dictionary, "pages" | "footer" | "nav">;
  children: ReactNode;
};

/** Small header and footer for the secondary pages (changelog, imprint, privacy). The home page has its own nav and footer. */
export function SubpageShell({ locale, page, t, children }: Props) {
  const c = t.pages.common;
  const linkClass =
    "rounded-sm underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <div className="bg-squared flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:shadow-offset"
      >
        {t.nav.skip}
      </a>
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-6">
        <Link
          href={localePath(locale)}
          aria-label={c.home}
          className="flex items-center gap-2.5 rounded-md font-display text-lg font-black text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <LogoMark className="size-8" />
          <span aria-hidden="true">{site.name}</span>
        </Link>
        <nav aria-label={c.languageLabel}>
          <ul className="flex gap-1 text-sm font-bold">
            {locales.map((l) => (
              <li key={l}>
                <Link
                  href={localePath(l, page)}
                  hrefLang={htmlLang[l]}
                  lang={htmlLang[l]}
                  aria-current={l === locale ? "true" : undefined}
                  className="block rounded-md px-3 py-2 text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent aria-[current]:bg-surface aria-[current]:text-ink aria-[current]:shadow-lip-line"
                >
                  {c.languages[l]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-8 sm:pt-12">
        {children}
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-6 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <nav aria-label={c.footerNav}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li><Link href={localePath(locale)} className={linkClass}>{c.backHome}</Link></li>
              <li><Link href={localePath(locale, "changelog")} className={linkClass}>{t.footer.changelog}</Link></li>
              <li><Link href={localePath(locale, "impressum")} className={linkClass}>{t.footer.imprint}</Link></li>
              <li><Link href={localePath(locale, "datenschutz")} className={linkClass}>{t.footer.privacy}</Link></li>
              <li><a href="/llms.txt" className={linkClass}>{c.llms}</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
