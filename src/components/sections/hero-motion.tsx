"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"

import { WordRotate } from "@/components/ui/word-rotate"

type HeroMotion = { paused: boolean; toggle: () => void }
const HeroMotionContext = createContext<HeroMotion>({ paused: false, toggle: () => {} })

/** Shares one pause switch between the hero's moving parts (WCAG 2.2.2). */
export function HeroMotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false)
  return (
    <HeroMotionContext.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>
      {children}
    </HeroMotionContext.Provider>
  )
}

export function useHeroMotion() {
  return useContext(HeroMotionContext)
}

/** The rotating word of the hero line; runs through the list once and stops on the last word. */
export function HeroRotator({ words }: { words: string[] }) {
  const { paused } = useHeroMotion()
  return <WordRotate words={words} paused={paused} className="font-extrabold text-ink" />
}

/** Pause / play for the hero animations. Hidden under reduced motion, where nothing moves. */
export function HeroPauseToggle({ pauseLabel, playLabel }: { pauseLabel: string; playLabel: string }) {
  const { paused, toggle } = useHeroMotion()
  const Icon = paused ? Play : Pause
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? playLabel : pauseLabel}
      title={paused ? playLabel : pauseLabel}
      className="grid size-10 place-items-center rounded-full border-[1.5px] border-border-strong bg-surface text-ink-muted transition-colors duration-150 hover:text-ink motion-reduce:hidden [-webkit-tap-highlight-color:transparent]"
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={2.5} />
    </button>
  )
}
