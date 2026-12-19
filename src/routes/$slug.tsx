import { createFileRoute, notFound } from "@tanstack/react-router";
import { Suspense, lazy, type ComponentType, type LazyExoticComponent } from "react";
import { GuidePage, guideHead } from "@/components/site";
import { GALLERY, photoSrc } from "@/lib/gallery";
import { CLUSTERS, guideAt, guidesInCluster, loadGuide, loadGuideTool } from "@/lib/guides";
import { articlePolicy, guideWords } from "@/lib/page-quality";

const GHIDURI = { name: "Ghiduri", path: "/ghiduri" };

/**
 * Every guide kept in src/content/ghiduri, one file per page. File routes with a name of
 * their own win over this one, and a slug with no file is a 404.
 */
export const Route = createFileRoute("/$slug")({
  loader: async ({ params }) => {
    const guide = await loadGuide(params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData, params }) => {
    const meta = guideAt(`/${params.slug}`);
    if (!loaderData || !meta) return {};
    const { body } = loaderData;
    return guideHead(meta.title, meta.description, meta.to, body.faqs, {
      crumb: meta.label,
      parent: GHIDURI,
      image: body.image ? photoSrc(body.image) : undefined,
      dates: { published: meta.published, verified: meta.verified },
      noindex: !articlePolicy(meta.to, guideWords(body)).index,
    });
  },
  component: ContentGuide,
});

const TOOLS = new Map<string, LazyExoticComponent<ComponentType>>();
function toolOf(slug: string) {
  let tool = TOOLS.get(slug);
  if (!tool) TOOLS.set(slug, (tool = lazy(() => loadGuideTool(slug))));
  return tool;
}

function ContentGuide() {
  const { slug, body, hasTool } = Route.useLoaderData();
  const meta = guideAt(`/${slug}`)!;
  const photo = GALLERY.find((p) => p.slug === body.image);
  const Tool = hasTool ? toolOf(slug) : undefined;
  return (
    <GuidePage
      eyebrow={body.eyebrow ?? CLUSTERS[meta.cluster]}
      crumb={meta.label}
      parent={GHIDURI}
      title={body.h1 ?? meta.label}
      intro={body.intro}
      {...(photo ? { image: photoSrc(photo.slug), imageAlt: photo.alt } : {})}
      sections={body.sections}
      faqs={body.faqs}
      related={body.related}
      sources={body.sources}
      verified={meta.verified}
      ads={articlePolicy(meta.to, guideWords(body)).ads}
      {...(meta.hub
        ? { hubLinks: guidesInCluster(meta.cluster).filter((g) => g.slug !== slug) }
        : {})}
      {...(Tool
        ? {
            tool: (
              <Suspense
                fallback={<p className="text-muted-foreground">Se încarcă calculatorul…</p>}
              >
                <Tool />
              </Suspense>
            ),
          }
        : {})}
    />
  );
}
