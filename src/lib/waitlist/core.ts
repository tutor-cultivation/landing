import { z } from "zod";

/**
 * Pure waitlist logic: parsing, the honeypot and the rate limit. No I/O, so it runs in
 * Vitest without Next or Supabase. The server action in src/app/actions/waitlist.ts wires it up.
 */

export const sources = ["hero", "final"] as const;
export type WaitlistSource = (typeof sources)[number];

/** Form field names, shared by the form and the action. */
export const fields = {
  email: "email",
  locale: "locale",
  source: "source",
  /** Hidden from people; bots fill it. The name avoids anything browsers autofill. */
  honeypot: "hp_note",
} as const;

export type WaitlistStatus = "idle" | "success" | "already" | "invalid" | "error";

export type WaitlistState = {
  status: WaitlistStatus;
  /** What the person typed, sent back so the field keeps it on error, also without JavaScript. */
  email: string;
  /** Changes on every submit, so the form can react to the same status twice (shake again). */
  attempt: number;
};

export const initialWaitlistState: WaitlistState = { status: "idle", email: "", attempt: 0 };

const MAX_EMAIL_LENGTH = 254;

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(MAX_EMAIL_LENGTH)),
  // A tampered or missing hidden field should not cost a signup, so these fall back.
  locale: z.enum(["de", "en"]).catch("de"),
  source: z.enum(sources).catch("hero"),
});

export type WaitlistEntry = z.infer<typeof schema>;

export type ParseResult =
  | { kind: "ok"; entry: WaitlistEntry }
  | { kind: "honeypot" }
  | { kind: "invalid" };

type FormLike = { get(name: string): FormDataEntryValue | null };

const text = (value: FormDataEntryValue | null) => (typeof value === "string" ? value : "");

/** Reads the form. A filled honeypot wins over everything, so bots learn nothing from errors. */
export function parseWaitlistForm(form: FormLike): ParseResult {
  if (text(form.get(fields.honeypot)).trim() !== "") return { kind: "honeypot" };
  const result = schema.safeParse({
    email: text(form.get(fields.email)),
    locale: text(form.get(fields.locale)),
    source: text(form.get(fields.source)),
  });
  return result.success ? { kind: "ok", entry: result.data } : { kind: "invalid" };
}

/** The typed email trimmed and capped, safe to send back to the form. */
export function echoEmail(form: FormLike): string {
  return text(form.get(fields.email)).trim().slice(0, MAX_EMAIL_LENGTH + 1);
}

/** Postgres unique_violation: the email is already on the list. */
export function isDuplicateError(error: { code?: string } | null | undefined): boolean {
  return error?.code === "23505";
}

/** "anna.muster@bluewin.ch" -> "a***@bluewin.ch", for production logs. */
export function maskEmail(email: string): string {
  const at = email.lastIndexOf("@");
  if (at < 1) return "***";
  return `${email[0]}***${email.slice(at)}`;
}

/** First address in x-forwarded-for, else x-real-ip, else "unknown". */
export function clientIp(headers: { get(name: string): string | null }): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

export type RateLimiter = (key: string, now?: number) => boolean;

/**
 * Sliding-window limit per key. Returns true when the call is allowed.
 * Keeps state in the closure, so the caller decides its lifetime.
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: {
  limit: number;
  windowMs: number;
  /** Cap on tracked keys, so a flood of spoofed IPs cannot grow memory without bound. */
  maxKeys?: number;
}): RateLimiter {
  const hits = new Map<string, number[]>();
  return (key, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.delete(key); // re-insert so Map order stays oldest-first
    hits.set(key, recent);
    if (hits.size > maxKeys) hits.delete(hits.keys().next().value as string);
    return true;
  };
}
