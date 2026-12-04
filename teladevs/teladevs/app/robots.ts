import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

// Nothing on this site is private, so there is nothing to disallow —
// writing speculative Disallow rules for paths that do not exist is how
// a robots.txt ends up blocking a real page later.
//
// The sitemap and host are both absolute and both point at teladevs.lt,
// which is canonical (PRODUCT.md, confirmed 2026-11-19). teladevs.com
// is meant to 301 here at the server; until it does, a crawler that
// reaches the .com is told in two places which host is the real one.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
