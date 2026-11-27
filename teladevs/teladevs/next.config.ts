import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // The parent day-1 folder has its own package-lock.json; pin the
  // workspace root so Next doesn't infer the wrong one.
  turbopack: { root: import.meta.dirname },
  experimental: {
    // Enables React's <ViewTransition>, used for the home -> /projects pan.
    // No React upgrade needed: Next aliases `react` to its own bundled copy,
    // which exports ViewTransition on the default channel.
    viewTransition: true,
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
