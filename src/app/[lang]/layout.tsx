import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Caveat, Nunito } from "next/font/google";
import { htmlLang, locales } from "@/i18n/config";
import { getLocale } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import "../globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], display: "swap" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "600", display: "swap" });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await getLocale());
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={htmlLang[locale]} className={`${nunito.variable} ${caveat.variable} antialiased`}>
      <body className="min-h-dvh bg-paper text-ink font-ui">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
