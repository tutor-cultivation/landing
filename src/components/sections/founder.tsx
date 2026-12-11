import { BlurFade } from "@/components/ui/blur-fade"
import type { Dictionary } from "@/i18n/dictionaries"

import { Container, Section, eyebrowClass } from "./primitives"

export function Founder({ t }: { t: Dictionary["founder"] }) {
  return (
    <Section labelledBy="founder-title">
      <Container>
        <BlurFade inView>
          <figure className="mx-auto grid max-w-4xl items-center gap-8 rounded-lg border-[1.5px] border-line bg-surface p-7 sm:p-9 md:grid-cols-[auto_minmax(0,1fr)]">
            <span
              aria-hidden="true"
              className="grid size-24 place-items-center rounded-full bg-accent-tint text-5xl font-black text-accent md:size-30"
            >
              {t.name.charAt(0)}
            </span>
            <div>
              <h2 id="founder-title" className={eyebrowClass}>
                {t.eyebrow}
              </h2>
              <blockquote className="mt-3 text-lead text-pretty before:content-[open-quote] after:content-[close-quote]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-4 font-extrabold">
                {t.name}
                <span className="block text-ui font-semibold text-ink-muted">{t.role}</span>
              </figcaption>
            </div>
          </figure>
        </BlurFade>
      </Container>
    </Section>
  )
}
