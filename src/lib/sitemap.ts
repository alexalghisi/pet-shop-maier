import { ARTICLES } from "@/components/site";
import { PROMO_VIDEO } from "@/components/PromoVideo";
import { GALLERY, byTag, photoAbs } from "./gallery";
import { CONTENT_GUIDES } from "./guides";
import { pagePolicy, productPolicy } from "./page-quality";
import { SITE_URL, mediaUrl, type Product } from "./products";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type SitemapEntry = {
  path: string;
  priority: string;
  freq: string;
  images?: { loc: string; caption: string }[];
  video?: boolean;
  /** ISO date; only for pages that carry a real one. */
  lastmod?: string;
};

const videoTag = () =>
  `<video:video><video:thumbnail_loc>${SITE_URL}${PROMO_VIDEO.poster}</video:thumbnail_loc><video:title>${esc(PROMO_VIDEO.name)}</video:title><video:description>${esc(PROMO_VIDEO.description)}</video:description><video:content_loc>${SITE_URL}${PROMO_VIDEO.src}</video:content_loc><video:duration>38</video:duration><video:publication_date>${PROMO_VIDEO.uploadDate}</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video>`;

const img = (slugs: { slug: string; alt: string }[]) =>
  slugs.map((p) => ({ loc: photoAbs(p.slug), caption: p.alt }));

const STATIC: SitemapEntry[] = [
  { path: "/", priority: "1.0", freq: "daily", images: img(GALLERY.slice(0, 12)), video: true },
  { path: "/pui-brahma", priority: "0.9", freq: "weekly", images: img(byTag("brahma")) },
  { path: "/furaje-man", priority: "0.9", freq: "weekly", images: img(byTag("furaje")) },
  { path: "/oferta-furaje", priority: "0.9", freq: "weekly" },
  {
    path: "/tarate",
    priority: "0.9",
    freq: "weekly",
    images: img(GALLERY.filter((p) => p.slug === "oferta-tarate-furaj-combinat-gilau")),
  },
  {
    path: "/furaj-combinat",
    priority: "0.9",
    freq: "weekly",
    images: img(GALLERY.filter((p) => p.slug === "oferta-tarate-furaj-combinat-gilau")),
  },
  { path: "/gaini-brahma", priority: "0.9", freq: "weekly", images: img(byTag("brahma")) },
  { path: "/calculator-furaje", priority: "0.9", freq: "monthly" },
  { path: "/produse", priority: "0.8", freq: "daily" },
  { path: "/galerie", priority: "0.7", freq: "weekly", images: img(GALLERY) },
  { path: "/furaje-vaci-de-lapte", priority: "0.8", freq: "monthly" },
  { path: "/hrana-cai", priority: "0.8", freq: "monthly", images: img(byTag("cai")) },
  { path: "/hrana-prepelite", priority: "0.8", freq: "monthly" },
  { path: "/furaje-gaini", priority: "0.8", freq: "monthly" },
  {
    path: "/furaje-pui",
    priority: "0.8",
    freq: "monthly",
    images: img(GALLERY.filter((p) => p.slug === "furaje-man-10kg-pui")),
  },
  {
    path: "/furaje-curcani",
    priority: "0.8",
    freq: "monthly",
    images: img(GALLERY.filter((p) => p.slug === "furaje-man-curcani-boboci")),
  },
  {
    path: "/porumb-boabe",
    priority: "0.8",
    freq: "monthly",
    images: img(GALLERY.filter((p) => p.slug === "porumb-boabe-30kg-calitate-superioara")),
  },
  {
    path: "/hrana-pesti",
    priority: "0.7",
    freq: "monthly",
    images: img(GALLERY.filter((p) => p.slug === "furaje-man-5kg-peste-iaz")),
  },
  { path: "/oua-brahma-incubat", priority: "0.9", freq: "weekly", images: img(byTag("brahma")) },
  { path: "/hrana-animale", priority: "0.9", freq: "weekly", images: img(byTag("furaje")) },
  { path: "/furaje-animale", priority: "0.7", freq: "monthly" },
  { path: "/pet-shop-cluj", priority: "0.9", freq: "weekly", images: img(GALLERY.slice(0, 9)) },
  { path: "/furaje-floresti", priority: "0.8", freq: "monthly" },
  { path: "/hrana-caini", priority: "0.8", freq: "weekly" },
  { path: "/hrana-pisici", priority: "0.7", freq: "monthly" },
  { path: "/nisip-pisici", priority: "0.6", freq: "monthly" },
  { path: "/hrana-porumbei", priority: "0.6", freq: "monthly" },
  { path: "/hrana-iepuri", priority: "0.6", freq: "monthly" },
  { path: "/accesorii-caini", priority: "0.6", freq: "monthly" },
  { path: "/ghiduri", priority: "0.8", freq: "weekly" },
  ...ARTICLES.map((a) => ({ path: a.to, priority: "0.8", freq: "monthly" })),
  // Registry guides (src/content/ghiduri): listed by themselves, with their verification date.
  ...CONTENT_GUIDES.map((g) => ({
    path: g.to,
    priority: "0.8",
    freq: "monthly",
    lastmod: g.verified,
  })),
  { path: "/despre-noi", priority: "0.5", freq: "yearly" },
  { path: "/contact", priority: "0.5", freq: "yearly" },
  { path: "/termeni-si-conditii", priority: "0.3", freq: "yearly" },
  { path: "/confidentialitate", priority: "0.3", freq: "yearly" },
  { path: "/politica-cookies", priority: "0.3", freq: "yearly" },
];

/**
 * Only pages the page-quality rule offers to search engines: a noindex page listed in the
 * sitemap tells Google two different things. Product pages join once they have a real
 * description and a photo.
 */
export function sitemapEntries(products: Product[]): SitemapEntry[] {
  return [
    ...STATIC.filter((e) => pagePolicy(e.path).index),
    ...products
      .filter((p) => productPolicy(p).index)
      .map((p) => ({
        path: `/produse/${p.slug}`,
        priority: "0.7",
        freq: "weekly",
        images: p.media
          .filter((m) => m.type === "image")
          .map((m) => ({ loc: `${SITE_URL}${mediaUrl(m.path)}`, caption: p.name })),
      })),
  ];
}

// <lastmod> only where a page carries a real date (registry guides: when their sources were
// last verified). Stamping every URL with today's date on each request is a signal Google
// learns to ignore.
export function sitemapXml(entries: SitemapEntry[]): string {
  const body = entries
    .map(
      (e) =>
        `<url><loc>${SITE_URL}${e.path}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}<changefreq>${e.freq}</changefreq><priority>${e.priority}</priority>${(
          e.images ?? []
        )
          .map(
            (i) =>
              `<image:image><image:loc>${esc(i.loc)}</image:loc><image:caption>${esc(i.caption)}</image:caption></image:image>`,
          )
          .join("")}${e.video ? videoTag() : ""}</url>`,
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${body}</urlset>`;
}
