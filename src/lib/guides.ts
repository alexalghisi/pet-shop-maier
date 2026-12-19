/**
 * Registry of the long guides kept one file per page in src/content/ghiduri.
 *
 * Adding a guide means adding one file there: the slug is the file name, and the route
 * (/$slug), the /ghiduri hub, the sitemap, the "Citește și" links and the tests pick it up
 * from here. Nothing else is edited.
 *
 * Each file is read twice: its small `meta` export eagerly (hub, sitemap, links), under a
 * `?meta` query so the bundler keeps only that export in the shared bundle, and the text
 * lazily, as a chunk of its own that is fetched when the page is opened.
 */
import type { ComponentType } from "react";

export const CLUSTERS = {
  gaini: "Găini ouătoare",
  incubatie: "Incubație și pui",
  retete: "Rețete și materii prime",
  porci: "Porci",
  caini: "Câini",
  pisici: "Pisici",
  iepuri: "Iepuri și rozătoare",
  "animale-mari": "Animale mari",
  legi: "Legi și reguli",
  depozitare: "Depozitare și calitate",
  calculatoare: "Calculatoare și calendar",
} as const;
export type ClusterId = keyof typeof CLUSTERS;

export type GuideMeta = {
  /** <title>: 21–60 characters, unique on the site. */
  title: string;
  /** Meta description: 81–170 characters, unique on the site. */
  description: string;
  /** Short name used in link lists and breadcrumbs. */
  label: string;
  /** One sentence for the card on /ghiduri. */
  blurb: string;
  cluster: ClusterId;
  /** The cluster's hub: it lists the other guides of the cluster by itself. */
  hub?: boolean;
  /** ISO dates (YYYY-MM-DD): first publication, and when the sources were last checked. */
  published: string;
  verified: string;
  /** Existing pages whose "Citește și" list links here (at least two). */
  linkedFrom: string[];
};

export type GuideTable = {
  caption?: string;
  head: string[];
  rows: string[][];
  /** How the table was computed or where it comes from. */
  note?: string;
};
export type GuideSection = {
  h: string;
  p: string;
  more?: string[];
  list?: string[];
  table?: GuideTable;
};
/** A named source: a link to the official text, or an exact reference when there is none. */
export type GuideSource = { label: string; href?: string; note?: string };

export type GuideBody = {
  /** Small line above the title; defaults to the cluster name. */
  eyebrow?: string;
  /** <h1>; defaults to the label. */
  h1?: string;
  intro: string;
  /** Slug of a real photo from src/lib/gallery.ts, only when it shows the subject. */
  image?: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  sources: GuideSource[];
  related: { to: string; label: string }[];
};

type GuideModule = { meta: GuideMeta; default: () => GuideBody; Tool?: ComponentType };

const slugOf = (file: string) => file.replace(/^.*\//, "").replace(/\.tsx$/, "");

const META = Object.fromEntries(
  Object.entries(
    import.meta.glob<GuideMeta>("../content/ghiduri/*.tsx", {
      eager: true,
      import: "meta",
      query: "?meta",
    }),
  ).map(([file, meta]) => [slugOf(file.replace(/\?.*$/, "")), meta] as const),
);

const MODULES = Object.fromEntries(
  Object.entries(import.meta.glob<GuideModule>("../content/ghiduri/*.tsx")).map(
    ([file, load]) => [slugOf(file), load] as const,
  ),
);

export type GuideEntry = GuideMeta & { slug: string; to: string };

/** Every registry guide, oldest first, then by slug: a stable order for hub and sitemap. */
export const CONTENT_GUIDES: GuideEntry[] = Object.entries(META)
  .map(([slug, meta]) => ({ ...meta, slug, to: `/${slug}` }))
  .sort((a, b) => a.published.localeCompare(b.published) || a.slug.localeCompare(b.slug));

const BY_PATH = new Map(CONTENT_GUIDES.map((g) => [g.to, g]));

export const guideAt = (path: string) => BY_PATH.get(path);

export const guidesInCluster = (cluster: ClusterId) =>
  CONTENT_GUIDES.filter((g) => g.cluster === cluster);

/** Guides that asked to be linked from this page. */
export const guidesLinkedFrom = (path: string) =>
  CONTENT_GUIDES.filter((g) => g.to !== path && g.linkedFrom.includes(path));

export type LoadedGuide = { slug: string; body: GuideBody; hasTool: boolean };

/** Loads one guide's text (its own chunk). Plain data, so a route loader can return it. */
export async function loadGuide(slug: string): Promise<LoadedGuide | undefined> {
  const load = MODULES[slug];
  if (!load || !META[slug]) return undefined;
  const mod = await load();
  return { slug, body: mod.default(), hasTool: typeof mod.Tool === "function" };
}

/** The guide's interactive tool, for React.lazy. Only call when `hasTool` is true. */
export const loadGuideTool = (slug: string) =>
  MODULES[slug]!().then((mod) => ({ default: mod.Tool! }));

const MONTHS = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];

/** "2026-12-18" → "18 decembrie 2026", without going through a time zone. */
export function formatDateRo(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]} ${y}`;
}
