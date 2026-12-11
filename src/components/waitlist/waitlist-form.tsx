"use client";

import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Interface is fixed: { t, id, source }. The waitlist task owns the implementation
 * (server action, states, animation, a11y). This stub only renders the fields.
 */
export function WaitlistForm({ t, id }: { t: Dictionary["waitlist"]; id: string; source: "hero" | "final" }) {
  return (
    <form className="flex max-w-lg gap-2.5" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={id} className="sr-only">{t.label}</label>
      <input id={id} type="email" placeholder={t.label} className="h-13 flex-1 rounded-[14px] border-2 border-border-strong bg-surface px-4" />
      <button className="h-13 rounded-[14px] bg-accent px-6 font-extrabold text-accent-ink shadow-lip">{t.submit}</button>
    </form>
  );
}
