import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { contact } from "@/data/contact";

// The page used to stop at the street address, with nothing under it. A
// business site that ends mid-air reads as one that failed to finish
// loading, so this closes it off.
//
// It repeats the contact facts rather than merely linking to them,
// because the bottom of the page is where a visitor goes looking for an
// address — and a footer that answers with a link to the answer wastes
// the one place they already expected to find it. What it does not
// repeat is the pitch around them.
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
        {/* Two columns, and the split is by what the reader came for.
            Everything needed to make contact — where, by mail, by phone —
            stacks together on the left under the wordmark, so the three
            facts read as one block instead of being split across the
            footer. Navigation sits alone on the right. */}
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between sm:gap-16">
          <div className="flex flex-col items-start gap-3">
            <span className="font-mono text-lg font-semibold tracking-tight">
              teladev
            </span>
            <a href={contact.address.href} className={quiet}>
              {contact.address.display}
            </a>
            <a href={contact.email.href} className={quiet}>
              {contact.email.display}
            </a>
            <a href={contact.phone.href} className={quiet}>
              {contact.phone.display}
            </a>
          </div>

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
        </div>

        <div className="mt-10 border-t border-border pt-6">
          {/* String, not a number: next-intl would otherwise group it
              through Intl.NumberFormat and print the year as 2,026. */}
          <p className="text-sm text-muted">
            {t("rights", { year: String(new Date().getFullYear()) })}
          </p>
        </div>
      </div>
    </footer>
  );
}
