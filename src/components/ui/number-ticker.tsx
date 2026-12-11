"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react"
import { useInView, useMotionValue, useSpring } from "motion/react"

interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number
  startValue?: number
  delay?: number
}

/**
 * Magic UI number-ticker, adapted: the final number is in the server HTML (for crawlers,
 * no-JS and reduced motion). Only when JS runs, motion is allowed and the number is still
 * off-screen does it reset to the start value and count up once it scrolls into view.
 */
export function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  className,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const armed = useRef(false)
  const motionValue = useMotionValue(value)
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 })
  const isInView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) return
    armed.current = true
    motionValue.jump(startValue)
    springValue.jump(startValue)
    el.textContent = String(startValue)
  }, [motionValue, springValue, startValue])

  useEffect(() => {
    if (!isInView || !armed.current) return
    const timer = window.setTimeout(() => motionValue.set(value), delay * 1000)
    return () => window.clearTimeout(timer)
  }, [isInView, motionValue, value, delay])

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current && armed.current) ref.current.textContent = String(Math.round(latest))
      }),
    [springValue]
  )

  // Concatenated, not cn(): tailwind-merge would drop custom size tokens like text-stat next to a text colour.
  return (
    <span ref={ref} className={`inline-block tabular-nums ${className ?? ""}`} {...props}>
      {value}
    </span>
  )
}
