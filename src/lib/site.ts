export const site = {
  name: "Gymi Mathe",
  // TODO(founder): real domain once bought.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founder: {
    name: "Thösam Norlha-Tsang",
    role: "MSc Computer Science, ETH Zurich",
  },
  examDate: "2027-03-08",
  // Real numbers from ../mobile/research/zap1-concept-inventory.md. Never invent stats.
  stats: { exams: 20, tasks: 179, skills: 205, taskTypes: 25 },
} as const;
