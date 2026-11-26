import { getTranslations } from "next-intl/server";
import ContactChannels from "@/components/contact/ContactChannels";
import ScrollReveal from "@/components/motion/ScrollReveal";

// The closing section reuses the contact switchboard rather than
// restating it, so the phone number and address have one definition.
// It needs no link onward: the channels themselves are the action.
export default async function HomeContact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 sm:py-32">
      <ScrollReveal className="mx-auto max-w-3xl">
        <h2
          data-reveal
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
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
