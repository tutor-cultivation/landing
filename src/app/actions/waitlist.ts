"use server";

import { headers } from "next/headers";
import {
  clientIp,
  createRateLimiter,
  echoEmail,
  isDuplicateError,
  maskEmail,
  parseWaitlistForm,
  type WaitlistState,
  type WaitlistStatus,
} from "@/lib/waitlist/core";
import { waitlistClient } from "@/lib/waitlist/supabase";

const isProd = process.env.NODE_ENV === "production";

/*
 * Best-effort limit: 5 submissions per IP per 10 minutes.
 * The Map lives in this server instance's memory. On serverless (Vercel) every cold start and
 * every parallel instance has its own empty Map, so a determined bot gets around it. It still
 * stops a script hammering one warm instance. For a hard limit, use the host's firewall rules
 * or a shared store (Upstash Redis, a Postgres function).
 */
const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

let warnedMissingEnv = false;
/** Development without Supabase: remembers emails so a second signup shows "already". */
const devEmails = new Set<string>();

const logEmail = (email: string) => (isProd ? maskEmail(email) : email);

/** useActionState action for <WaitlistForm>. Never throws; every outcome is a status. */
export async function joinWaitlist(prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const attempt = prev.attempt + 1;
  const result = (status: WaitlistStatus, email = ""): WaitlistState => ({ status, email, attempt });

  const parsed = parseWaitlistForm(formData);
  // Bots get the same answer as people, so they have no reason to retry.
  if (parsed.kind === "honeypot") return result("success");
  if (parsed.kind === "invalid") return result("invalid", echoEmail(formData));

  const { entry } = parsed;
  if (!allow(clientIp(await headers()))) {
    console.warn("[waitlist] rate limited");
    return result("error", entry.email);
  }

  const supabase = waitlistClient();
  if (!supabase) {
    if (!isProd) {
      if (devEmails.has(entry.email)) return result("already");
      devEmails.add(entry.email);
      console.info(`[waitlist] Supabase env missing, pretending to save ${entry.email} (${entry.source}, ${entry.locale}). See .env.example.`);
      return result("success");
    }
    if (!warnedMissingEnv) {
      warnedMissingEnv = true;
      console.error("[waitlist] NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set; signups fail.");
    }
    return result("error", entry.email);
  }

  try {
    // No .select(): the anon role may insert but never read rows back.
    const { error } = await supabase.from("waitlist").insert(entry);
    if (!error) return result("success");
    if (isDuplicateError(error)) return result("already");
    console.error(`[waitlist] insert failed for ${logEmail(entry.email)}: ${error.code} ${error.message}`);
  } catch (error) {
    console.error(`[waitlist] insert threw for ${logEmail(entry.email)}:`, error instanceof Error ? error.message : error);
  }
  return result("error", entry.email);
}
