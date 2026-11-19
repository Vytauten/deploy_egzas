import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function ContactCta() {
  const t = await getTranslations("caseStudy");
  const tCta = await getTranslations("cta");

  return (
    <section data-reveal className="text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("ctaTitle")}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-muted">{t("ctaBody")}</p>
      <Link
        href="/contact"
        className="mt-8 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {tCta("getInTouch")}
      </Link>
    </section>
  );
}
