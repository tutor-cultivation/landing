import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// AI search and assistant crawlers are welcome: being cited in AI answers is a goal of the site.
// Named groups replace the "*" group for that bot, so each one repeats the same rules.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
