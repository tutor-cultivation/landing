import Image from "next/image"

import curious from "@/assets/mascot/curious.webp"
import hiking from "@/assets/mascot/hiking.webp"
import summit from "@/assets/mascot/summit.webp"
import waving from "@/assets/mascot/waving.webp"
import writing from "@/assets/mascot/writing.webp"

// Same drawings as the app (../mobile/assets/mascot/marmot); copy more from there when a section needs one.
const poses = { curious, hiking, summit, waving, writing }

export type MascotPose = keyof typeof poses

/** Murmeli, the app's marmot. Decorative (`alt=""`): the text around it carries the meaning. */
export function Mascot({
  pose,
  className,
  sizes,
  eager,
}: {
  pose: MascotPose
  /** Size classes: `w-24 h-auto`, or a fixed box with `object-contain`. */
  className?: string
  /** Rendered width for the browser's srcset choice, e.g. `128px`. */
  sizes: string
  /** Above the fold: skip lazy loading. */
  eager?: boolean
}) {
  return (
    <Image
      src={poses[pose]}
      alt=""
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      className={`select-none ${className ?? ""}`}
      draggable={false}
    />
  )
}
