"use client"

import { useEffect, useRef, useState } from "react"
import { Check, X } from "lucide-react"
import { motion, useInView, useReducedMotion } from "motion/react"

import { Iphone } from "@/components/ui/iphone"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

import { useHeroMotion } from "./hero-motion"

type Phase = "idle" | "selected" | "explained"

// How long each phase is held before the next one. "explained" is the server-rendered
// state, so no-JS and reduced-motion visitors see the whole story at once.
const NEXT: Record<Phase, [Phase, number]> = {
  explained: ["idle", 4200],
  idle: ["selected", 1300],
  selected: ["explained", 600],
}

const sheetSpring = { type: "spring", duration: 0.45, bounce: 0 } as const

export function PhoneDemo({ t, label }: { t: Dictionary["hero"]["phone"]; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()
  const { paused } = useHeroMotion()
  const [phase, setPhase] = useState<Phase>("explained")

  useEffect(() => {
    if (paused || !inView || reduce) return
    const [next, wait] = NEXT[phase]
    const timer = window.setTimeout(() => setPhase(next), wait)
    return () => window.clearTimeout(timer)
  }, [phase, paused, inView, reduce])

  const selected = phase !== "idle"
  const sheetUp = phase === "explained"

  return (
    <div ref={ref} role="img" aria-label={label} className="w-72 drop-shadow-phone xl:w-76">
      <Iphone>
        <div aria-hidden="true" className="relative size-full bg-paper font-ui text-ink select-none">
          <div className="flex items-center gap-2.5 px-4 pt-12">
            <X className="size-4 shrink-0 text-ink-muted" strokeWidth={2.5} />
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line">
              <motion.div
                className="h-full origin-left rounded-full bg-accent"
                initial={false}
                animate={{ scaleX: sheetUp ? 0.55 : 0.45 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
          </div>

          <div className="px-4 pt-6 pb-2.5">
            <p className="text-[0.6875rem] font-bold tracking-[0.05em] text-ink-muted uppercase">{t.topic}</p>
            <p className="mt-2 text-lg leading-snug font-extrabold text-balance">{t.question}</p>
          </div>

          <ul className="grid gap-2.5 px-4 pt-1.5">
            {t.options.map((option, i) => {
              const isAnswer = i === t.correctIndex && selected
              return (
                <li
                  key={option}
                  className={cn(
                    "flex items-center justify-between rounded-control border-2 px-3.5 py-3 text-base font-bold transition-[background-color,border-color,box-shadow] duration-200 ease-out",
                    isAnswer
                      ? "border-correct bg-correct-tint shadow-lip-correct"
                      : "border-line bg-surface shadow-lip-sm"
                  )}
                >
                  {option}
                  {isAnswer && <Check className="size-4 text-correct" strokeWidth={3} />}
                </li>
              )
            })}
          </ul>

          <motion.div
            className="absolute inset-x-0 bottom-0 bg-correct-tint px-4 pt-4 pb-6"
            initial={false}
            animate={{ y: sheetUp ? "0%" : "105%" }}
            transition={reduce ? { duration: 0 } : sheetSpring}
          >
            <p className="flex items-center gap-2 text-lg font-extrabold text-correct">
              <Check className="size-5 shrink-0" strokeWidth={3} />
              {t.correct}
            </p>
            <p className="mt-1 mb-3 text-[0.8125rem] leading-snug text-ink">{t.explanation}</p>
            <div className="flex gap-2">
              <span className="grid h-10 flex-[0.6] place-items-center rounded-control border-2 border-correct bg-surface text-[0.9375rem] font-extrabold text-correct shadow-lip-correct">
                {t.why}
              </span>
              <span className="grid h-10 flex-1 place-items-center rounded-control bg-correct text-[0.9375rem] font-extrabold text-accent-ink shadow-lip-correct">
                {t.continue}
              </span>
            </div>
          </motion.div>
        </div>
      </Iphone>
    </div>
  )
}
