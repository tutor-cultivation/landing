import { WaitlistForm } from "@/components/waitlist/waitlist-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { Mascot } from "@/components/ui/mascot"
import type { Dictionary } from "@/i18n/dictionaries"

import { Container } from "./primitives"

export function FinalCta({ t, waitlist }: { t: Dictionary["final"]; waitlist: Dictionary["waitlist"] }) {
  return (
    <section id="join" aria-labelledby="final-title" className="pt-8 pb-24 sm:pb-28">
      <Container>
        <BlurFade inView>
          <div className="relative mx-auto max-w-3xl rounded-box border-2 border-ink bg-surface px-5 py-14 text-center shadow-offset sm:px-10 sm:py-16">
            <Mascot
              pose="hiking"
              sizes="(min-width: 640px) 128px, 96px"
              className="absolute -top-16 right-4 h-auto w-24 sm:-top-20 sm:right-10 sm:w-32"
            />
            <p aria-hidden="true" className="mb-2 inline-block -rotate-3 font-hand text-hand text-pen">
              {t.note}
            </p>
            <h2 id="final-title" className="text-title text-balance">
              {t.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lead text-pretty text-ink-muted">{t.lead}</p>
            <div className="mx-auto mt-8 max-w-lg text-start">
              <WaitlistForm t={waitlist} id="email-final" source="final" />
            </div>
          </div>
        </BlurFade>
      </Container>
    </section>
  )
}
