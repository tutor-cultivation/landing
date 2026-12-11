import { testimonials } from "@/content/testimonials"
import { BlurFade } from "@/components/ui/blur-fade"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

import { cn } from "@/lib/utils"

import { cardClass, Container, Section, SectionHeading } from "./primitives"

/** Real parent quotes only. Renders nothing while src/content/testimonials.ts is empty. */
export function Testimonials({ t, locale }: { t: Dictionary["testimonials"]; locale: Locale }) {
  if (testimonials.length === 0) return null
  return (
    <Section tone="alt" labelledBy="testimonials-title">
      <Container>
        <SectionHeading id="testimonials-title" eyebrow={t.eyebrow} title={t.title} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <li key={`${item.author}-${i}`}>
              <BlurFade inView delay={(i % 3) * 0.1} className="h-full">
                <figure className={cn(cardClass, "h-full p-6")}>
                  <blockquote className="text-lg text-pretty before:content-[open-quote] after:content-[close-quote]">{item.quote[locale]}</blockquote>
                  <figcaption className="mt-4 text-sm font-bold">
                    {item.author}
                    <span className="block font-semibold text-ink-muted">{item.place}</span>
                  </figcaption>
                </figure>
              </BlurFade>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
