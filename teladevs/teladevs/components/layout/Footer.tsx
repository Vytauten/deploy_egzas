import { getTranslations } from "next-intl/server";
import { contact } from "@/data/contact";
import FooterNav from "@/components/layout/FooterNav";
import ConsentSettingsButton from "@/components/consent/ConsentSettingsButton";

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

  const legalLinks = [
    { href: "/privacy", label: t("privacy") },
    { href: "/cookies", label: t("cookies") },
  ] as const;

  // Muted until touched, like the header's links — and now underlined
  // like them too: a line wiped in from the left, and nothing at rest.
  // Shared by the contact details, both link rows and the consent
  // button, so the whole footer answers the pointer the same way. The
  // focus ring is the accent at a 2px offset, matching every other
  // control on the site.
  const quiet =
    "link-wipe [--line-rest:transparent] text-sm text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm";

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

          {/* The list itself is a Client Component: the route pan has to
              know which page the visitor is leaving, and that is a hook.
              Everything else in this footer stays on the server. */}
          <nav aria-label={t("navLabel")}>
            <FooterNav links={links} linkClassName={quiet} />
          </nav>
        </div>

        {/* The legal row shares the bottom bar with the copyright rather
            than becoming a third column above: these are obligations a
            visitor goes looking for deliberately, not part of the site's
            navigation, and the two-column block above is about making
            contact. */}
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
            {/* Through FooterNav, so these pan like every other link on
                the site: the legal pages sit below home on the canvas,
                so reaching them travels down and leaving them travels
                back up. */}
            <nav aria-label={t("legalLabel")}>
              <FooterNav
                links={legalLinks}
                linkClassName={quiet}
                // Stacked on a phone, exactly like the page nav above,
                // so the footer reads as one column of links rather than
                // a column and then a stray row. Side by side from sm,
                // where the bottom bar is a single line.
                listClassName="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2"
              />
            </nav>

            {/* Outside the nav, because it navigates nowhere — it
                reopens the consent banner. It also renders nothing when
                no analytics is configured. */}
            <ConsentSettingsButton className={quiet} />
          </div>

          {/* Last in the DOM because that is where a copyright belongs.
              Stacked on a phone it then reads after the links it sits
              under, with no order juggling needed to make the sequence
              come out right. From sm the bottom bar is a single line
              that starts with it, and that is the one place order has to
              be stated.

              The year is a string, not a number: next-intl would
              otherwise group it through Intl.NumberFormat and print the
              year as 2,026. */}
          <p className="text-sm text-muted sm:order-first">
            {t("rights", { year: String(new Date().getFullYear()) })}
          </p>
        </div>
      </div>
    </footer>
  );
}
