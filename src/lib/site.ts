function siteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (url) return url.replace(/\/$/, "");
  // On Vercel, fall back to the project's production domain (a system env var Vercel sets at build time).
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_LOCALHOST_SITE_URL !== "1") {
    throw new Error("NEXT_PUBLIC_SITE_URL is not set. Set it to the public domain (or ALLOW_LOCALHOST_SITE_URL=1 for a local build).");
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Gymi Mathe",
  // TODO(founder): set NEXT_PUBLIC_SITE_URL to the real domain. Without it, Vercel builds use the
  // *.vercel.app production domain; other production builds fail, so links never point at localhost.
  url: siteUrl(),
  founder: {
    name: "Thösam Norlha-Tsang",
    role: "MSc Computer Science, ETH Zurich",
  },
  examDate: "2027-03-08",
  // Founder decision 2026-12-11: CHF 20 a month after a 7-day free trial.
  price: { amount: 20, currency: "CHF", trialDays: 7 },
  // Real numbers from ../mobile/research/zap1-concept-inventory.md. Never invent stats.
  stats: { exams: 20, tasks: 179, skills: 205, taskTypes: 25 },
} as const;
