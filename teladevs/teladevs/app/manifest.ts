import type { MetadataRoute } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ogColors } from "@/lib/og";

// The web app manifest, for a visitor who saves the site to a phone's
// home screen: it supplies the name under the icon, the splash colours
// and the icons themselves.
//
// It sits at the app root, outside [locale], because the spec allows one
// manifest per origin — so unlike every other piece of copy on this site
// it cannot be bilingual. It is written in Lithuanian, the default
// locale and the market, and the strings still come from the message
// catalogue rather than being typed in here, so the name under the icon
// cannot drift from the name in the <title>.
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getTranslations({
    locale: routing.defaultLocale,
    namespace: "metadata",
  });

  return {
    name: t("title"),
    // What actually fits under a home-screen icon, which is roughly 12
    // characters before Android truncates it. The wordmark alone.
    short_name: "teladev",
    description: t("description"),
    lang: routing.defaultLocale,
    dir: "ltr",
    start_url: "/",
    // The site is a site, not an app pretending to be one, but a saved
    // shortcut that opens in a bare window is what someone who saved it
    // expects — "browser" would just reopen a tab they already had.
    display: "standalone",
    // Both match the generated icon's own background, so the splash
    // screen, the icon square and the status bar read as one surface
    // instead of a dark mark on a white flash. Taken from lib/og.ts, so
    // changing the icon's ground changes these too.
    background_color: ogColors.background,
    theme_color: ogColors.background,
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        // "maskable" would let Android crop into the mark; these are
        // drawn edge to edge with no safe zone, so they stay "any".
        purpose: "any",
      },
    ],
  };
}
