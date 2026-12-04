import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { loadWordmarkFont, ogColors, wordmarkFamily } from "@/lib/og";

// The card that appears when a teladev link is pasted into Facebook,
// Messenger, LinkedIn or Slack. Before this, a shared link rendered as a
// bare URL with no image at all.
//
// It sits inside [locale], so there are two: the Lithuanian link shows
// Lithuanian, /en shows English. Every string comes from the existing
// message files — nothing on this card is written for it.

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Without this the route is server-rendered on demand, which would mean
// re-reading the font and re-rasterising 1200x630 on every crawler hit,
// and reading assets/fonts relative to the process's working directory
// at runtime instead of at build. Two cards exist and both are known in
// advance, so both are prerendered.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// No `alt` export here, and no generateImageMetadata to supply one.
// lib/metadata.ts has to state this image's URL itself — the file
// convention would point Lithuanian at /lt/..., which this site does not
// serve — and stating the URL replaces the convention's whole image
// entry, alt included. So the alt lives there, in the same place as the
// URL, rather than being written twice and drifting.
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "hero" });

  // The headline is three sentences in both languages, and the hero sets
  // each on its own line. Splitting after a full stop reproduces that
  // rhythm without hardcoding three lines — a one-sentence headline would
  // simply render as one line.
  const headlineLines = t("headline")
    .split(/(?<=\.)\s+/)
    .filter(Boolean);

  // hero.subline, not metadata.description: the description opens with
  // "Kuriu greitas…", which would repeat the headline's own first word
  // directly beneath it.
  const subline = t("subline");

  const font = await loadWordmarkFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: ogColors.background,
          color: ogColors.foreground,
          fontFamily: wordmarkFamily,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            letterSpacing: -1,
            color: ogColors.muted,
          }}
        >
          teladev
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            lineHeight: 1.08,
            letterSpacing: -3,
          }}
        >
          {headlineLines.map((line) => (
            <div key={line} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* A short accent rule rather than a logo: it is the one piece of
              colour on the card, and it marks where the claim ends and the
              explanation begins. */}
          <div
            style={{
              display: "flex",
              width: 96,
              height: 5,
              background: ogColors.accent,
            }}
          />
          <div
            style={{
              display: "flex",
              maxWidth: 880,
              fontSize: 29,
              lineHeight: 1.4,
              letterSpacing: -0.5,
              color: ogColors.muted,
            }}
          >
            {subline}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: wordmarkFamily,
          data: font,
          weight: 600,
          style: "normal",
        },
      ],
    }
  );
}
