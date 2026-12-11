import { Plus } from "lucide-react"

import type { Dictionary } from "@/i18n/dictionaries"

import { Container, Section, SectionHeading } from "./primitives"

/** Native <details>: answers are in the HTML (FAQPage JSON-LD matches them) and work without JS. */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <Section id="faq" tone="alt" labelledBy="faq-title">
      <Container>
        <SectionHeading id="faq-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="mx-auto grid max-w-3xl gap-3">
          {t.items.map((item) => (
            <details key={item.q} className="group rounded-control border-[1.5px] border-line bg-surface">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-control px-5 py-5 text-lg font-extrabold sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="text-pretty">{item.q}</span>
                <Plus
                  aria-hidden="true"
                  className="mt-0.5 size-6 shrink-0 text-accent duration-200 ease-out group-open:rotate-45 motion-safe:transition-transform"
                  strokeWidth={2.5}
                />
              </summary>
              <p className="max-w-prose px-5 pb-5 text-pretty text-ink-muted motion-safe:group-open:animate-fade-down sm:px-6">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
