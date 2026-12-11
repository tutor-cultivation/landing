"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  /** CSS custom property holding the colour, e.g. "--color-highlighter" (SVG attributes cannot read var()). */
  colorVar?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number | [number, number] | [number, number, number, number]
  multiline?: boolean
  isView?: boolean
  /** Delay before the stroke draws, in ms. */
  delay?: number
  className?: string
}

/**
 * Magic UI highlighter, adapted: colour from a design token, an optional start delay,
 * no animation under prefers-reduced-motion, and resizes redraw without replaying the stroke.
 */
export function Highlighter({
  children,
  action = "highlight",
  colorVar = "--color-highlighter",
  strokeWidth = 1.5,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
  delay = 0,
  className,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(elementRef, { once: true, margin: "-10%" })
  const shouldShow = !isView || isInView

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!shouldShow || !element) return

    const color =
      getComputedStyle(element).getPropertyValue(colorVar).trim() || "currentColor"
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const annotation: RoughAnnotation = annotate(element, {
      type: action,
      color,
      strokeWidth,
      animationDuration,
      iterations,
      padding,
      multiline,
      animate,
    })

    const timer = window.setTimeout(() => annotation.show(), animate ? delay : 0)

    let first = true
    const resizeObserver = new ResizeObserver(() => {
      // The first callback fires on observe(); only later ones are real resizes.
      if (first) {
        first = false
        return
      }
      annotation.animate = false
      annotation.hide()
      annotation.show()
    })
    resizeObserver.observe(element)
    resizeObserver.observe(document.body)

    return () => {
      window.clearTimeout(timer)
      resizeObserver.disconnect()
      annotation.remove()
    }
  }, [
    shouldShow,
    action,
    colorVar,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
    delay,
  ])

  return (
    <span ref={elementRef} className={`relative bg-transparent box-decoration-clone ${className ?? ""}`}>
      {children}
    </span>
  )
}
