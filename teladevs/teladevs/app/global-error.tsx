"use client";

// The last resort: this renders only when the root layout itself throws,
// which means app/[locale]/error.tsx never got the chance to.
//
// It REPLACES the root layout, so it must supply its own <html> and
// <body>, and it has none of what the rest of the site relies on: no
// NextIntlClientProvider, no message catalogue, no next-themes, and no
// guarantee that globals.css was ever applied.
//
// Hence two deliberate exceptions to the project's own rules, neither an
// oversight:
//
// 1. **The copy is hardcoded Lithuanian.** Every other string on this
//    site goes through next-intl. Here the i18n runtime is one of the
//    things that may have failed, and the locale is not knowable without
//    it — so this falls back to the default language. An English visitor
//    sees Lithuanian on this one screen, which is better than seeing
//    Next's untranslated stack trace.
// 2. **The styles are inline, and dark in both colour schemes.** No
//    stylesheet can be assumed, which rules out Tailwind classes and the
//    theme tokens; a style attribute cannot carry a media query, which
//    rules out honouring prefers-color-scheme. The values are the site's
//    .dark palette, so the page still looks like teladev rather than
//    like a browser default.
export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="lt" style={{ background: "#0b0d10" }}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#0b0d10",
          color: "#edeef0",
          // No webfont is loadable here either, so this names the stacks
          // a system actually has rather than the site's own faces.
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "40rem",
            margin: "0 auto",
            padding: "4rem 1.5rem",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "0.875rem",
              letterSpacing: "0.1em",
              color: "#9aa1ab",
            }}
          >
            Klaida
          </p>

          <h1
            style={{
              margin: "1rem 0 0",
              fontSize: "2.25rem",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontWeight: 700,
            }}
          >
            Svetainė nepasikrovė
          </h1>

          <p
            style={{
              margin: "1.5rem 0 0",
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "#9aa1ab",
            }}
          >
            Įvyko nenumatyta klaida. Pabandykite dar kartą arba grįžkite į
            pradžią.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginTop: "2.5rem",
            }}
          >
            <button
              type="button"
              onClick={() => unstable_retry()}
              style={{
                font: "inherit",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
                padding: "0.75rem 1.5rem",
                borderRadius: "9999px",
                border: "none",
                background: "#edeef0",
                color: "#0b0d10",
              }}
            >
              Bandyti dar kartą
            </button>
            {/* A plain anchor, not next/link: the router is part of what
                may have failed, and a full document load is the point.
                next/link would attempt a client-side navigation through
                the same broken tree and leave the visitor exactly here.
                This is the one place that trade is right, so the rule is
                disabled for this line only rather than in the config. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                padding: "0.75rem 1.5rem",
                borderRadius: "9999px",
                border: "1px solid #636b78",
                color: "#edeef0",
              }}
            >
              Atgal į pradžią
            </a>
          </div>

          {error.digest && (
            <p
              style={{
                margin: "2.5rem 0 0",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.75rem",
                color: "#9aa1ab",
              }}
            >
              Klaidos nuoroda: {error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
