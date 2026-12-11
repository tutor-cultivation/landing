"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

interface WordRotateProps {
  words: string[]
  /** Time each word stays, in ms. */
  interval?: number
  /** Keep cycling; otherwise stop on the last word. */
  loop?: boolean
  paused?: boolean
  className?: string
}

/**
 * Magic UI word-rotate, adapted: renders inline (not a heading), reserves the width of
 * the longest word so nothing reflows, can stop on the last word and pause, and under
 * prefers-reduced-motion shows the last word without moving.
 * Decorative: give the surrounding text a static screen-reader version.
 */
export function WordRotate({
  words,
  interval = 2200,
  loop = false,
  paused = false,
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const last = words.length - 1
  const shown = reduce ? last : index

  useEffect(() => {
    if (paused || reduce || (!loop && index >= last)) return
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    )
    return () => window.clearTimeout(timer)
  }, [index, paused, reduce, loop, last, interval, words.length])

  return (
    <span className={cn("inline-grid align-bottom", className)}>
      {words.map((word) => (
        <span
          key={`size-${word}`}
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={words[shown]}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.35em", filter: "blur(4px)" }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            ...(reduce ? {} : { y: "-0.35em", filter: "blur(4px)" }),
            transition: { duration: 0.15, ease: "easeOut" },
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {words[shown]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
