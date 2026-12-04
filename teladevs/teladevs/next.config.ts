import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Self-hosted on a Hostinger VPS, not Vercel: `standalone` emits
  // .next/standalone with a minimal server.js and only the traced subset
  // of node_modules, so the VPS runs the site without an npm install.
  output: "standalone",

  // The parent day-1 folder has its own package-lock.json; pin the
  // workspace root so Next doesn't infer the wrong one.
  turbopack: { root: import.meta.dirname },

  // Same reason as turbopack.root above, for a different subsystem.
  // Output file tracing infers its root from the nearest lockfile, which
  // here is day-1's — so without this the standalone bundle would be
  // traced against a tree holding thirteen unrelated dependencies.
  outputFileTracingRoot: import.meta.dirname,
  experimental: {
    // Enables React's <ViewTransition>, used for the home -> /projects pan.
    // No React upgrade needed: Next aliases `react` to its own bundled copy,
    // which exports ViewTransition on the default channel.
    viewTransition: true,
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
