import type { Metadata } from "next";
import { defaultLocale, htmlLang, locales, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import de from "../../messages/de.json";
import en from "../../messages/en.json";

const messages = { de, en } as const;

/** Sub-pages under /[lang]/. The home page is "". */
export type PagePath = "" | "changelog" | "impressum" | "datenschutz";
type SubPage = Exclude<PagePath, "">;

/** Pages that are indexed and listed in the sitemap. Legal pages stay noindex until the founder fills them in. */
export const indexedPages: PagePath[] = ["", "changelog"];

const ogLocale: Record<Locale, string> = { de: "de_CH", en: "en_US" };

/** Site-relative path of a page in a locale, e.g. "/de" or "/en/changelog". */
export function localePath(locale: Locale, page: PagePath = ""): string {
  return page ? `/${locale}/${page}` : `/${locale}`;
}

/** Absolute URL of a page in a locale. */
export function absoluteUrl(locale: Locale, page: PagePath = ""): string {
  return new URL(localePath(locale, page), site.url).toString();
}

/** hreflang map: de-CH, en and x-default (the German page). */
export function languageAlternates(page: PagePath = "", absolute = false): Record<string, string> {
  const link = absolute ? absoluteUrl : localePath;
  const map: Record<string, string> = {};
  for (const locale of locales) map[htmlLang[locale]] = link(locale, page);
  map["x-default"] = link(defaultLocale, page);
  return map;
}

/**
 * The per-locale OG image from src/app/[lang]/opengraph-image.tsx. Sub-pages set their own openGraph,
 * which drops the inherited file image, so they reference it explicitly.
 */
function ogImage(locale: Locale) {
  return { url: `/${locale}/opengraph-image/default`, width: 1200, height: 630, alt: messages[locale].meta.ogAlt };
}

function shared(locale: Locale, page: PagePath, title: string, description: string): Metadata {
  const images = page ? [ogImage(locale)] : undefined;
  return {
    description,
    alternates: { canonical: localePath(locale, page), languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      url: localePath(locale, page),
      title,
      description,
      ...(images && { images }),
    },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}

/** Root metadata for /[lang] (called from the layout). Sub-pages override it with buildPageMetadata. */
export function buildMetadata(locale: Locale): Metadata {
  const t = messages[locale].meta;
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    title: { default: t.title, template: `%s | ${site.name}` },
    ...shared(locale, "", t.title, t.description),
    formatDetection: { telephone: false, email: false, address: false },
  };
}

/** Metadata for a sub-page: own title (via the layout's template), canonical and hreflang. */
export function buildPageMetadata(locale: Locale, page: SubPage): Metadata {
  const t = messages[locale].pages[page];
  const noindex = !indexedPages.includes(page);
  return {
    title: t.metaTitle,
    ...shared(locale, page, `${t.metaTitle} | ${site.name}`, t.metaDescription),
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
