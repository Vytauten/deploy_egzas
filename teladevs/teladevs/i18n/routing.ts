import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["lt", "en"],
  defaultLocale: "lt",
  // LT (primary market) lives at clean root URLs (/, /projects);
  // EN is prefixed (/en, /en/projects). /lt/* redirects to /*.
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
