import { Geist, Geist_Mono, Syne } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import LocaleSwap from "@/components/motion/LocaleSwap";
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
            <SmoothScroll />
            <LocaleSwap />
            <Nav />
            {children}
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
