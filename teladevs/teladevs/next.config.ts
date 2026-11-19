import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // The parent day-1 folder has its own package-lock.json; pin the
  // workspace root so Next doesn't infer the wrong one.
  turbopack: { root: import.meta.dirname },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
