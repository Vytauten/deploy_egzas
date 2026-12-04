import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16 convention: proxy.ts replaces the deprecated middleware.ts.
// Handles locale detection, /lt/* -> /* redirects and the NEXT_LOCALE cookie.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, internals and files with an extension (assets).
  //
  // `icon` and `apple-icon` are listed explicitly because they are the
  // exception to the extension rule: Next serves the generated icons at
  // extensionless paths, so the "has a dot" test does not catch them and
  // the proxy would rewrite /icon to /lt/icon, which is not a route — a
  // 404 where the tab icon should be. Anchored with $ so a real page
  // such as /icons-guide would still be localized.
  matcher: "/((?!api|trpc|_next|_vercel|icon$|apple-icon$|.*\\..*).*)",
};
