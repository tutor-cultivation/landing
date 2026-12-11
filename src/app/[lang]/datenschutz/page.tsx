import type { Metadata } from "next";
import { LegalPage } from "@/components/seo/legal-page";
import { SubpageShell } from "@/components/seo/subpage-shell";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";

// Noindex until the founder fills in the TODO fields (see buildPageMetadata).
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(await getLocale(), "datenschutz");
}

export default async function DatenschutzPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const p = t.pages.datenschutz;
  return (
    <SubpageShell locale={locale} page="datenschutz" t={t}>
      <LegalPage title={p.title} draftNote={p.draftNote} sections={p.sections} labels={t.pages.common} />
    </SubpageShell>
  );
}
