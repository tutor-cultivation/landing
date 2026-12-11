import { htmlLang, locales, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import de from "../../../messages/de.json";
import en from "../../../messages/en.json";

const messages = { de, en } as const;

/** Serialise for a <script> tag: escape "<" so the payload cannot close the tag (Next JSON-LD guide). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Structured data for the home page: Organization, WebSite, MobileApplication and FAQPage.
 * The FAQ is built from the same `faq.items` the page renders, so markup and visible text match.
 * No ratings or reviews: there are none yet. The offer is the monthly price from site.ts.
 */
export function buildJsonLd(locale: Locale) {
  const t = messages[locale];
  const home = absoluteUrl(locale);
  const root = new URL("/", site.url).toString();
  const orgId = `${root}#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: root,
        logo: new URL("/apple-icon.png", site.url).toString(),
        areaServed: { "@type": "AdministrativeArea", name: "Kanton Zürich" },
        founder: {
          "@type": "Person",
          name: site.founder.name,
          affiliation: { "@type": "CollegeOrUniversity", name: "ETH Zurich", url: "https://ethz.ch" },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${root}#website`,
        name: site.name,
        url: root,
        inLanguage: locales.map((l) => htmlLang[l]),
        publisher: { "@id": orgId },
      },
      {
        "@type": "MobileApplication",
        "@id": `${home}#app`,
        name: site.name,
        description: t.meta.description,
        url: home,
        operatingSystem: "iOS",
        applicationCategory: "EducationalApplication",
        offers: {
          "@type": "Offer",
          price: site.price.amount.toFixed(2),
          priceCurrency: site.price.currency,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: site.price.amount,
            priceCurrency: site.price.currency,
            billingDuration: "P1M",
            unitCode: "MON",
          },
        },
        inLanguage: locales.map((l) => htmlLang[l]),
        publisher: { "@id": orgId },
      },
      {
        "@type": "FAQPage",
        "@id": `${home}#faq`,
        url: home,
        inLanguage: htmlLang[locale],
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function JsonLd({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd(locale)) }}
    />
  );
}
