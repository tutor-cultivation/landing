import type { Metadata } from "next";
import { LegalPage } from "@/components/seo/legal-page";
import { SubpageShell } from "@/components/seo/subpage-shell";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";

// Noindex until the founder fills in the TODO fields (see buildPageMetadata).
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(await getLocale(), "impressum");
}

export default async function ImpressumPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const p = t.pages.impressum;
  return (
    <SubpageShell locale={locale} page="impressum" t={t}>
      <LegalPage title={p.title} draftNote={p.draftNote} sections={p.sections} labels={t.pages.common} />
    </SubpageShell>
  );
}
