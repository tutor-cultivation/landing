import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import de from "../../messages/de.json";
import en from "../../messages/en.json";

// Owned by the SEO task: canonical, hreflang, Open Graph, Twitter. Minimal for now.
export function buildMetadata(locale: Locale): Metadata {
  const t = (locale === "de" ? de : en).meta;
  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
  };
}
