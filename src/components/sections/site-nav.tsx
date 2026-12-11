import Link from "next/link"

import type { Locale } from "@/i18n/config"
import { locales } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { Container, lipButtonClass } from "./primitives"

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-[0.625rem] bg-accent text-xl font-black text-accent-ink",
        className
      )}
    >
      ÷
    </span>
  )
}

export function LanguageSwitch({
  locale,
  ui,
  label,
  className,
}: {
  locale: Locale
  ui: Dictionary["ui"]
  label: string
  className?: string
}) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "flex shrink-0 items-center rounded-full border-[1.5px] border-border-strong p-0.5 text-sm font-bold",
        className
      )}
    >
      {locales.map((l) => {
        const current = l === locale
        return (
          <li key={l}>
            <Link
              href={`/${l}`}
              hrefLang={l === "de" ? "de-CH" : l}
              lang={l === "de" ? "de-CH" : l}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 transition-colors duration-150",
                current ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
              )}
            >
              <span aria-hidden="true">{ui.languages[l].short}</span>
              <span className="sr-only">{ui.languages[l].name}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function SiteNav({ t, ui, locale }: { t: Dictionary["nav"]; ui: Dictionary["ui"]; locale: Locale }) {
  const links = [
    { href: "#how", label: t.how },
    { href: "#why", label: t.why },
    { href: "#faq", label: t.faq },
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md backdrop-saturate-150">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link
          href={`/${locale}`}
          aria-label={t.home}
          className="flex min-w-0 items-center gap-2.5 rounded-md text-xl font-black tracking-[-0.01em]"
        >
          <LogoMark />
          <span className="max-[25rem]:sr-only">{site.name}</span>
        </Link>
        <nav aria-label={ui.mainNav} className="flex items-center gap-3 sm:gap-5">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-[0.9375rem] font-semibold text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch locale={locale} ui={ui} label={t.language} />
          <a href="#join" className={cn(lipButtonClass, "h-10 px-4 text-sm")}>
            {t.cta}
          </a>
        </nav>
      </Container>
    </header>
  )
}
