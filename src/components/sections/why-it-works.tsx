import { BrainCircuit, CalendarClock, Footprints, MessageCircleQuestionMark } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import type { Dictionary } from "@/i18n/dictionaries"

import { Container, Section, SectionHeading } from "./primitives"

// One icon per research principle, in the order of `why.items`.
const ICONS = [BrainCircuit, CalendarClock, Footprints, MessageCircleQuestionMark]

export function WhyItWorks({ t }: { t: Dictionary["why"] }) {
  return (
    <Section id="why" labelledBy="why-title">
      <Container>
        <SectionHeading id="why-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="grid gap-5 md:grid-cols-2">
          {t.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <li key={item.title}>
                <BlurFade
                  inView
                  delay={(i % 2) * 0.1}
                  className="flex h-full gap-4.5 rounded-lg border-[1.5px] border-line bg-surface p-6"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-control bg-accent-tint text-accent"
                  >
                    <Icon className="size-6" strokeWidth={2.25} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl leading-tight font-black tracking-[-0.01em] text-balance">{item.title}</h3>
                    <p className="mt-1 text-pretty text-ink-muted">{item.body}</p>
                  </div>
                </BlurFade>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
