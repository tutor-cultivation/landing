import { WaitlistForm } from "@/components/waitlist/waitlist-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { Highlighter } from "@/components/ui/highlighter"
import { Mascot } from "@/components/ui/mascot"
import type { Dictionary } from "@/i18n/dictionaries"

import { HeroMotionProvider, HeroPauseToggle, HeroRotator } from "./hero-motion"
import { PhoneDemo } from "./phone-demo"
import { Container, eyebrowClass } from "./primitives"

export function Hero({
  t,
  waitlist,
  ui,
}: {
  t: Dictionary["hero"]
  waitlist: Dictionary["waitlist"]
  ui: Dictionary["ui"]
}) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-squared pt-14 pb-20 sm:pt-18 sm:pb-24">
      <HeroMotionProvider>
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="min-w-0">
            <p className={eyebrowClass}>{t.eyebrow}</p>
            <h1 id="hero-title" className="mt-4 text-display text-balance wrap-break-word">
              {t.titleStart}{" "}
              <Highlighter delay={500} animationDuration={900} iterations={1} strokeWidth={2} padding={[0, 6]}>
                {t.titleMark}
              </Highlighter>
            </h1>
            <p className="mt-6 max-w-xl text-lead text-pretty text-ink-muted">
              <span className="sr-only">
                {t.rotatePrefix} {t.rotateWords.join(" ")}
              </span>
              <span aria-hidden="true">
                {t.rotatePrefix} <HeroRotator words={t.rotateWords} />
              </span>
              <br />
              {t.lead}
            </p>
            <div className="mt-8 max-w-lg">
              <WaitlistForm t={waitlist} id="email-hero" source="hero" />
            </div>
          </div>

          <BlurFade delay={0.15} className="relative flex justify-center lg:justify-end xl:pe-10">
            <div>
              <div className="relative">
                <p
                  aria-hidden="true"
                  className="absolute -top-11 -left-24 hidden -rotate-4 font-hand text-hand text-pen xl:block"
                >
                  {t.noteTask}
                </p>
                <PhoneDemo t={t.phone} label={t.phoneLabel} />
                {/* Hidden on phones: at that width it covers the demo's buttons. */}
                <Mascot
                  pose="waving"
                  sizes="128px"
                  eager
                  className="absolute -bottom-6 -left-24 hidden h-auto w-32 sm:block"
                />
                <p
                  aria-hidden="true"
                  className="absolute -right-20 -bottom-10 hidden rotate-4 font-hand text-hand text-pen xl:block"
                >
                  {t.noteSteps}
                </p>
              </div>
              <div className="mt-5 flex">
                <HeroPauseToggle pauseLabel={ui.pauseAnimation} playLabel={ui.playAnimation} />
              </div>
            </div>
          </BlurFade>
        </Container>
      </HeroMotionProvider>
    </section>
  )
}
