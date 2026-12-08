"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { panTypesBetween } from "@/components/motion/PanTransition";

type FooterLink = { href: string; label: string };

// Only the footer's links, split out as a Client Component.
//
// The pan transition needs to know where the visitor currently is, and
// usePathname is a hook — but the footer around it has no interactivity
// at all and should stay on the server. So the boundary is drawn as
// tightly as it can be: three links become client code, and the
// wordmark, the address, the mail and phone links and the copyright
// line all stay server-rendered.
//
// Without this the footer's links jump between routes while the
// header's slide, which reads as the footer being a different, older
// part of the site.
export default function FooterNav({
  links,
  linkClassName,
  // The page nav stacks; the legal row runs along the bottom bar beside
  // the copyright. Both need the same pan behaviour and the same hook,
  // so the list direction is a prop rather than a second component that
  // would drift from this one.
  listClassName = "flex flex-col gap-2",
}: {
  links: readonly FooterLink[];
  // Passed in rather than restated here, so the footer's quiet link
  // styling is defined once, next to the contact links it matches.
  linkClassName: string;
  listClassName?: string;
}) {
  // next-intl strips the locale, so this matches the pan map's keys
  // directly — the same call the header makes.
  const pathname = usePathname();

  return (
    <ul className={listClassName}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            transitionTypes={panTypesBetween(pathname, link.href)}
            className={linkClassName}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
