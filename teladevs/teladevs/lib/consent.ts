// Reading and writing the visitor's cookie decision, and cleaning up
// after a withdrawal. No React here on purpose: the rules below are the
// part that has to be right, and they are easier to check without a
// component wrapped around them.

// The record of the decision itself. Storing it is strictly necessary to
// honour it — a site that forgets a "no" and asks again on every page
// has not respected the "no" — so this cookie needs no consent of its
// own. It is listed in the cookie table on /cookies all the same.
export const CONSENT_COOKIE = "teladev_consent";

export type ConsentValue = "granted" | "denied";

// Six months. Consent does not last forever: the visitor should be asked
// again eventually, and the EDPB's and CNIL's guidance both land around
// this mark.
//
// This is the reason the decision lives in a cookie rather than in
// localStorage, which would otherwise be the simpler choice:
// localStorage has no expiry at all, so a decision written there would
// stand for the life of the browser profile. An expiring store is the
// compliant one.
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

// Every cookie Google Analytics 4 sets through gtag.js begins with this.
// `_ga` holds the visitor id; `_ga_<measurement id>` holds session
// state.
const ANALYTICS_COOKIE_PREFIX = "_ga";

function isBrowser() {
  return typeof document !== "undefined";
}

// `Secure` cannot be sent over plain http or the browser drops the
// cookie, which would silently break consent on a local dev server.
function secureAttribute() {
  return typeof location !== "undefined" && location.protocol === "https:"
    ? "; Secure"
    : "";
}

export function readConsent(): ConsentValue | null {
  if (!isBrowser()) {
    return null;
  }

  // Split rather than regex: cookie values here are a fixed pair of
  // known words, so there is nothing to escape.
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${CONSENT_COOKIE}=`));

  if (!match) {
    return null;
  }

  const value = match.slice(CONSENT_COOKIE.length + 1);
  return value === "granted" || value === "denied" ? value : null;
}

// --- The decision as an external store ---------------------------------
//
// document.cookie is exactly what useSyncExternalStore exists for: state
// that lives outside React and has to be read on the client only. Going
// through it rather than reading the cookie into useState from an effect
// keeps the "no setState in an effect" rule satisfied honestly, and it
// gives server rendering a defined answer instead of a guess.
//
// Nothing native reports a cookie change, so the store is notified from
// writeConsent below. That is sound here because this module is the only
// writer of this cookie.

const listeners = new Set<() => void>();

// The answer during server render and hydration: "not read yet", which
// is deliberately distinct from null ("read, and no decision on
// record"). Without the distinction the banner would be rendered into
// the static HTML for everyone and then vanish for anyone who had
// already decided — a flash on every page load.
export const CONSENT_UNKNOWN = "unknown";

export type ConsentSnapshot = ConsentValue | null | typeof CONSENT_UNKNOWN;

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Safe to call on every render: it returns a string or null, so React's
// referential comparison is a value comparison and an unchanged cookie
// cannot cause a re-render loop.
export function getConsentSnapshot(): ConsentSnapshot {
  return readConsent();
}

export function getConsentServerSnapshot(): ConsentSnapshot {
  return CONSENT_UNKNOWN;
}

export function writeConsent(value: ConsentValue) {
  if (!isBrowser()) {
    return;
  }

  // SameSite=Lax, not Strict: Strict would withhold the cookie when a
  // visitor arrives by following a link from another site, which is how
  // most of them arrive — and the banner would reappear despite a
  // decision already being on record.
  document.cookie =
    `${CONSENT_COOKIE}=${value}` +
    `; Path=/` +
    `; Max-Age=${CONSENT_MAX_AGE_SECONDS}` +
    `; SameSite=Lax` +
    secureAttribute();

  for (const listener of listeners) {
    listener();
  }
}

// The domains a cookie might have been written against, widest last.
//
// Deleting a cookie only works when the domain and path of the deletion
// match the ones it was created with. gtag.js writes `_ga` against the
// registrable domain with a leading dot (".teladevs.lt") so it is shared
// across subdomains, but that is a behaviour, not a contract — so every
// plausible variant is expired rather than betting on one. Overshooting
// is harmless: expiring a cookie that does not exist does nothing.
function cookieDomainCandidates(): Array<string | null> {
  if (typeof location === "undefined") {
    return [null];
  }

  const { hostname } = location;

  // No domain attribute is valid for a bare host like localhost, and an
  // IP address cannot carry a dotted domain either.
  const candidates: Array<string | null> = [null, hostname, `.${hostname}`];

  const labels = hostname.split(".");
  if (labels.length > 2) {
    // www.teladevs.lt -> .teladevs.lt
    candidates.push(`.${labels.slice(-2).join(".")}`);
  }

  return candidates;
}

// Remove the analytics cookies after a visitor withdraws consent.
//
// Without this, withdrawal would stop *new* measurement but leave the
// identifier that links this browser to past measurement sitting in it —
// which is not what someone clicking "reject" is asking for. gtag's own
// consent update does not clear what it already wrote.
export function clearAnalyticsCookies() {
  if (!isBrowser()) {
    return;
  }

  const names = document.cookie
    .split("; ")
    .map((entry) => entry.split("=")[0])
    .filter((name) => name.startsWith(ANALYTICS_COOKIE_PREFIX));

  for (const name of names) {
    for (const domain of cookieDomainCandidates()) {
      document.cookie =
        `${name}=` +
        `; Path=/` +
        `; Expires=Thu, 01 Jan 1970 00:00:00 GMT` +
        (domain ? `; Domain=${domain}` : "");
    }
  }
}
