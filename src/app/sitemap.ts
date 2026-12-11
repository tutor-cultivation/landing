import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { absoluteUrl, indexedPages, languageAlternates } from "@/lib/seo";
import { changelog } from "@/content/changelog";

// Home and changelog in both locales, each with its hreflang alternates.
// Legal pages are left out while they are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPages.flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, page),
      ...(page === "changelog" && { lastModified: changelog[0].date }),
      alternates: { languages: languageAlternates(page, true) },
    })),
  );
}
