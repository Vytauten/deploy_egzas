"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  clearAnalyticsCookies,
  CONSENT_UNKNOWN,
  getConsentServerSnapshot,
  getConsentSnapshot,
  subscribeConsent,
  writeConsent,
  type ConsentValue,
} from "@/lib/consent";

type ConsentState = {
  // null means no decision is on record yet — distinct from "denied",
  // which is a decision. Analytics must stay off for both, but only the
  // first one puts the banner up.
  consent: ConsentValue | null;
  // The GA4 measurement id, or null when none is configured.
  gaId: string | null;
  // False when no measurement id is set — in local development, or
  // before the owner creates the GA property. Nothing then asks for
  // consent and nothing collects anything: a banner demanding a decision
  // about cookies that would never be set is its own small dishonesty,
  // and it would train the owner to click through his own site's
  // consent UI while testing.
  analyticsEnabled: boolean;
  // False until the cookie has actually been read in the browser. The
  // server cannot know the decision without reading cookies during
  // render, which would turn every statically generated page on this
  // site into a dynamic one — so nothing consent-dependent renders at
  // all until this flips.
  ready: boolean;
  bannerOpen: boolean;
  accept: () => void;
  reject: () => void;
  // Reopens the banner so a decision can be changed. Withdrawal has to
  // be as easy as giving consent was, and this is what makes the
  // footer's control a one-click affair.
  openBanner: () => void;
};

const ConsentContext = createContext<ConsentState | null>(null);

export function ConsentProvider({
  children,
  // Passed down from the layout, which reads it on the server. Reading
  // process.env in a Client Component works for NEXT_PUBLIC_* values
  // because they are inlined at build time, but passing it keeps the one
  // place the environment is consulted in a file that is obviously
  // server-side.
  gaId,
}: {
  children: React.ReactNode;
  gaId: string | null;
}) {
  // The cookie is an external store, so it is subscribed to rather than
  // copied into state from an effect. During server render and
  // hydration this is CONSENT_UNKNOWN; React re-reads it once mounted
  // and re-renders if it differs, which is precisely the handoff needed
  // here.
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  // Tracked separately from the cookie so that reopening the banner to
  // review a decision does not have to erase that decision first.
  const [reopened, setReopened] = useState(false);

  const ready = snapshot !== CONSENT_UNKNOWN;
  const consent = ready ? snapshot : null;

  const decide = useCallback((value: ConsentValue) => {
    // Writing notifies the store, which re-renders everything reading
    // it — no local state to keep in step.
    writeConsent(value);
    setReopened(false);

    // Withdrawing has to remove what was already written, not just stop
    // new measurement. gtag's consent update leaves the existing `_ga`
    // identifier in the browser, so it is cleared here.
    if (value === "denied") {
      clearAnalyticsCookies();
    }
  }, []);

  const analyticsEnabled = gaId !== null && gaId !== "";

  const value = useMemo<ConsentState>(
    () => ({
      consent,
      gaId,
      analyticsEnabled,
      ready,
      // Held shut until the cookie has been read, otherwise the banner
      // is baked into the static HTML and then vanishes for anyone who
      // decided months ago. Also shut when there is no analytics to
      // consent to.
      bannerOpen: analyticsEnabled && ready && (consent === null || reopened),
      accept: () => decide("granted"),
      reject: () => decide("denied"),
      openBanner: () => setReopened(true),
    }),
    [consent, gaId, analyticsEnabled, ready, reopened, decide],
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error("useConsent must be used inside ConsentProvider");
  }
  return context;
}
