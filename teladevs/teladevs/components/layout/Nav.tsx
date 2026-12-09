"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { panTypesBetween } from "@/components/motion/PanTransition";
import { scrollToTop } from "@/lib/lenis";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default function Nav() {
  const t = useTranslations("nav");
  // next-intl strips the locale, so this matches the canvas keys directly.
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    // Initialize from the current position so mid-page reloads start solid.
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/projects", label: t("works") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    // Named so the route pan leaves the header alone: a sliding header
    // removes the one fixed reference the eye needs to read the content
    // as having moved rather than the whole viewport.
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-border bg-background/80 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          transitionTypes={panTypesBetween(pathname, "/")}
          onClick={(event) => {
            // Already home, so there is nowhere to pan to. The logo still
            // means "take me back to the start", which here is the top of
            // the page. Modified clicks are left alone so the link can
            // still be opened in a new tab.
            if (pathname !== "/") return;
            if (
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            ) {
              return;
            }
            event.preventDefault();
            scrollToTop();
          }}
          className="font-mono text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          teladev
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  transitionTypes={panTypesBetween(pathname, link.href)}
                  // No rule until pointed at: a line standing under
                  // every item at rest would read as each one claiming
                  // to be the current page.
                  className="link-wipe [--line-rest:transparent] rounded-md px-3 py-2 text-sm text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2 sm:flex">
            <ThemeToggle />
            <LocaleSwitcher />
          </div>
          <MobileMenu links={links} />
        </div>
      </nav>
    </header>
  );
}
