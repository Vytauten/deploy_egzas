"use client";

import { useTranslations } from "next-intl";
import { useConsent } from "@/components/consent/ConsentProvider";

// Reopens the cookie banner, from the footer and from /cookies.
//
// This exists because consent must be as easy to withdraw as it was to
// give. Accepting costs one click, so withdrawing is this button plus
// "Nesutinku" — two. Linking to /cookies and asking the visitor to find
// something there would have made it three, and burying it would be the
// dark pattern the banner itself is careful to avoid.
//
// It renders nothing when no measurement id is configured, matching the
// banner: a control that reopens a banner that cannot open would be a
// dead end.
export default function ConsentSettingsButton({
  className,
}: {
  // Passed in rather than restated, so the footer's quiet link styling
  // stays defined once, beside the links it has to match.
  className: string;
}) {
  const t = useTranslations("consent");
  const { openBanner, analyticsEnabled } = useConsent();

  if (!analyticsEnabled) {
    return null;
  }

  return (
    <button type="button" onClick={openBanner} className={className}>
      {t("settings")}
    </button>
  );
}
