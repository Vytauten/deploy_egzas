// Single source of truth for project data. Narrative copy (descriptors,
// case-study text) lives in messages/*.json, never here.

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
  type: string | null; // TODO: machine tag (e.g. "website" | "store")
  tech: string[]; // TODO: real stack per project
  images: ProjectImage[];
  featured: boolean;
  isPersonal: boolean;
};

const placeholderImage: ProjectImage = { src: null, aspect: 16 / 10 };

// Landing-page screenshots of the live sites, all captured at a 1440x900
// viewport and stored as 2304x1440 JPEGs in public/projects/.
const heroShot = (slug: string): ProjectImage => ({
  src: `/projects/${slug}.jpg`,
  aspect: 16 / 10,
});

export const projects: Project[] = [
  {
    slug: "kristupo-festivalis",
    name: "Kristupo festivalis",
    url: "https://kristupofestivalis.lt",
    year: null,
    type: null,
    tech: [],
    // Hero image + three gallery images on the case-study page.
    // TODO: real gallery shots (interior pages, detail views).
    images: [
      heroShot("kristupo-festivalis"),
      placeholderImage,
      placeholderImage,
      placeholderImage,
    ],
    featured: true,
    isPersonal: false,
  },
  {
    slug: "pokeliones",
    name: "Po kelionės",
    url: "https://www.pokeliones.lt",
    year: null,
    type: null,
    tech: [],
    images: [heroShot("pokeliones")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "naudoti-konteineriai",
    name: "Naudoti konteineriai",
    url: "https://naudotikonteineriai.lt",
    year: null,
    type: null,
    tech: [],
    images: [heroShot("naudoti-konteineriai")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "monna-leona",
    name: "Monna Leona",
    url: "https://monnaleona.lt",
    year: null,
    type: null,
    tech: [],
    images: [heroShot("monna-leona")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "nt-svara",
    name: "NT Švara",
    url: "https://www.ntsvara.lt",
    year: null,
    type: null,
    tech: [],
    images: [heroShot("nt-svara")],
    featured: false,
    isPersonal: false,
  },
  {
    slug: "vl-photography",
    name: "VL Photography",
    url: "https://vlphotography.lt",
    year: null,
    type: null,
    tech: [],
    images: [heroShot("vl-photography")],
    featured: false,
    isPersonal: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
