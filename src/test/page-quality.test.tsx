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

import { ARTICLES, GUIDES } from "@/components/site";
import { CONTENT_GUIDES, guideAt } from "@/lib/guides";
import {
  MIN_AD_WORDS,
  MIN_PRODUCT_WORDS,
  adsAllowed,
  guideWords,
  normalizePath,
  pagePolicy,
  productPolicy,
} from "@/lib/page-quality";
import type { Product } from "@/lib/products";
import { seoHead } from "@/lib/seo";
import { sitemapEntries, sitemapXml } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

type Head = {
  meta: { title?: string; name?: string; content?: string }[];
  links: { rel: string; href: string }[];
};
type RouteModule = {
  Route: { options: { head?: (ctx: object) => Head; component?: RouteComponent } };
};

/** Every page route, keyed by its URL path ("/tarate"). */
const ROUTES = Object.fromEntries(
  Object.entries(import.meta.glob<RouteModule>("../routes/*.tsx", { eager: true }))
    .map(([file, mod]) => [file.replace("../routes/", "/").replace(".tsx", ""), mod.Route] as const)
    .filter(([path]) => !path.includes("$") && !path.includes("__") && !path.includes(".")),
);
ROUTES["/"] = ROUTES["/index"]!;
delete ROUTES["/index"];

const robotsOf = (head: Head) => head.meta.find((m) => m.name === "robots")?.content ?? "";
const titleOf = (head: Head) => head.meta.find((m) => m.title)?.title ?? "";
const descriptionOf = (head: Head) =>
  head.meta.find((m) => m.name === "description")?.content ?? "";
const headOf = (path: string) => ROUTES[path]!.options.head!({});

const HELD_BACK = ["/oferta-furaje", "/furaje-floresti", "/furaje-animale"];
const AD_FREE = [
  "/contact",
  "/termeni-si-conditii",
  "/confidentialitate",
  "/politica-cookies",
  "/ghiduri",
  "/galerie",
];

const product = (over: Partial<Product> = {}): Product => ({
  id: "1",
  slug: "sac-test",
  name: "Sac test",
  seo_title: null,
  description: Array.from({ length: MIN_PRODUCT_WORDS }, () => "cuvânt").join(" "),
  price: 10,
  category: "furaje",
  in_stock: true,
  media: [{ path: "a.webp", type: "image" }],
  ...over,
});

/** Server-renders one page at its own URL. */
async function markupOf(path: string) {
  const root = createRootRoute();
  const page = createRoute({
    getParentRoute: () => root,
    path,
    component: ROUTES[path]!.options.component!,
  });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}

const adSlots = async (path: string) =>
  (await markupOf(path)).split("data-adsterra-slot").length - 1;

describe("page-quality rule", () => {
  it("treats trailing slashes, case and query strings as the same page", () => {
    expect(normalizePath("/Oferta-Furaje/?x=1#y")).toBe("/oferta-furaje");
    expect(normalizePath("")).toBe("/");
    expect(pagePolicy("/OFERTA-FURAJE/").index).toBe(false);
  });

  it.each(HELD_BACK)("%s is noindex, follow, with no ads", (path) => {
    expect(pagePolicy(path)).toMatchObject({ index: false, ads: false });
    expect(robotsOf(headOf(path))).toBe("noindex, follow");
  });

  it.each(AD_FREE)("%s stays indexed but carries no ads", (path) => {
    expect(pagePolicy(path)).toMatchObject({ index: true, ads: false });
    expect(robotsOf(headOf(path))).toContain("index, follow");
  });

  it("keeps the admin sign-in out of the index and free of ads", () => {
    expect(pagePolicy("/admin")).toMatchObject({ index: false, ads: false });
    expect(robotsOf(headOf("/admin"))).toContain("noindex");
  });

  it("does not hold back pages with content of their own", () => {
    for (const path of ["/", "/tarate", "/hrana-caini", "/pet-shop-cluj", "/despre-noi"]) {
      expect(pagePolicy(path)).toEqual({ index: true, ads: true });
    }
    for (const a of ARTICLES) expect(pagePolicy(a.to)).toEqual({ index: true, ads: true });
  });

  it("lets a caller hold a page back, but never overrides the rule to index one", () => {
    const head = (path: string, noindex: boolean) =>
      robotsOf(seoHead({ title: "t", description: "d", path, noindex }));

    expect(head("/tarate", true)).toBe("noindex, follow");
    expect(head("/oferta-furaje", false)).toBe("noindex, follow");
  });

  it("allows ads only above the word threshold", () => {
    expect(adsAllowed("/tarate", MIN_AD_WORDS)).toBe(true);
    expect(adsAllowed("/tarate", MIN_AD_WORDS - 1)).toBe(false);
    expect(adsAllowed("/contact", 5000)).toBe(false);
  });
});

describe("ad slots follow the content", () => {
  it("shows them on a guide with enough text of its own", async () => {
    expect(await adSlots("/tarate")).toBe(3);
  });

  it("shows none on a short guide, which stays indexed", async () => {
    expect(await adSlots("/hrana-prepelite")).toBe(0);
    expect(robotsOf(headOf("/hrana-prepelite"))).toContain("index, follow");
  });

  it.each(["/contact", "/termeni-si-conditii", "/oferta-furaje"])(
    "shows none on %s",
    async (path) => {
      expect(await adSlots(path)).toBe(0);
    },
  );
});

describe("guide pages", () => {
  it("do not print a list of search phrases (keyword stuffing)", async () => {
    for (const path of ["/tarate", "/furaj-combinat", "/gaini-brahma", "/hrana-animale"]) {
      const markup = await markupOf(path);

      expect(markup).not.toContain("Căutări frecvente");
      expect(markup).not.toContain("tarate cluj");
    }
  });

  it("say the advice is general and link to who writes it", async () => {
    const markup = await markupOf("/hranire-gaini-ouatoare");

    expect(markup).toContain("nu înlocuiesc consultul");
    expect(markup).toContain('href="/despre-noi"');
  });
});

describe("indexed pages", () => {
  const indexed = Object.keys(ROUTES).filter(
    (path) => ROUTES[path]!.options.head && pagePolicy(path).index,
  );

  it("each have their own title and description", () => {
    const titles = indexed.map((p) => titleOf(headOf(p)));
    const descriptions = indexed.map((p) => descriptionOf(headOf(p)));

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("are never guide pages with only a few lines of text", () => {
    const thin = indexed.filter((path) => {
      const component = ROUTES[path]!.options.component as unknown as () => {
        props?: Parameters<typeof guideWords>[0];
      };
      let props;
      try {
        props = component().props;
      } catch {
        return false; // a page with hooks, not a guide
      }
      return props?.sections ? guideWords(props) < 150 : false;
    });

    expect(thin).toEqual([]);
  });
});

describe("sitemap", () => {
  const entries = sitemapEntries([]);
  const paths = entries.map((e) => e.path);

  it("lists only indexable pages, each once", () => {
    expect(paths.filter((p) => !pagePolicy(p).index)).toEqual([]);
    expect(paths).not.toEqual(expect.arrayContaining(HELD_BACK));
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("lists only real pages, never the redirect", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of paths) {
      const routeId = router.matchRoutes(path).at(-1)?.routeId ?? "";
      // Registry guides share one route; they are real when their file is registered.
      if (routeId === "/$slug") expect(guideAt(path)).toBeDefined();
      else expect(normalizePath(routeId)).toBe(path);
    }
    expect(paths).not.toContain("/mancare-animale");
  });

  it("still lists the homepage, the guides, the articles and the trust pages", () => {
    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/tarate",
        "/hrana-prepelite",
        "/pet-shop-cluj",
        "/despre-noi",
        "/contact",
        "/confidentialitate",
        ...ARTICLES.map((a) => a.to),
      ]),
    );
    expect(paths).toHaveLength(38 + CONTENT_GUIDES.length);
  });

  it("does not stamp every URL with today's date", () => {
    // Only registry guides carry a date: the day their sources were last verified.
    expect(sitemapXml(entries).split("<lastmod>").length - 1).toBe(CONTENT_GUIDES.length);
  });

  it("lists a product only once it has a real description and a photo", () => {
    const listed = sitemapEntries([
      product({ slug: "complet" }),
      product({ slug: "scurt", description: "Sac de 10 kg." }),
      product({ slug: "fara-poza", media: [] }),
    ]).map((e) => e.path);

    expect(listed).toContain("/produse/complet");
    expect(listed).not.toContain("/produse/scurt");
    expect(listed).not.toContain("/produse/fara-poza");
  });
});

describe("product pages", () => {
  it("are indexed with ads only when described and photographed", () => {
    expect(productPolicy(product())).toEqual({ index: true, ads: true });
    expect(productPolicy(product({ description: "Sac de 10 kg." }))).toMatchObject({
      index: false,
      ads: false,
    });
    expect(productPolicy(product({ media: [{ path: "a.mp4", type: "video" }] }))).toMatchObject({
      index: false,
      ads: false,
    });
  });
});

describe("sitewide links", () => {
  it("keeps every held-back page reachable from the guide list", () => {
    // noindex, follow: the pages stay for visitors and internal links.
    expect(GUIDES.map((g) => g.to)).toEqual(expect.arrayContaining(HELD_BACK));
  });
});
