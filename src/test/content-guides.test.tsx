/**
 * Registry guides (src/content/ghiduri/<slug>.tsx).
 *
 * The first block checks the machinery and passes with no guide at all. The second block
 * runs once per guide; a writer runs only theirs with
 *   bunx vitest run src/test/content-guides.test.tsx -t "/<slug> "
 * The last block looks at all guides together (links, duplicates) and is for the full run.
 */
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  type RouteComponent,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ARTICLES, GUIDES, GuidePage, guideHead } from "@/components/site";
import { GALLERY } from "@/lib/gallery";
import {
  CLUSTERS,
  CONTENT_GUIDES,
  formatDateRo,
  guideAt,
  loadGuide,
  type GuideBody,
} from "@/lib/guides";
import { MIN_ARTICLE_WORDS, articlePolicy, guideWords } from "@/lib/page-quality";
import { sitemapEntries, sitemapXml } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";
import { Route as SlugRoute } from "@/routes/$slug";

type Head = {
  meta: { title?: string; name?: string; content?: string }[];
  links: { rel: string; href: string }[];
  scripts: { type: string; children: string }[];
};
type RouteModule = {
  Route: { options: { head?: (ctx: object) => Head; component?: RouteComponent } };
};

/** File routes with a name of their own, keyed by URL path. */
const STATIC_ROUTES = Object.fromEntries(
  Object.entries(import.meta.glob<RouteModule>("../routes/*.tsx", { eager: true }))
    .map(([file, mod]) => [file.replace("../routes/", "/").replace(".tsx", ""), mod.Route] as const)
    .filter(([path]) => !path.includes("$") && !path.includes("__") && !path.includes(".")),
);

const appRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });
const routeIdOf = (path: string) => appRouter().matchRoutes(path).at(-1)?.routeId;
/** A link target is a page with a file route of its own or a registered guide. */
const resolves = (path: string) => {
  const id = routeIdOf(path);
  return id === "/$slug"
    ? guideAt(path) !== undefined
    : id === path || (path === "/" && id === "/");
};

const metaOf = (head: Head, name: string) => head.meta.find((m) => m.name === name)?.content ?? "";
const ldTypes = (head: Head) =>
  head.scripts.flatMap((s) => (JSON.parse(s.children) as Record<string, unknown>)["@type"]);

async function render(path: string, route: Parameters<typeof createRoute>[0]) {
  const root = createRootRoute();
  const page = createRoute({ ...route, getParentRoute: () => root } as never);
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  // The server answers 404 when a match ends as not found.
  const notFound = router.state.matches.some((m) => m.status === "notFound");
  return { markup: renderToString(<RouterProvider router={router} />), notFound };
}

/** Server-renders a registry guide at its own URL, through the real loader. */
const renderGuide = (path: string) =>
  render(path, {
    path: "$slug",
    loader: SlugRoute.options.loader,
    component: SlugRoute.options.component,
  } as never);

const SAMPLE = {
  eyebrow: "Test",
  title: "Pagină de probă",
  intro: "Introducere scurtă.",
  sections: [
    {
      h: "Tabel",
      p: "Un paragraf.",
      table: {
        caption: "Legendă de tabel",
        head: ["Specie", "Zile"],
        rows: [
          ["Găină", "21"],
          ["Rață", "28"],
        ],
        note: "Notă de calcul",
      },
    },
  ],
  faqs: [{ q: "Întrebare?", a: "Răspuns." }],
  related: [{ to: "/ghiduri", label: "Toate ghidurile" }],
  sources: [
    { label: "Regulamentul de probă", href: "https://eur-lex.europa.eu/x" },
    { label: "Calcul propriu", note: "formula din pagină" },
  ],
  verified: "2026-12-18",
};

describe("guide registry: machinery", () => {
  it("holds a guide under the word threshold out of the index and free of ads", () => {
    expect(articlePolicy("/orice-ghid", MIN_ARTICLE_WORDS)).toEqual({ index: true, ads: true });
    expect(articlePolicy("/orice-ghid", MIN_ARTICLE_WORDS - 1)).toMatchObject({
      index: false,
      ads: false,
    });
    // The per-path rule still wins: a long page on a held-back path stays held back.
    expect(articlePolicy("/oferta-furaje", 5000)).toMatchObject({ index: false, ads: false });
    expect(articlePolicy("/contact", 5000)).toMatchObject({ index: true, ads: false });
  });

  it("counts table text among a page's own words", () => {
    const { table: _table, ...bare } = SAMPLE.sections[0]!;
    const without = guideWords({ ...SAMPLE, sections: [bare] });

    // caption 3 + head 2 + cells 4 + note 3
    expect(guideWords(SAMPLE) - without).toBe(12);
  });

  it("renders tables, named sources and the verification date, and no picture without a photo", async () => {
    const { markup } = await render("/proba", {
      path: "/proba",
      component: () => <GuidePage {...SAMPLE} />,
    } as never);

    expect(markup).toContain("<table");
    expect(markup).toContain('<th scope="col"');
    expect(markup).toContain("Legendă de tabel");
    expect(markup).toContain("Notă de calcul");
    expect(markup).toContain('href="https://eur-lex.europa.eu/x"');
    expect(markup).toContain("Calcul propriu");
    expect(markup).toContain('<time dateTime="2026-12-18">18 decembrie 2026</time>');
    expect(markup).not.toContain("<img");
    expect(markup).not.toContain("data-adsterra-slot"); // far under the ad threshold
  });

  it("publishes Article data only for pages with real dates", () => {
    const faqs = SAMPLE.faqs;
    const dated = guideHead("Titlu", "Descriere", "/x", faqs, {
      dates: { published: "2026-12-18", verified: "2026-12-20" },
    }) as Head;
    const article = dated.scripts
      .map((s) => JSON.parse(s.children) as Record<string, unknown>)
      .find((d) => d["@type"] === "Article");

    expect(article).toMatchObject({ datePublished: "2026-12-18", dateModified: "2026-12-20" });
    expect(article?.["author"]).toMatchObject({ "@type": "Organization" });
    expect(ldTypes(guideHead("Titlu", "Descriere", "/x", faqs) as Head)).not.toContain("Article");
  });

  it("writes dates in Romanian", () => {
    expect(formatDateRo("2026-12-18")).toBe("18 decembrie 2026");
    expect(formatDateRo("2027-03-01")).toBe("1 martie 2027");
  });

  it("stamps a sitemap entry only with a date the page really carries", () => {
    const xml = sitemapXml([
      { path: "/a", priority: "0.8", freq: "monthly", lastmod: "2026-12-18" },
      { path: "/b", priority: "0.8", freq: "monthly" },
    ]);

    expect(xml.match(/<lastmod>/g)).toHaveLength(1);
    expect(xml).toContain("/a</loc><lastmod>2026-12-18</lastmod>");
  });

  it("lists every registry guide in the sitemap with its verification date", () => {
    const entries = sitemapEntries([]);

    for (const g of CONTENT_GUIDES) {
      expect(entries.find((e) => e.path === g.to)).toMatchObject({ lastmod: g.verified });
    }
  });

  it("answers an unknown slug with not found, and leaves named routes alone", async () => {
    expect(await loadGuide("nu-exista-asa-ceva")).toBeUndefined();
    expect(routeIdOf("/tarate")).toBe("/tarate");
    expect(routeIdOf("/nu-exista-asa-ceva")).toBe("/$slug");

    expect((await renderGuide("/nu-exista-asa-ceva")).notFound).toBe(true);
  });
});

const ISO = /^\d{4}-\d{2}-\d{2}$/;
/** Experience and endorsement claims nobody has confirmed (the shop has not signed these pages). */
const FIRST_PERSON = [
  "folosim",
  "recomandăm",
  "vedem des",
  "am testat",
  "am încercat",
  "din experiența noastră",
  "clienții noștri",
  "la noi în curte",
  "crescătoria noastră",
  "verificat de experți",
  "verificat de medici",
];
/** Pages rendered by GuidePage, the only ones whose "Citește și" list `linkedFrom` extends. */
const NOT_GUIDE_PAGES = new Set(["/calculator-furaje", "/galerie"]);
const LINKABLE: string[] = [...GUIDES, ...ARTICLES]
  .map((g) => g.to)
  .filter((to) => !NOT_GUIDE_PAGES.has(to));

const textsOf = (body: GuideBody) => [
  body.intro,
  ...body.sections.flatMap((s) => [
    s.h,
    s.p,
    ...(s.more ?? []),
    ...(s.list ?? []),
    ...(s.table
      ? [s.table.caption ?? "", ...s.table.head, ...s.table.rows.flat(), s.table.note ?? ""]
      : []),
  ]),
  ...body.faqs.flatMap((f) => [f.q, f.a]),
  ...body.sources.flatMap((s) => [s.label, s.note ?? ""]),
  ...body.related.map((r) => r.label),
];
const unique = (xs: string[]) => new Set(xs).size === xs.length;

// The trailing space in the name lets `-t "/<slug> "` select exactly one guide.
describe.each(CONTENT_GUIDES.map((g) => [g.to, g] as const))("guide %s ", (_to, g) => {
  const body = async () => (await loadGuide(g.slug))!.body;

  it("has a clean slug that no named route already uses", () => {
    expect(g.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(Object.keys(STATIC_ROUTES)).not.toContain(g.to);
  });

  it("has a title, a description, a card text, a cluster and real dates", () => {
    expect(g.title.length).toBeGreaterThan(20);
    expect(g.title.length).toBeLessThanOrEqual(60);
    expect(g.description.length).toBeGreaterThan(80);
    expect(g.description.length).toBeLessThanOrEqual(170);
    expect(g.label.length).toBeGreaterThan(5);
    expect(g.blurb.length).toBeGreaterThan(20);
    expect(Object.keys(CLUSTERS)).toContain(g.cluster);
    expect(g.published).toMatch(ISO);
    expect(g.verified).toMatch(ISO);
    expect(g.verified >= g.published).toBe(true);
  });

  it(`has at least ${MIN_ARTICLE_WORDS} words of its own, in sections with questions answered`, async () => {
    const b = await body();

    expect(guideWords(b)).toBeGreaterThanOrEqual(MIN_ARTICLE_WORDS);
    expect(b.sections.length).toBeGreaterThanOrEqual(3);
    expect(b.faqs.length).toBeGreaterThanOrEqual(3);
  });

  it("names its sources, with https links", async () => {
    const { sources } = await body();

    expect(sources.length).toBeGreaterThanOrEqual(1);
    for (const s of sources) {
      expect(s.label.length).toBeGreaterThan(5);
      if (s.href !== undefined) expect(s.href).toMatch(/^https:\/\/[^\s]+$/);
      else expect(s.note, `source "${s.label}" needs a link or a note`).toBeTruthy();
    }
  });

  it("links to 3–8 other pages and asks at least two existing pages to link back", async () => {
    const { related } = await body();
    const targets = related.map((r) => r.to);

    expect(targets.length).toBeGreaterThanOrEqual(3);
    expect(targets.length).toBeLessThanOrEqual(8);
    expect(unique(targets)).toBe(true);
    expect(targets).not.toContain(g.to);
    for (const t of targets) expect(t).toMatch(/^\/[a-z0-9-]*$/);

    expect(g.linkedFrom.length).toBeGreaterThanOrEqual(2);
    expect(unique(g.linkedFrom)).toBe(true);
    expect(g.linkedFrom).not.toContain(g.to);
    for (const from of g.linkedFrom) expect(from).toMatch(/^\/[a-z0-9-]+$/);
    // At least two of them are pages that exist today, whatever happens to the rest of the batch.
    expect(g.linkedFrom.filter((from) => LINKABLE.includes(from)).length).toBeGreaterThanOrEqual(2);
  });

  it("uses only a real gallery photo, if any", async () => {
    const { image } = await body();

    if (image !== undefined) expect(GALLERY.map((p) => p.slug)).toContain(image);
  });

  it("keeps tables rectangular and repeats no heading, paragraph or question", async () => {
    const b = await body();

    for (const s of b.sections) {
      for (const row of s.table?.rows ?? []) expect(row).toHaveLength(s.table!.head.length);
      expect(unique(s.more ?? [])).toBe(true);
      expect(unique(s.list ?? [])).toBe(true);
    }
    expect(unique(b.sections.map((s) => s.h))).toBe(true);
    expect(unique(b.faqs.map((f) => f.q))).toBe(true);
    expect(unique(b.sources.map((s) => s.label))).toBe(true);
  });

  it("is written with comma-below diacritics, no search-phrase list and no unconfirmed first-person claims", async () => {
    const text = [g.title, g.description, g.label, g.blurb, ...textsOf(await body())].join("\n");
    const lower = text.toLowerCase();

    expect(text).not.toMatch(/[şţŞŢ]/); // cedilla forms; Romanian uses ș and ț
    expect(lower).not.toContain("căutări frecvente");
    expect(FIRST_PERSON.filter((phrase) => lower.includes(phrase))).toEqual([]);
  });

  it("renders at its URL with text, sources, date and ads, and is offered to search engines", async () => {
    const b = await body();
    const { markup, notFound } = await renderGuide(g.to);
    const head = SlugRoute.options.head!({
      loaderData: { slug: g.slug, body: b, hasTool: false },
      params: { slug: g.slug },
    } as never) as Head;

    expect(notFound).toBe(false);
    expect(markup).toContain("<h1");
    expect(markup).toContain("data-guide-sources");
    expect(markup).toContain(`<time dateTime="${g.verified}">`);
    expect(markup).toContain("nu înlocuiesc consultul");
    const slots = markup.split("data-adsterra-slot").length - 1;
    expect(slots).toBeGreaterThanOrEqual(3);
    expect(slots).toBeLessThanOrEqual(5);

    expect(head.meta.find((m) => m.title)?.title).toBe(g.title);
    expect(head.links.find((l) => l.rel === "canonical")?.href).toBe(
      `https://pethopmaier.shop${g.to}`,
    );
    expect(metaOf(head, "robots")).toContain("index, follow");
    expect(ldTypes(head)).toEqual(expect.arrayContaining(["Article", "FAQPage", "BreadcrumbList"]));
  });
});

describe("guide registry: all guides together", () => {
  it("shares no title or description with another page of the site", () => {
    const heads = Object.entries(STATIC_ROUTES)
      .filter(([, route]) => route.options.head)
      .map(([, route]) => route.options.head!({}));
    const titles = [
      ...heads.map((h) => h.meta.find((m) => m.title)?.title ?? ""),
      ...CONTENT_GUIDES.map((g) => g.title),
    ];
    const descriptions = [
      ...heads.map((h) => metaOf(h, "description")),
      ...CONTENT_GUIDES.map((g) => g.description),
    ];

    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    expect(descriptions.filter((d, i) => descriptions.indexOf(d) !== i)).toEqual([]);
    expect(unique(CONTENT_GUIDES.map((g) => g.label))).toBe(true);
  });

  it("has every internal link land on a real page", async () => {
    const broken: string[] = [];
    for (const g of CONTENT_GUIDES) {
      const { related } = (await loadGuide(g.slug))!.body;
      for (const r of related) if (!resolves(r.to)) broken.push(`${g.to} → ${r.to}`);
      for (const from of g.linkedFrom) {
        if (!LINKABLE.includes(from) && !guideAt(from)) broken.push(`${from} → ${g.to}`);
      }
    }

    expect(broken).toEqual([]);
  });

  it("has at most one hub per cluster", () => {
    const hubs = CONTENT_GUIDES.filter((g) => g.hub).map((g) => g.cluster);

    expect(unique(hubs)).toBe(true);
  });
});
