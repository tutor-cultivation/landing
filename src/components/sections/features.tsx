import { Check, Lock } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

import { cardClass, Container, Section, SectionHeading } from "./primitives"

function Card({
  title,
  body,
  className,
  delay = 0,
  children,
}: {
  title: string
  body: string
  className?: string
  delay?: number
  children: React.ReactNode
}) {
  return (
    <BlurFade inView delay={delay} className={cn(cardClass, "flex flex-col p-7", className)}>
      <h3 className="text-xl leading-tight font-black tracking-[-0.01em] text-balance">{title}</h3>
      <p className="mt-2 text-pretty text-ink-muted">{body}</p>
      <div className="mt-auto pt-6">{children}</div>
    </BlurFade>
  )
}

export function Features({ t }: { t: Dictionary["features"] }) {
  return (
    <Section tone="alt" labelledBy="features-title">
      <Container>
        <SectionHeading id="features-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Card title={t.exam.title} body={t.exam.body} className="md:col-span-2 lg:col-span-4">
            <div aria-hidden="true" className="flex flex-wrap gap-3.5">
              {t.exam.samples.map((sample, i) => (
                <div
                  key={sample}
                  className={cn(
                    "rounded-[0.625rem] border-[1.5px] border-line bg-surface px-4 py-3 font-hand text-[1.375rem] leading-tight text-pen",
                    i % 2 === 0 ? "-rotate-[1.5deg]" : "rotate-[1.5deg]"
                  )}
                >
                  <span className="block font-ui text-[0.6875rem] font-extrabold tracking-[0.06em] text-ink-muted uppercase">
                    {t.exam.sampleLabels[i]}
                  </span>
                  {sample}
                </div>
              ))}
            </div>
          </Card>

          <Card title={t.hints.title} body={t.hints.body} className="lg:col-span-2" delay={0.1}>
            <p className="inline-block rounded-[0.875rem_0.875rem_0.875rem_0.25rem] bg-accent-tint px-3.5 py-2.5 text-[0.9375rem] font-semibold text-pretty">
              {t.hints.bubble}
            </p>
          </Card>

          <Card title={t.mistakes.title} body={t.mistakes.body} className="lg:col-span-2">
            <p className="inline-flex items-center gap-2 rounded-control bg-correct-tint px-3.5 py-2 font-extrabold text-correct">
              <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={3} />
              {t.mistakes.badge}
            </p>
          </Card>

          <Card title={t.path.title} body={t.path.body} className="lg:col-span-2" delay={0.1}>
            <div aria-hidden="true" className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-correct text-accent-ink shadow-node">
                <Check className="size-5" strokeWidth={3} />
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-correct text-accent-ink shadow-node">
                <Check className="size-5" strokeWidth={3} />
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-lg font-black text-accent-ink shadow-node outline-4 outline-accent-tint motion-safe:animate-ring-pulse">
                3
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-line text-ink-muted">
                <Lock className="size-4" strokeWidth={2.5} />
              </span>
            </div>
          </Card>

          <Card title={t.free.title} body={t.free.body} className="md:col-span-2 lg:col-span-2" delay={0.2}>
            <p className="text-6xl leading-none font-black tracking-[-0.02em] text-accent">{t.free.price}</p>
          </Card>
        </div>
      </Container>
    </Section>
  )
}
