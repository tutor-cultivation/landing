import { Check, Minus } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

import { Container, Section, SectionHeading } from "./primitives"

function Value({ value, t }: { value: string; t: Dictionary["compare"] }) {
  if (value === "yes")
    return (
      <>
        <Check aria-hidden="true" className="size-5 text-correct" strokeWidth={3} />
        <span className="sr-only">{t.yes}</span>
      </>
    )
  if (value === "no")
    return (
      <>
        <Minus aria-hidden="true" className="size-5 text-ink-muted" strokeWidth={2.5} />
        <span className="sr-only">{t.no}</span>
      </>
    )
  return <>{value}</>
}

export function Compare({ t, ui }: { t: Dictionary["compare"]; ui: Dictionary["ui"] }) {
  const cell = "border-b border-line px-4 py-4 text-start align-middle sm:px-5"
  // First column stays put while the others scroll sideways on narrow screens.
  const sticky = "sticky left-0 z-10 bg-surface"
  return (
    <Section labelledBy="compare-title">
      <Container>
        <SectionHeading id="compare-title" eyebrow={t.eyebrow} title={t.title} />
        <BlurFade inView>
          <div
            role="region"
            aria-labelledby="compare-title"
            tabIndex={0}
            className="overflow-x-auto rounded-lg border-[1.5px] border-line bg-surface overscroll-x-contain"
          >
            <table className="w-full min-w-[36rem] border-separate border-spacing-0 text-base">
              <thead>
                <tr>
                  <th scope="col" className={cn(cell, sticky, "w-38 sm:w-[28%]")}>
                    <span className="sr-only">{ui.compareCriterion}</span>
                  </th>
                  {t.columns.map((column, i) => (
                    <th
                      key={column}
                      scope="col"
                      className={cn(cell, "text-[1.0625rem] font-black", i === 0 && "bg-accent-tint")}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row, r) => {
                  const last = r === t.rows.length - 1
                  return (
                    <tr key={row.label}>
                      <th scope="row" className={cn(cell, sticky, "font-bold", last && "border-b-0")}>
                        {row.label}
                      </th>
                      {row.values.map((value, i) => (
                        <td
                          key={i}
                          className={cn(
                            cell,
                            last && "border-b-0",
                            i === 0 ? "bg-accent-tint font-extrabold" : "text-ink-muted"
                          )}
                        >
                          <Value value={value} t={t} />
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </BlurFade>
      </Container>
    </Section>
  )
}
