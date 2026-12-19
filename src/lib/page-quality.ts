/**
 * One rule for what search engines and ad networks get from each page.
 *
 * Google's publisher policies refuse ads on thin, duplicated or doorway pages and on
 * screens without publisher content. So a page is indexed and listed in the sitemap only
 * when it has content of its own, and it carries ad slots only when that content clearly
 * outweighs the ads. Everything that renders a robots tag, a sitemap entry or an ad slot
 * asks this file.
 */
import type { Product } from "./products";

/** Own words (intro, sections, FAQ) a page needs before it shows any ad slot. */
export const MIN_AD_WORDS = 300;
/**
 * Own words a registry guide (src/content/ghiduri) needs to be indexed and to carry ads.
 * These pages are added in batches, so the bar is higher than for the older category pages:
 * a short one is held back instead of joining the index as thin content.
 */
export const MIN_ARTICLE_WORDS = 500;
/** Words of description a product page needs to be indexed, listed and to show ads. */
export const MIN_PRODUCT_WORDS = 40;

export type PagePolicy = {
  /** `index, follow` and a place in the sitemap; otherwise `noindex, follow`. */
  index: boolean;
  /** May render ad slots. */
  ads: boolean;
  /** Why the page is held back, for whoever reads this next. */
  reason?: string;
};

/** Pages kept for visitors and internal links, but not offered to search engines or ads. */
const NOINDEX: Record<string, string> = {
  "/oferta-furaje":
    "repeats the price boxes and text of /tarate and /furaj-combinat, which are the full pages",
  "/furaje-floresti":
    "doorway: the shop is in Gilău; the page re-lists the assortment for another town's name",
  "/furaje-animale": "thin overlap of /hrana-animale and the per-animal pages",
  "/admin": "sign-in and administration",
};

/** Indexed pages that stay free of ads: no article-like content to place ads next to. */
const NO_ADS: Record<string, string> = {
  "/contact": "contact details",
  "/termeni-si-conditii": "legal page",
  "/confidentialitate": "legal page",
  "/politica-cookies": "legal page",
  "/ghiduri": "navigation hub: a list of links",
  "/galerie": "photo grid with almost no text",
};

/** `/Hrana-Caini/?x=1#y` and `/hrana-caini` are the same page. */
export function normalizePath(path: string): string {
  const clean = (path.split(/[?#]/)[0] ?? "").toLowerCase().replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

export function pagePolicy(path: string): PagePolicy {
  const p = normalizePath(path);
  const noindex = NOINDEX[p];
  if (noindex) return { index: false, ads: false, reason: noindex };
  const noAds = NO_ADS[p];
  if (noAds) return { index: true, ads: false, reason: noAds };
  return { index: true, ads: true };
}

export const countWords = (...texts: (string | undefined)[]) =>
  texts.join(" ").split(/\s+/).filter(Boolean).length;

type GuideText = {
  intro: string;
  sections: {
    h: string;
    p: string;
    more?: string[];
    list?: string[];
    table?: { caption?: string; head: string[]; rows: string[][]; note?: string };
  }[];
  faqs: { q: string; a: string }[];
};

/** The text a guide page writes itself: no navigation, no shared call-to-action, no captions. */
export const guideWords = (g: GuideText) =>
  countWords(
    g.intro,
    ...g.sections.flatMap((s) => [
      s.h,
      s.p,
      ...(s.more ?? []),
      ...(s.list ?? []),
      ...(s.table ? [s.table.caption, ...s.table.head, ...s.table.rows.flat(), s.table.note] : []),
    ]),
    ...g.faqs.flatMap((f) => [f.q, f.a]),
  );

/** Ad slots only where the page is indexable and its own text clearly outweighs the ads. */
export const adsAllowed = (path: string, ownWords: number) =>
  pagePolicy(path).ads && ownWords >= MIN_AD_WORDS;

/**
 * Registry guides are written in batches. One that falls under the bar stays reachable,
 * but it is not indexed and shows no ads, on top of the per-path rule above.
 */
export function articlePolicy(path: string, ownWords: number): PagePolicy {
  const base = pagePolicy(path);
  if (!base.index || ownWords >= MIN_ARTICLE_WORDS) return base;
  return { index: false, ads: false, reason: `guide under ${MIN_ARTICLE_WORDS} words of its own` };
}

/**
 * Product pages come from the database, one per row. A row with a name, a price and a
 * line of text is a thin templated page: it stays reachable from the shop, but it is not
 * indexed, not in the sitemap and shows no ads until it has a real description and a photo.
 */
export function productPolicy(p: Pick<Product, "description" | "media">): PagePolicy {
  const words = countWords(p.description);
  const hasPhoto = p.media.some((m) => m.type === "image");
  if (words >= MIN_PRODUCT_WORDS && hasPhoto) return { index: true, ads: true };
  return {
    index: false,
    ads: false,
    reason: hasPhoto ? `description under ${MIN_PRODUCT_WORDS} words` : "no photo of the product",
  };
}
