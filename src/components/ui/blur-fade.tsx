"use client"

import { useEffect, useRef, useState } from "react"
import {
  motion,
  useInView,
  useReducedMotion,
  type MotionProps,
  type UseInViewOptions,
  type Variants,
} from "motion/react"

type MarginType = UseInViewOptions["margin"]

interface BlurFadeProps extends MotionProps {
  children: React.ReactNode
  className?: string
  duration?: number
  delay?: number
  offset?: number
  direction?: "up" | "down" | "left" | "right"
  inView?: boolean
  inViewMargin?: MarginType
  blur?: string
}

/**
 * Magic UI blur-fade, adapted to the better-motion entrance values (opacity, 4px blur,
 * 12px travel, 300ms ease-out). Under prefers-reduced-motion it is an opacity fade only.
 * `data-blur-fade` lets the page's <noscript> style reveal content when JS is off.
 *
 * Fail-safe for `inView`: the server renders the content visible. After hydration, only an element
 * that is still below the fold is hidden (instantly, off-screen) and then fades in when scrolled to.
 * So a slow or failed script, a crawler or a full-page screenshot never sees an empty section.
 */
export function BlurFade({
  children,
  className,
  duration = 0.3,
  delay = 0,
  offset = 12,
  direction = "up",
  inView = false,
  inViewMargin = "0px 0px -10% 0px",
  blur = "4px",
  ...props
}: BlurFadeProps) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin })
  // inView mode: start visible; arm the entrance only for elements below the fold at mount.
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!inView || !ref.current) return
    const top = (ref.current as HTMLElement).getBoundingClientRect().top
    if (top > window.innerHeight) setArmed(true)
  }, [inView])
  const isInView = inView ? !armed || inViewResult : true
  const axis = direction === "left" || direction === "right" ? "x" : "y"
  const from = direction === "right" || direction === "down" ? -offset : offset

  // Same variants on server and client (no hydration mismatch). Under reduced motion the
  // travel and blur resolve instantly while still invisible, so only the opacity fade shows.
  const variants: Variants = {
    hidden: { [axis]: from, opacity: 0, filter: `blur(${blur})` },
    visible: { [axis]: 0, opacity: 1, filter: "blur(0px)" },
  }
  const fade = { delay, duration, ease: "easeOut" as const }

  return (
    <motion.div
      ref={ref}
      data-blur-fade=""
      initial={inView ? false : "hidden"}
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={
        !isInView
          ? { duration: 0 } // hide instantly while off-screen
          : reduce
            ? { ...fade, [axis]: { duration: 0 }, filter: { duration: 0 } }
            : fade
      }
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
