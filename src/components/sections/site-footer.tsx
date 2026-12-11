import Link from "next/link"

import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

import { LanguageSwitch } from "./site-nav"
import { Container } from "./primitives"

const linkClass =
  "inline-flex min-h-6 items-center rounded-sm font-semibold underline decoration-line decoration-[1.5px] underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-current"

export function SiteFooter({
  t,
  ui,
  nav,
  locale,
}: {
  t: Dictionary["footer"]
  ui: Dictionary["ui"]
  nav: Dictionary["nav"]
  locale: Locale
}) {
  const links = [
    { href: `/${locale}/changelog`, label: t.changelog },
    { href: `/${locale}/impressum`, label: t.imprint },
    { href: `/${locale}/datenschutz`, label: t.privacy },
  ]
  return (
    <footer className="border-t border-line py-10 text-sm text-ink-muted">
      <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.rights}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label={ui.footerNav}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={linkClass}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/llms.txt"
                  className={linkClass}
                >
                  {ui.llmsTxt}
                </a>
              </li>
            </ul>
          </nav>
          <LanguageSwitch locale={locale} ui={ui} label={nav.language} />
        </div>
      </Container>
    </footer>
  )
}
