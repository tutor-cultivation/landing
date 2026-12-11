import { type ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string
  /** Reverse the scroll direction. */
  reverse?: boolean
  /** Pause while the pointer is over the marquee or focus is inside it. */
  pauseOnHover?: boolean
  children: React.ReactNode
  vertical?: boolean
  /** Number of copies of the content (only the first one is exposed to assistive tech). */
  repeat?: number
}

/**
 * Magic UI marquee, adapted: copies after the first are aria-hidden, it also pauses on
 * focus, and under prefers-reduced-motion it stops and shows one wrapped copy instead.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem] motion-reduce:overflow-visible",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 ? true : undefined}
            className={cn(
              "flex shrink-0 justify-around gap-(--gap) motion-reduce:animate-none",
              {
                "animate-marquee flex-row": !vertical,
                "animate-marquee-vertical flex-col": vertical,
                "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]":
                  pauseOnHover,
                "[animation-direction:reverse]": reverse,
                "motion-reduce:hidden": i > 0,
                "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center":
                  i === 0,
              }
            )}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
