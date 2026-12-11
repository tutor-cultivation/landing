import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import type { Dictionary } from "@/i18n/dictionaries"
import { site } from "@/lib/site"

import { Container, Section, SectionHeading } from "./primitives"

export function Stats({ t }: { t: Dictionary["stats"] }) {
  const items = [
    { value: site.stats.exams, label: t.exams },
    { value: site.stats.tasks, label: t.tasks },
    { value: site.stats.skills, label: t.skills },
    { value: site.stats.taskTypes, label: t.taskTypes },
  ]
  return (
    <Section labelledBy="stats-title">
      <Container>
        <SectionHeading id="stats-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.label}>
              <BlurFade
                inView
                delay={i * 0.1}
                className="h-full rounded-lg border-[1.5px] border-line bg-surface px-3 py-7 text-center"
              >
                <NumberTicker
                  value={item.value}
                  delay={0.1 + i * 0.1}
                  className="text-[clamp(2.5rem,1.8rem+2.6vw,3.75rem)] leading-none font-black tracking-[-0.02em] text-accent"
                />
                <span className="mt-2.5 block font-bold text-balance text-ink-muted">{item.label}</span>
              </BlurFade>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
