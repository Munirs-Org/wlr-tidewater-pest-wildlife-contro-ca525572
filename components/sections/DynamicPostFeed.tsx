// components/sections/DynamicPostFeed.tsx
import React from "react";
import { DynamicPostFeedClient } from "./DynamicPostFeedClient";

interface DynamicFeedQuery {
  mode?: "explicit" | "contextual";
  category?: string;
  tags?: string[];
  limit?: number;
  sort?: "latest" | "featured" | "alphabetical";
  excludeSlug?: string;
}

interface PostManifestItem {
  id: string;
  title: string;
  slug: string;
  url: string;
  categorySlug?: string | null;
  categoryName?: string | null;
  tags: string[];
  excerpt?: string;
  price?: number;
  currency?: string;
  featuredImageUrl?: string | null;
  updatedAt: string;
}

interface PostManifest {
  postTypeSlug: string;
  routePrefix: string;
  includeParentSlug?: boolean;
  generatedAt: string;
  posts: PostManifestItem[];
}

function filterPostManifest(manifest: PostManifest, query: DynamicFeedQuery): PostManifestItem[] {
  if (!manifest || !Array.isArray(manifest.posts)) return [];
  let candidates = [...manifest.posts];
  if (query.excludeSlug) {
    candidates = candidates.filter((p) => p.slug !== query.excludeSlug);
  }
  const isContextual = query.mode === "contextual" || Boolean(query.excludeSlug);
  if (isContextual) {
    const targetCat = query.category ? query.category.toLowerCase().trim() : null;
    const queryTags = query.tags && query.tags.length > 0
      ? new Set(query.tags.map((t) => t.toLowerCase().trim()))
      : null;
    let matched: PostManifestItem[] = [];
    if (targetCat && queryTags) {
      matched = candidates.filter(
        (p) =>
          ((p.categorySlug && p.categorySlug.toLowerCase() === targetCat) ||
            (p.categoryName && p.categoryName.toLowerCase() === targetCat)) &&
          p.tags.some((t) => queryTags.has(t.toLowerCase().trim()))
      );
    }
    if (matched.length === 0 && targetCat) {
      matched = candidates.filter(
        (p) =>
          (p.categorySlug && p.categorySlug.toLowerCase() === targetCat) ||
          (p.categoryName && p.categoryName.toLowerCase() === targetCat)
      );
    }
    if (matched.length === 0 && queryTags) {
      matched = candidates.filter((p) => p.tags.some((t) => queryTags.has(t.toLowerCase().trim())));
    }
    if (matched.length > 0) candidates = matched;
  }
  const limit = typeof query.limit === "number" && query.limit > 0 ? query.limit : 6;
  return candidates.slice(0, limit);
}

interface DynamicPostFeedProps {
  postTypeSlug: string;
  category?: string;
  tags?: string[];
  limit?: number;
  sort?: "latest" | "featured" | "alphabetical";
  contextual?: {
    category?: string;
    tags?: string[];
    currentSlug?: string;
  };
}

export async function DynamicPostFeed({
  postTypeSlug,
  category,
  tags,
  limit = 6,
  sort = "latest",
  contextual,
}: DynamicPostFeedProps) {
  let manifest: any;
  try {
    manifest = (await import(`@/data/collections/${postTypeSlug}-manifest.json`)).default;
  } catch {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No collection manifest found for '{postTypeSlug}'.
      </div>
    );
  }

  const query: DynamicFeedQuery = {
    mode: contextual ? "contextual" : "explicit",
    category: contextual?.category ?? category,
    tags: contextual?.tags ?? tags,
    limit,
    sort,
    excludeSlug: contextual?.currentSlug,
  };

  const matchedPosts = filterPostManifest(manifest, query);

  if (matchedPosts.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No matching posts found.
      </div>
    );
  }

  return (
    <DynamicPostFeedClient
      posts={matchedPosts}
      postTypeSlug={postTypeSlug}
      enableControls={!contextual && matchedPosts.length > 1}
    />
  );
}
