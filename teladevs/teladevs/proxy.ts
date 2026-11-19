import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16 convention: proxy.ts replaces the deprecated middleware.ts.
// Handles locale detection, /lt/* -> /* redirects and the NEXT_LOCALE cookie.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, internals and files with an extension (assets).
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
