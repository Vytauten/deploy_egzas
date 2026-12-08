"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";

// Google Analytics 4, loaded only after the visitor has said yes.
//
// The whole design decision is in the early return below: this component
// renders nothing — no script tag, no preconnect, no request to any
// Google domain — until consent is "granted". The alternative pattern,
// loading gtag.js for everyone and relying on Consent Mode to withhold
// storage, still contacts Google on behalf of someone who never agreed.
// That is defensible when a site needs Google's modelled conversions;
// this site has no Google Ads, so it buys nothing and gives up the
// simplest possible answer to "what happens if I refuse?".

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function Analytics() {
  const { consent, gaId } = useConsent();
  const pathname = usePathname();

  // The path whose page_view has already been counted. Starts null to
  // mark "nothing sent yet", which is not the same as the first path —
  // see the effect.
  const lastSentPath = useRef<string | null>(null);

  useEffect(() => {
    if (consent !== "granted") {
      // Reset, so that re-granting consent later does not silently skip
      // the page the visitor is standing on.
      lastSentPath.current = null;
      return;
    }

    // The first view is gtag.js's own: it fires a page_view when it
    // initialises, with the correct URL, and it does so whether that
    // happens on page load or the moment consent is granted. Sending one
    // here too would double-count every arrival. So the first run only
    // records where we are.
    if (lastSentPath.current === null) {
      lastSentPath.current = pathname;
      return;
    }

    if (lastSentPath.current === pathname) {
      return;
    }
    lastSentPath.current = pathname;

    // Client-side navigation does not reload the page, so GA would
    // otherwise record a single view per session no matter how many
    // pages were read.
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [consent, pathname]);

  if (consent !== "granted" || !gaId) {
    return null;
  }

  return (
    <>
      {/* Everything that must be queued before gtag.js runs, in one
          script. dataLayer is a plain array that gtag.js drains when it
          loads, so these pushes are order-independent with respect to
          the <Script src> below — which matters, because next/script
          gives no ordering guarantee between two afterInteractive
          scripts. */}
      <Script
        id="ga-bootstrap"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'granted'
});
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaId)});
          `.trim(),
        }}
      />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
    </>
  );
}
