// app/services/[slug]/page.tsx
// Dynamic route for Pest or Wildlife Service CPT posts.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PestorWildlifeServiceTemplate } from "@/components/templates/PestorWildlifeServiceTemplate";
import manifest from "@/data/collections/services-manifest.json";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return manifest.posts.map((post) => ({
    slug: post.slug,
  }));
}

async function loadPostData(slug: string) {
  try {
    const postData = await import(`@/data/collections/services/${slug}.json`);
    const raw = postData.default ?? postData;
    const contentObj = raw && typeof raw.content === "object" && raw.content !== null ? raw.content : {};
    return { ...contentObj, ...raw, content: contentObj };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPostData(slug);
  if (!post) return { title: "Pest or Wildlife Service Not Found" };

  const meta = post.seoMetadata || {};
  const isNoIndex = Boolean(meta.noindex || post.noindex || post.content?.noindex);
  return {
    title: meta.metaTitle || post.title,
    description: meta.metaDescription || post.excerpt || `Learn more about ${post.title}.`,
    robots: isNoIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

function serializeJsonLdGraph(raw: unknown): string | null {
  if (Array.isArray(raw)) {
    if (raw.length === 0) return null;
    if (raw.length === 1 && raw[0] && typeof raw[0] === "object" && "@graph" in (raw[0] as Record<string, unknown>)) {
      return JSON.stringify(raw[0]).replace(/</g, "\\u003c");
    }
    const graph = raw.flatMap((node) => {
      if (!node || typeof node !== "object") return [];
      const rec = node as Record<string, unknown>;
      if (Array.isArray(rec["@graph"])) return rec["@graph"];
      const { "@context": _ctx, ...rest } = rec;
      return [rest];
    });
    if (graph.length === 0) return null;
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  }
  if (raw && typeof raw === "object") {
    return JSON.stringify(raw).replace(/</g, "\\u003c");
  }
  return null;
}

export default async function PestorWildlifeServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await loadPostData(slug);
  if (!post) notFound();

  const jsonLdHtml = serializeJsonLdGraph(post.seoMetadata?.schemas);

  return (
    <>
      {jsonLdHtml && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
        />
      )}
      <PestorWildlifeServiceTemplate data={post} />
    </>
  );
}
