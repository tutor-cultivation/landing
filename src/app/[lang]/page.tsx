import { JsonLd } from "@/components/seo/json-ld";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

// Owned by the sections task: compose the sections from src/components/sections/.
export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <main id="main" className="bg-squared mx-auto max-w-6xl px-6 py-24">
      <h1 className="font-display text-6xl font-black">{t.hero.titleStart} <mark className="bg-highlighter">{t.hero.titleMark}</mark></h1>
      <p className="mt-6 text-xl text-ink-muted">{t.hero.lead}</p>
      <div className="mt-8"><WaitlistForm t={t.waitlist} id="email-hero" source="hero" /></div>
      <JsonLd locale={locale} />
    </main>
  );
}
