import { Compare } from "@/components/sections/compare"
import { Faq } from "@/components/sections/faq"
import { Features } from "@/components/sections/features"
import { FinalCta } from "@/components/sections/final-cta"
import { Founder } from "@/components/sections/founder"
import { Hero } from "@/components/sections/hero"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Proof } from "@/components/sections/proof"
import { SiteFooter } from "@/components/sections/site-footer"
import { SiteNav } from "@/components/sections/site-nav"
import { Stats } from "@/components/sections/stats"
import { Testimonials } from "@/components/sections/testimonials"
import { WhyItWorks } from "@/components/sections/why-it-works"
import { JsonLd } from "@/components/seo/json-ld"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

// Without JS, scroll reveals would stay invisible: show them as-is.
const noscriptCss = "[data-blur-fade]{opacity:1!important;filter:none!important;transform:none!important}"

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()])
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-control bg-ink px-4 py-3 font-bold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60"
      >
        {t.nav.skip}
      </a>
      <SiteNav t={t.nav} ui={t.ui} locale={locale} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero t={t.hero} waitlist={t.waitlist} ui={t.ui} />
        <Proof t={t.proof} />
        <HowItWorks t={t.how} />
        <Features t={t.features} />
        <Stats t={t.stats} />
        <WhyItWorks t={t.why} />
        <Testimonials t={t.testimonials} locale={locale} />
        <Compare t={t.compare} ui={t.ui} />
        <Faq t={t.faq} />
        <Founder t={t.founder} />
        <FinalCta t={t.final} waitlist={t.waitlist} />
      </main>
      <SiteFooter t={t.footer} ui={t.ui} nav={t.nav} locale={locale} />
      <JsonLd locale={locale} />
      <noscript>
        <style>{noscriptCss}</style>
      </noscript>
    </>
  )
}
