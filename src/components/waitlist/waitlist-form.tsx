"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, MotionConfig, motion, useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";
import type { Dictionary } from "@/i18n/dictionaries";
import { fields, initialWaitlistState, type WaitlistSource, type WaitlistStatus } from "@/lib/waitlist/core";

type Props = { t: Dictionary["waitlist"]; id: string; source: WaitlistSource };

/** A quick check before the round trip; the server action has the final say. */
const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** "Sentence one. Link label" -> ["Sentence one.", "Link label"]; the last sentence links to the privacy page. */
function splitPrivacy(text: string): [string, string] {
  const cut = text.lastIndexOf(". ");
  return cut === -1 ? ["", text] : [text.slice(0, cut + 1), text.slice(cut + 2)];
}

const easeOut = [0.2, 0, 0, 1] as const;

/**
 * Waitlist signup. States: idle -> submitting -> success | already | invalid | error.
 * Works without JavaScript: the form posts to the server action and the page renders the result.
 */
export function WaitlistForm({ t, id, source }: Props) {
  const params = useParams<{ lang?: string }>();
  const locale = params.lang === "en" ? "en" : "de";
  // The permalink is where a submit without JavaScript lands: back at this form, not the page top.
  const [state, formAction, pending] = useActionState(joinWaitlist, initialWaitlistState, `/${locale}#${id}`);
  const reduceMotion = useReducedMotion();

  // Controlled, so React's automatic form reset never wipes what the person typed.
  const [email, setEmail] = useState(state.email);
  // Client-side overrides of the server status, valid only until the next server response.
  const [local, setLocal] = useState<{ status: "invalid" | "idle"; forAttempt: number; n: number } | null>(null);
  // Was the email field focused when the form was submitted (Enter)? Then refocusing it reads nothing.
  const [submittedFromInput, setSubmittedFromInput] = useState(false);

  const status: WaitlistStatus | "submitting" = pending
    ? "submitting"
    : local && local.forAttempt === state.attempt
      ? local.status
      : state.status;
  const done = status === "success" || status === "already";
  const message = status === "invalid" ? t.invalid : status === "error" ? t.error : "";
  // Screen readers hear an error once: by focus moving to the field (which reads aria-describedby),
  // or, when focus cannot move because it is already there, through the status region.
  const announcement = status === "error" || (status === "invalid" && submittedFromInput) ? message : "";

  const inputRef = useRef<HTMLInputElement>(null);
  const [formScope, animate] = useAnimate<HTMLFormElement>();

  // Shake and refocus on every invalid submit, from the client check or the server.
  const invalidKey = status === "invalid" ? `${state.attempt}:${local?.n ?? 0}` : null;
  useEffect(() => {
    if (!invalidKey) return;
    inputRef.current?.focus();
    if (!reduceMotion && formScope.current) {
      animate(formScope.current, { x: [0, -6, 6, -6, 6, 0] }, { duration: 0.4, ease: "easeOut" });
    }
  }, [invalidKey, reduceMotion, animate, formScope]);

  // One event per successful signup. Cookieless Vercel Web Analytics.
  useEffect(() => {
    if (state.status === "success" && state.attempt > 0) track("waitlist_join", { source, locale });
  }, [state.status, state.attempt, source, locale]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }
    setSubmittedFromInput(document.activeElement === inputRef.current);
    const value = email.trim();
    if (!looksLikeEmail(value) || inputRef.current?.validity.typeMismatch) {
      event.preventDefault();
      setLocal({ status: "invalid", forAttempt: state.attempt, n: (local?.n ?? 0) + 1 });
    }
  }

  function onChange(value: string) {
    setEmail(value);
    // Editing clears a shown error; the next submit checks again.
    if (status === "invalid" || status === "error") setLocal({ status: "idle", forAttempt: state.attempt, n: local?.n ?? 0 });
  }

  const msgId = `${id}-message`;
  const hintId = `${id}-hint`;
  const [privacyText, privacyLink] = splitPrivacy(t.privacy);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full max-w-lg">
        <div className="grid">
          {/* Always rendered, so the result is announced when it appears. */}
          <div role="status" className="col-start-1 row-start-1">
            {announcement && (
              <span key={`${status}-${state.attempt}-${local?.n ?? 0}`} className="sr-only">
                {announcement}
              </span>
            )}
            <AnimatePresence initial={false}>
              {done && (
                <motion.p
                  key="done"
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, filter: reduceMotion ? "blur(0px)" : "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.3, ease: easeOut, delay: 0.1 }}
                  className="flex min-h-13 items-center gap-3 rounded-lg bg-correct-tint px-5 py-3 font-extrabold text-correct"
                >
                  <svg className="size-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.15" />
                    <motion.path
                      d="M7 12.5l3.2 3.2L17 9"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: reduceMotion ? 1 : 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, ease: easeOut, delay: 0.25 }}
                    />
                  </svg>
                  {status === "already" ? t.already : t.success}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence initial={false}>
            {!done && (
              <motion.form
                key="form"
                ref={formScope}
                action={formAction}
                onSubmit={onSubmit}
                noValidate
                exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeOut" } }}
                className="col-start-1 row-start-1 flex flex-col gap-2.5 sm:flex-row sm:items-start"
              >
                <input type="hidden" name={fields.locale} value={locale} />
                <input type="hidden" name={fields.source} value={source} />
                {/* Honeypot: off-screen and inert for people and assistive tech; bots fill it. */}
                <div className="sr-only" inert>
                  <label htmlFor={`${id}-hp`}>{t.honeypot}</label>
                  <input id={`${id}-hp`} type="text" name={fields.honeypot} tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="relative">
                    <input
                      ref={inputRef}
                      id={id}
                      name={fields.email}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      maxLength={254}
                      placeholder=" "
                      value={email}
                      onChange={(e) => onChange(e.target.value)}
                      aria-invalid={status === "invalid" || undefined}
                      aria-describedby={status === "invalid" ? `${msgId} ${hintId}` : hintId}
                      className="peer h-13 w-full rounded-lg border-2 border-border-strong bg-surface px-4 pt-5 pb-1 text-base font-semibold text-ink transition-[border-color] duration-200 ease-out focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent aria-invalid:border-mark-x motion-reduce:transition-none"
                    />
                    <label
                      htmlFor={id}
                      className="pointer-events-none absolute top-3.5 left-4.5 origin-left text-base font-semibold text-ink-muted transition-[translate,scale,letter-spacing] duration-200 ease-out peer-focus:-translate-y-2.5 peer-focus:scale-70 peer-focus:tracking-wider peer-focus:uppercase peer-not-placeholder-shown:-translate-y-2.5 peer-not-placeholder-shown:scale-70 peer-not-placeholder-shown:tracking-wider peer-not-placeholder-shown:uppercase motion-reduce:transition-none"
                    >
                      {t.label}
                    </label>
                  </div>
                  {/* Visible error. Announced by focus or the status region above, so no aria-live here. */}
                  <p id={msgId} className="text-sm font-bold text-mark-x">
                    {message && (
                      <motion.span
                        key={`${status}-${state.attempt}-${local?.n ?? 0}`}
                        className="mt-2 block"
                        initial={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: easeOut }}
                      >
                        {message}
                      </motion.span>
                    )}
                  </p>
                </div>

                <button
                  type="submit"
                  aria-disabled={pending || undefined}
                  className="relative inline-flex h-13 shrink-0 items-center justify-center rounded-lg bg-accent px-6 text-base font-extrabold whitespace-nowrap text-accent-ink shadow-lip transition-[translate,box-shadow,background-color] duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent not-aria-disabled:hover:bg-pen not-aria-disabled:active:translate-y-1 not-aria-disabled:active:shadow-none aria-disabled:cursor-progress sm:min-w-44"
                >
                  <span className={pending ? "invisible" : undefined}>{t.submit}</span>
                  {pending && (
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="size-5 animate-spin rounded-full border-2 border-accent-ink/40 border-t-accent-ink" aria-hidden="true" />
                      <span className="sr-only">{t.submitting}</span>
                    </span>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p id={hintId} className="mt-2.5 text-sm text-ink-muted">{t.hint}</p>
        <p className="mt-1 text-xs text-ink-muted">
          {privacyText}{privacyText && " "}
          <Link href={`/${locale}/datenschutz`} className="rounded-sm underline underline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {privacyLink}
          </Link>
        </p>
      </div>
    </MotionConfig>
  );
}
