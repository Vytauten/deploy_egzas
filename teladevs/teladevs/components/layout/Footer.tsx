import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { contact } from "@/data/contact";

// The page used to stop at the street address, with nothing under it. A
// business site that ends mid-air reads as one that failed to finish
// loading, so this closes it off.
//
// It deliberately does not restate the contact section it sits beneath.
// What it adds is the second path: the quiet one a visitor looks for at
// the bottom of a page rather than the one the page was selling.
//
// Every fact here comes from data/contact.ts, so the phone number and
// address exist in exactly one place in the codebase.
export default async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  const links = [
    { href: "/projects", label: tNav("works") },
    { href: "/about", label: tNav("about") },
    { href: "/contact", label: tNav("contact") },
  ] as const;

  // Muted until touched, like the header's links. The focus ring is the
  // accent at a 2px offset, matching every other control on the site.
  const quiet =
    "text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm";

  return (
    <footer className="border-t border-border bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between sm:gap-16">
          <div className="flex flex-col items-start gap-3">
            <span className="font-mono text-lg font-semibold tracking-tight">
              teladevs
            </span>
            <a href={contact.address.href} className={quiet}>
              {contact.address.display}
            </a>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label={t("navLabel")}>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={quiet}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="flex flex-col gap-2">
              <li>
                <a href={contact.email.href} className={quiet}>
                  {contact.email.display}
                </a>
              </li>
              <li>
                <a href={contact.phone.href} className={quiet}>
                  {contact.phone.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          {/* String, not a number: next-intl would otherwise group it
              through Intl.NumberFormat and print the year as 2,026. */}
          <p className="text-sm text-muted">
            {t("rights", { year: String(new Date().getFullYear()) })}
          </p>
          <a href="https://vlphotography.lt" className={quiet}>
            {t("photography")}
          </a>
        </div>
      </div>
    </footer>
  );
}
