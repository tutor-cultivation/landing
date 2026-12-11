import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import de from "../../../messages/de.json";
import en from "../../../messages/en.json";

const messages = { de, en } as const;

// ImageResponse (Satori) cannot read CSS variables, so this mirrors the Notebook tokens in src/app/globals.css.
const tokens = {
  paper: "#FBFAF6",
  grid: "#E4E9F1",
  surface: "#FFFFFF",
  ink: "#1C2333",
  inkMuted: "#565D6B",
  line: "#DFE1E6",
  accent: "#2445B3",
  accentInk: "#FFFFFF",
  pen: "#2B4FCF",
  highlighter: "#FFE45C",
} as const;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// File reads are IO: with cacheComponents they must sit in a cached scope, or the image can't be prerendered.
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const dir = join(process.cwd(), "src/app/[lang]/_og");
  const files = ["Nunito-Bold.ttf", "Nunito-Black.ttf", "Caveat-SemiBold.ttf"];
  const buffers = await Promise.all(files.map((file) => readFile(join(dir, file))));
  return buffers.map((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
}

function toLocale(value: string): Locale {
  return hasLocale(value) ? value : locales[0];
}

export function generateImageMetadata({ params }: { params: { lang: string } }) {
  const locale = toLocale(params.lang);
  return [{ id: "default", alt: messages[locale].meta.ogAlt, size, contentType }];
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const locale = toLocale((await params).lang);
  const t = messages[locale].pages.og;
  const [bold, black, caveat] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: tokens.paper,
          backgroundImage: `linear-gradient(${tokens.grid} 1px, transparent 1px), linear-gradient(90deg, ${tokens.grid} 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
          fontFamily: "Nunito",
          color: tokens.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill={tokens.accent} />
            <circle cx="32" cy="18" r="5" fill={tokens.accentInk} />
            <rect x="14" y="29" width="36" height="6" rx="3" fill={tokens.accentInk} />
            <circle cx="32" cy="46" r="5" fill={tokens.accentInk} />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 900 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: tokens.inkMuted }}>{t.eyebrow}</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              marginTop: 14,
              fontSize: 76,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1056,
            }}
          >
            {/* One flex item per word, so the highlighted words can share a line with the last words of the title. */}
            {t.titleStart.split(" ").map((word, i) => (
              <span key={i} style={{ marginRight: 20 }}>
                {word}
              </span>
            ))}
            <span style={{ backgroundColor: tokens.highlighter, padding: "0 14px", borderRadius: 10 }}>
              {t.titleMark}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 22,
              fontFamily: "Caveat",
              fontSize: 44,
              color: tokens.pen,
              transform: "rotate(-2deg)",
            }}
          >
            {/* Hand-drawn arrow: Caveat has no arrow glyph. */}
            <svg width="44" height="36" viewBox="0 0 44 36" fill="none">
              <path d="M4 4 C 6 20, 18 28, 38 26" stroke={tokens.pen} strokeWidth="4" strokeLinecap="round" />
              <path d="M30 18 L 39 26 L 29 33" stroke={tokens.pen} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t.note}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {t.facts.map((fact) => (
            <div
              key={fact}
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 700,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: tokens.surface,
                border: `2px solid ${tokens.line}`,
                boxShadow: `0 4px 0 ${tokens.line}`,
              }}
            >
              {fact}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Nunito", data: bold, weight: 700, style: "normal" },
        { name: "Nunito", data: black, weight: 900, style: "normal" },
        { name: "Caveat", data: caveat, weight: 600, style: "normal" },
      ],
    },
  );
}
