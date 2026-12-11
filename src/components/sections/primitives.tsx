import type { ReactNode } from "react"

import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

/** Page width and inline margins shared by every section. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>
}

/** Vertical rhythm of a page section. `tone="alt"` is the light grey band. */
export function Section({
  id,
  tone = "plain",
  labelledBy,
  className,
  children,
}: {
  id?: string
  tone?: "plain" | "alt"
  labelledBy?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 sm:py-24", tone === "alt" && "bg-surface-2", className)}
    >
      {children}
    </section>
  )
}

export const eyebrowClass = "text-sm font-bold tracking-label text-accent uppercase"

/** Eyebrow, h2 and lead of a section, centred, fading in on scroll. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id: string
  eyebrow: string
  title: string
  lead?: string
  className?: string
}) {
  return (
    <BlurFade inView className={cn("mx-auto mb-12 max-w-2xl text-center sm:mb-14", className)}>
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 id={id} className="mt-3 text-title text-balance">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lead text-pretty text-ink-muted">{lead}</p>}
    </BlurFade>
  )
}

/** The Notebook 3D "lip" button look, for links styled as primary buttons. */
export const lipButtonClass = cn(
  "inline-flex items-center justify-center gap-2 rounded-control bg-accent font-extrabold whitespace-nowrap text-accent-ink shadow-lip",
  "transition-[translate,box-shadow] duration-150 ease-out active:translate-y-1 active:shadow-none",
  "[-webkit-tap-highlight-color:transparent]"
)

/** Surface card used by steps, bento, stats, research items and testimonials. */
export const cardClass = "rounded-lg border-[1.5px] border-line bg-surface shadow-lip-line"

/** Title inside a card. */
export const cardTitleClass = "text-xl leading-tight font-black tracking-heading text-balance"
