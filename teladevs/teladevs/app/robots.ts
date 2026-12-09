import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

// Nothing on this site is private, so there is nothing to disallow —
// writing speculative Disallow rules for paths that do not exist is how
// a robots.txt ends up blocking a real page later.
//
// The sitemap and host are both absolute and both point at teladev.lt,
// which is canonical (PRODUCT.md, owner 2026-12-09). teladevs.lt and
// teladevs.com are meant to 301 here at the server; until they do, a
// crawler reaching either is told in two places which host is the real
// one — which matters more than it did, because teladevs.lt was itself
// the canonical origin until this move.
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
