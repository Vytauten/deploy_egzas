import { getTranslations } from "next-intl/server";
import ContactChannels from "@/components/contact/ContactChannels";
import ScrollReveal from "@/components/motion/ScrollReveal";

// The closing section reuses the contact switchboard rather than
// restating it, so the phone number and address have one definition.
// It needs no link onward: the channels themselves are the action.
//
// It also gets the most air on the page and the largest heading. Every
// section used to be set at one size, which gave the page no shape and
// no sense of arriving anywhere. The type now steps: 5xl for the work
// that does the proving, 4xl for the process that supports it, 6xl here,
// because this is the thing the whole page is for.
export default async function HomeContact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="px-4 py-28 sm:px-6 sm:py-40">
      <ScrollReveal className="mx-auto max-w-3xl">
        <h2
          data-reveal
          className="text-4xl font-semibold tracking-tight sm:text-6xl"
        >
          {t("heading")}
        </h2>
        <p data-reveal className="mt-5 max-w-prose text-lg text-muted">
          {t("subhead")}
        </p>

        <div data-reveal>
          <ContactChannels />
        </div>
      </ScrollReveal>
    </section>
  );
}
