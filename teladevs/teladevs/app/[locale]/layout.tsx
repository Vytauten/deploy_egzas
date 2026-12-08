import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/metadata";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import LocaleSwap from "@/components/motion/LocaleSwap";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import CookieBanner from "@/components/consent/CookieBanner";
import Analytics from "@/components/consent/Analytics";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  // latin-ext covers Lithuanian diacritics (ą č ė į š ų ū ž)
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

// The hero's display face. Variable on weight, so no weight list is needed
// and one file covers every size the headline is set at.
//
// latin-ext is not optional here: it carries ą č ė į š ų ū ž. Every
// candidate face was checked glyph by glyph before this one was chosen,
// because a display face missing an ogonek fails in the largest type on
// the site, in the site's own language.
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The one place the production origin is declared, so every descendant
// resolves its canonical URL, its hreflang alternates and its Open Graph
// image against teladevs.lt. Pages set only their own relative paths via
// localeAlternates() and inherit this.
//
// It has to live on the layout rather than on each page: the 404 at
// [locale]/[...rest] inherits this segment's opengraph-image but returns
// next to no metadata of its own, and without a base here Next falls back
// to http://localhost:3000 for that route's og:image.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            {/* Inside NextIntlClientProvider because the banner and the
                footer's settings control both call useTranslations, and
                around everything because the banner, the analytics
                loader and that control all read one decision.

                The measurement id is read here, on the server, and
                passed down — it is the only place the environment is
                consulted. When it is unset, nothing asks for consent
                and nothing measures. */}
            <ConsentProvider gaId={process.env.NEXT_PUBLIC_GA_ID ?? null}>
              {/* Ahead of the nav on purpose. It is painted at the
                  bottom of the viewport, but a keyboard or screen
                  reader user meets the cookie choice before the site's
                  navigation rather than after the whole page. */}
              <CookieBanner />
              <SmoothScroll />
              <LocaleSwap />
              <Nav />
              {children}
              <Footer />
              <Analytics />
            </ConsentProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
