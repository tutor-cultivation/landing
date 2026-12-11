import { GraduationCap } from "lucide-react"

import { Marquee } from "@/components/ui/marquee"
import type { Dictionary } from "@/i18n/dictionaries"

// One unit colour per topic chip, cycling through the app's unit palette.
const DOTS = [
  "bg-unit-3",
  "bg-unit-4",
  "bg-unit-6",
  "bg-unit-5",
  "bg-unit-7",
  "bg-unit-8",
  "bg-unit-2",
  "bg-unit-1",
  "bg-unit-9",
]

export function Proof({ t }: { t: Dictionary["proof"] }) {
  return (
    <section aria-labelledby="proof-label" className="border-y border-line bg-paper py-9">
      <p id="proof-label" className="px-4 text-center text-sm font-bold text-ink-muted">
        {t.label}
      </p>
      <Marquee
        pauseOnHover
        repeat={3}
        tabIndex={0}
        role="region"
        aria-labelledby="proof-label"
        className="mt-4 rounded-md [--duration:45s] [--gap:0.875rem] mask-x-from-90% motion-reduce:mask-none sm:mask-x-from-85%"
      >
        <ul className="contents">
          {t.topics.map((topic, i) => (
            <li
              key={topic}
              className="flex items-center gap-2.5 rounded-full border-[1.5px] border-line bg-surface px-4 py-2 text-[0.9375rem] font-bold whitespace-nowrap"
            >
              <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-[3px] ${DOTS[i % DOTS.length]}`} />
              {topic}
            </li>
          ))}
        </ul>
      </Marquee>
      <p className="mx-auto mt-6 flex w-fit max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-control bg-surface-2 px-4 py-2 text-[0.9375rem] font-bold text-pretty">
        <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-accent" strokeWidth={2.25} />
        {t.eth}
      </p>
    </section>
  )
}
