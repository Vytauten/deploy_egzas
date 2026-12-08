import { getTranslations } from "next-intl/server";
import { contact } from "@/data/contact";

// The channels are the display type on this surface: they are what the
// page is for, so they outrank everything except the heading.
const valueClass = "text-3xl font-medium tracking-tight sm:text-5xl";
const underlineClass =
  "underline decoration-border decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-foreground sm:decoration-[3px]";

function ChannelRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-6 last:border-b-0 sm:py-8">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

export default async function ContactChannels() {
  const t = await getTranslations("contact");

  // Block-level anchors so the whole row is the hit area, not just the glyphs.
  const actionClass =
    "group block w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <dl className="mt-12 border-t border-border sm:mt-16">
      <ChannelRow label={t("phoneLabel")}>
        <a href={contact.phone.href} className={actionClass}>
          <span className={`${valueClass} ${underlineClass}`}>
            {contact.phone.display}
          </span>
        </a>
      </ChannelRow>

      <ChannelRow label={t("emailLabel")}>
        <a href={contact.email.href} className={actionClass}>
          <span className={`${valueClass} ${underlineClass}`}>
            {contact.email.display}
          </span>
        </a>
      </ChannelRow>

      <ChannelRow label={t("addressLabel")}>
        {/* The same size as the phone and the email. It was a step
            smaller because the address is the longest of the three, but
            that made it read as the lesser channel — and all three are
            equally ways of reaching a person. */}
        <span className={`block ${valueClass}`}>
          {contact.address.display}
        </span>
        <a
          href={contact.address.href}
          className="mt-3 inline-block text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {t("mapLink")}
        </a>
      </ChannelRow>
    </dl>
  );
}
