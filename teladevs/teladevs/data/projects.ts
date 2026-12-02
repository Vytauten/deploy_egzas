// Single source of truth for project data. Narrative copy (descriptors,
// case-study text) lives in messages/*.json, never here.

// Which kind of build a project was, as a key rather than a label: the
// card renders it through next-intl, so the Lithuanian page never shows an
// English word.
//
// The distinction between the three content kinds is what the site lets a
// visitor DO, not what the business sells:
//   store     — a product list with prices and a working checkout.
//   rental    — the range is browsable online, but nothing is sold: the
//               goods go out and come back. Monna Leona rents its
//               dresses, so its add-to-cart is a reservation, not a
//               sale (owner, 2026-12-02).
//   portfolio — work shown as its own end, with nothing to buy.
export type ProjectType = "website" | "store" | "rental" | "portfolio";

export type ProjectImage = {
  // null renders a placeholder block instead of an image.
  src: string | null;
  aspect: number;
};

export type Project = {
  slug: string;
  name: string; // TODO: confirm display names
  url: string;
  year: string | null; // TODO: real year — do not guess
  type: ProjectType | null;
  tech: string[]; // confirmed 2026-11-19: all six are WordPress builds
  images: ProjectImage[];
  featured: boolean;
  isPersonal: boolean;
};

// Landing-page screenshots of the live sites, all captured at a 1440x900
// viewport and stored as 2304x1440 JPEGs in public/projects/.
const heroShot = (slug: string): ProjectImage => ({
  src: `/projects/${slug}.jpg`,
  aspect: 16 / 10,
});

// Full-page captures of interior pages, shown in the case-study gallery.
// `aspect` is the exact file width / height, so the reserved box matches the
// image and nothing shifts when it loads.
const galleryShot = (
  slug: string,
  index: number,
  aspect: number,
): ProjectImage => ({
  src: `/projects/${slug}-${index}.jpg`,
  aspect,
});

export const projects: Project[] = [
  {
    slug: "kristupo-festivalis",
    name: "Kristupo festivalis",
    url: "https://kristupofestivalis.lt",
    year: "2021",
    type: "website",
    tech: ["WordPress"],
    // Hero image + three gallery images on the case-study page.
    images: [
      heroShot("kristupo-festivalis"),
      galleryShot("kristupo-festivalis", 1, 1400 / 1990),
      galleryShot("kristupo-festivalis", 2, 1400 / 3184),
      galleryShot("kristupo-festivalis", 3, 1400 / 2917),
    ],
    featured: true,
    isPersonal: false,
  },
  {
    slug: "pokeliones",
    name: "Po kelionės",
    url: "https://www.pokeliones.lt",
    year: null,
    type: "website",
    tech: ["WordPress"],
    images: [heroShot("pokeliones")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "naudoti-konteineriai",
    name: "Naudoti konteineriai",
    url: "https://naudotikonteineriai.lt",
    year: null,
    type: "store",
    tech: ["WordPress"],
    images: [heroShot("naudoti-konteineriai")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "monna-leona",
    name: "Monna Leona",
    url: "https://monnaleona.lt",
    year: null,
    // Owner, 2026-12-02: a rental catalogue. It has a cart, but the
    // dresses are rented rather than sold, so "store" overstated it.
    type: "rental",
    tech: ["WordPress"],
    images: [heroShot("monna-leona")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "nt-svara",
    name: "NT Švara",
    url: "https://www.ntsvara.lt",
    year: null,
    type: "website",
    tech: ["WordPress"],
    images: [heroShot("nt-svara")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "vl-photography",
    name: "VL Photography",
    url: "https://vlphotography.lt",
    year: null,
    // Owner, 2026-12-02: a photography portfolio, not a general website.
    type: "portfolio",
    tech: ["WordPress"],
    images: [heroShot("vl-photography")],
    featured: false,
    isPersonal: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
