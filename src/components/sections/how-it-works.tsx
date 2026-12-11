import { BlurFade } from "@/components/ui/blur-fade"
import type { Dictionary } from "@/i18n/dictionaries"

import { cardClass, cardTitleClass, Container, Section, SectionHeading } from "./primitives"

export function HowItWorks({ t }: { t: Dictionary["how"] }) {
  return (
    <Section id="how" labelledBy="how-title">
      <Container>
        <SectionHeading id="how-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ol className="grid gap-6 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.title}>
                <BlurFade inView delay={i * 0.1} className={`${cardClass} h-full p-7`}>
                  <span
                    aria-hidden="true"
                    className="mb-5 grid size-11 place-items-center rounded-md bg-accent-tint text-xl font-black text-accent"
                  >
                    {i + 1}
                  </span>
                  <h3 className={cardTitleClass}>{step.title}</h3>
                  <p className="mt-2 text-pretty text-ink-muted">{step.body}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
      </Container>
    </Section>
  )
}
