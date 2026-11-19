// Confirmed contact facts — the single source of truth for them.
// See PRODUCT.md (Brand Commitments) before changing any value here.

const addressText = "Karmelitų g. 3, LT-01306 Vilnius";

export const contact = {
  phone: {
    display: "+370 620 31 139",
    href: "tel:+37062031139",
  },
  email: {
    display: "info@teladevs.com",
    href: "mailto:info@teladevs.com",
  },
  address: {
    display: addressText,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`,
  },
} as const;
