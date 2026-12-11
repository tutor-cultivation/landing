"use client"

import { useRef } from "react"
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
  const isInView = !inView || inViewResult
  const axis = direction === "left" || direction === "right" ? "x" : "y"
  const from = direction === "right" || direction === "down" ? -offset : offset

  const variants: Variants = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { [axis]: from, opacity: 0, filter: `blur(${blur})` },
        visible: { [axis]: 0, opacity: 1, filter: "blur(0px)" },
      }

  return (
    <motion.div
      ref={ref}
      data-blur-fade=""
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay, duration, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
