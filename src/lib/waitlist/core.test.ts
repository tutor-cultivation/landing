import { describe, expect, it } from "vitest";
import {
  clientIp,
  createRateLimiter,
  echoEmail,
  fields,
  isDuplicateError,
  maskEmail,
  parseWaitlistForm,
} from "./core";

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(values)) data.set(k, v);
  return data;
};

/** A domain of `length` characters made of labels under the 63-character DNS limit, ending in ".ch". */
const domain = (length: number) => {
  const body = length - 3;
  const first = Math.floor((body - 2) / 3);
  const rest = body - 2 - 2 * first;
  return `${"b".repeat(first)}.${"c".repeat(first)}.${"d".repeat(rest)}.ch`;
};

describe("parseWaitlistForm", () => {
  it("trims and lowercases a valid email", () => {
    const result = parseWaitlistForm(form({ email: "  Anna.Muster@Bluewin.CH ", locale: "en", source: "final" }));
    expect(result).toEqual({ kind: "ok", entry: { email: "anna.muster@bluewin.ch", locale: "en", source: "final" } });
  });

  it.each(["", "   ", "anna", "anna@", "anna@bluewin", "an na@bluewin.ch", "a@b.c"])("rejects %j", (email) => {
    expect(parseWaitlistForm(form({ email }))).toEqual({ kind: "invalid" });
  });

  it("rejects emails longer than 254 characters", () => {
    const email = `${"a".repeat(64)}@${domain(190)}`;
    expect(email).toHaveLength(255);
    expect(parseWaitlistForm(form({ email }))).toEqual({ kind: "invalid" });
  });

  it("accepts an email of exactly 254 characters", () => {
    const email = `${"a".repeat(64)}@${domain(189)}`;
    expect(email).toHaveLength(254);
    expect(parseWaitlistForm(form({ email })).kind).toBe("ok");
  });

  it("treats a missing email field as invalid", () => {
    expect(parseWaitlistForm(new FormData())).toEqual({ kind: "invalid" });
  });

  it("falls back to de and hero for tampered hidden fields", () => {
    const result = parseWaitlistForm(form({ email: "a@b.ch", locale: "fr", source: "footer" }));
    expect(result).toEqual({ kind: "ok", entry: { email: "a@b.ch", locale: "de", source: "hero" } });
  });

  it("flags a filled honeypot, even with an invalid email", () => {
    expect(parseWaitlistForm(form({ email: "a@b.ch", [fields.honeypot]: "buy now" }))).toEqual({ kind: "honeypot" });
    expect(parseWaitlistForm(form({ email: "nope", [fields.honeypot]: "x" }))).toEqual({ kind: "honeypot" });
  });

  it("ignores a honeypot that is only whitespace", () => {
    expect(parseWaitlistForm(form({ email: "a@b.ch", [fields.honeypot]: "  " })).kind).toBe("ok");
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit inside the window, then blocks", () => {
    const allow = createRateLimiter({ limit: 3, windowMs: 1000 });
    expect([allow("ip", 0), allow("ip", 1), allow("ip", 2), allow("ip", 3)]).toEqual([true, true, true, false]);
  });

  it("allows again once old hits leave the window", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    allow("ip", 0);
    allow("ip", 500);
    expect(allow("ip", 999)).toBe(false);
    expect(allow("ip", 1000)).toBe(true);
  });

  it("counts keys separately", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("b", 0)).toBe(true);
    expect(allow("a", 1)).toBe(false);
  });

  it("forgets the oldest key past maxKeys", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 10_000, maxKeys: 2 });
    allow("a", 0);
    allow("b", 1);
    allow("c", 2); // evicts "a"
    expect(allow("a", 3)).toBe(true);
    expect(allow("c", 4)).toBe(false);
  });
});

describe("helpers", () => {
  it("detects the unique violation code", () => {
    expect(isDuplicateError({ code: "23505" })).toBe(true);
    expect(isDuplicateError({ code: "42501" })).toBe(false);
    expect(isDuplicateError(null)).toBe(false);
  });

  it("masks emails for logs", () => {
    expect(maskEmail("anna.muster@bluewin.ch")).toBe("a***@bluewin.ch");
    expect(maskEmail("nope")).toBe("***");
  });

  it("echoes the typed email trimmed and capped", () => {
    expect(echoEmail(form({ email: "  Anna@x.ch " }))).toBe("Anna@x.ch");
    expect(echoEmail(form({ email: "a".repeat(400) }))).toHaveLength(255);
    expect(echoEmail(new FormData())).toBe("");
  });

  it("reads the client IP from proxy headers", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(clientIp(new Headers({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
    expect(clientIp(new Headers())).toBe("unknown");
  });
});
