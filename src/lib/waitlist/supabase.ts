import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null | undefined;

/**
 * Supabase client with the publishable (anon) key, or null when the env vars are missing.
 * Server-only names (no NEXT_PUBLIC_ prefix): the key never ships to the browser.
 * The anon key may only insert into `waitlist` (RLS, see docs/supabase/waitlist.sql).
 */
export function waitlistClient(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  return client;
}
