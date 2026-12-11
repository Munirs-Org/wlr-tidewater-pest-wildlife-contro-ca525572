// components/sections/DynamicPostFeedClient.tsx
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export interface DynamicFeedClientItem {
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

const CART_STORAGE_KEY = "wlr_store_cart_v1";

/** ANALYTICS-FW-1 F6: GA4 e-commerce via the site's framework tracker (exposed by AnalyticsProvider). */
function trackCommerce(event: string, data: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const lead = (window as unknown as { __wlrLead?: { ecommerce?: (e: string, d: Record<string, unknown>) => void } }).__wlrLead;
  if (lead && typeof lead.ecommerce === "function") lead.ecommerce(event, data);
}

function fallbackAddToCart(post: DynamicFeedClientItem): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const current = Array.isArray(parsed) ? parsed : [];
    const existing = current.find((it: { slug?: string }) => it.slug === post.slug);
    const price = typeof post.price === "number" && Number.isFinite(post.price) ? post.price : 0;
    const currency = typeof post.currency === "string" && post.currency ? post.currency : "USD";
    const next = existing
      ? current.map((it: { slug?: string; quantity?: number }) =>
          it.slug === post.slug ? { ...it, quantity: (it.quantity || 1) + 1 } : it,
        )
      : [
          ...current,
          {
            slug: post.slug,
            title: post.title,
            price,
            currency,
            image: post.featuredImageUrl ?? null,
            quantity: 1,
          },
        ];
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    const totalCount = next.reduce((sum: number, it: { quantity?: number }) => sum + (it.quantity || 1), 0);
    window.dispatchEvent(new CustomEvent("wlr:cart-updated", { detail: { items: next, totalCount } }));
    trackCommerce("add_to_cart", { currency, items: [{ item_id: post.slug, item_name: post.title, ...(price > 0 ? { price } : {}), quantity: 1 }] });
    window.dispatchEvent(new CustomEvent("wlr:cart-open"));
  } catch {
    // ignore storage errors
  }
}

export function DynamicPostFeedClient({
  posts,
  postTypeSlug,
  enableControls = false,
}: {
  posts: DynamicFeedClientItem[];
  postTypeSlug?: string;
  enableControls?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc" | "alpha">("featured");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const normalizedType = (postTypeSlug || "").toLowerCase().trim();
  const isCommerceFeed =
    normalizedType === "" ||
    normalizedType === "products" ||
    normalizedType === "categories" ||
    normalizedType === "shop";
  const isServiceLikeFeed =
    normalizedType === "services" ||
    normalizedType === "service-areas" ||
    normalizedType === "local-services";
  const searchPlaceholder = isCommerceFeed
    ? "Search catalog..."
    : normalizedType === "blog"
      ? "Search articles..."
      : normalizedType === "service-areas"
        ? "Search service areas..."
        : normalizedType === "services" || normalizedType === "local-services"
          ? "Search services..."
          : "Search...";

  const hasPricing = useMemo(
    () => isCommerceFeed && posts.some((p) => typeof p.price === "number" && p.price > 0),
    [isCommerceFeed, posts],
  );

  const { categories, categoryCounts } = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      if (p.categoryName && p.categoryName.trim()) {
        const name = p.categoryName.trim();
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
    }
    return { categories: Array.from(counts.keys()), categoryCounts: counts };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = posts.filter((p) => {
      if (selectedCategory !== "all" && (p.categoryName || "").trim() !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = [p.title, p.categoryName, p.excerpt, ...(p.tags || [])].filter(Boolean).join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sortBy === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [posts, selectedCategory, searchQuery, sortBy]);

  const fmtPrice = (price: number, cur?: string) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur || "USD" }).format(price);

  return (
    <div className="space-y-6">
      {enableControls && (categories.length >= 2 || (hasPricing && posts.length >= 2) || posts.length > 4) ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 p-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.length >= 2 ? (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selectedCategory === "all" ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground hover:border-primary"}`}
                >
                  All ({posts.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selectedCategory === cat ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground hover:border-primary"}`}
                  >
                    {cat} ({categoryCounts.get(cat) ?? 0})
                  </button>
                ))}
              </>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            {posts.length >= 4 ? (
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            ) : null}
            <label htmlFor="wlr-feed-sort" className="sr-only">Sort items</label>
            <select
              id="wlr-feed-sort"
              aria-label="Sort items"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price_asc" | "price_desc" | "alpha")}
              className="h-9 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="featured">Sort: Featured</option>
              {hasPricing ? <option value="price_asc">Price: Low to High</option> : null}
              {hasPricing ? <option value="price_desc">Price: High to Low</option> : null}
              <option value="alpha">Name: A to Z</option>
            </select>
          </div>
        </div>
      ) : null}

      {filteredPosts.length === 0 ? (
        <div className="py-10 text-center text-sm text-muted-foreground rounded-xl border border-border bg-card">
          No items match your current filter.
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          {...(hasPricing ? { "data-ecommerce-list": JSON.stringify({ item_list_id: normalizedType || "products", item_list_name: (normalizedType || "products").replace(/-/g, " ") }) } : {})}
        >
          {filteredPosts.map((post) => {
            const safeImg =
              post.featuredImageUrl &&
              !post.featuredImageUrl.startsWith("/api/sites/") &&
              !post.featuredImageUrl.startsWith("http://localhost") &&
              !post.featuredImageUrl.startsWith("https://localhost") &&
              !post.featuredImageUrl.startsWith("http://127.0.0.1") &&
              !post.featuredImageUrl.startsWith("https://127.0.0.1")
                ? post.featuredImageUrl
                : null;
            const hasPrice = isCommerceFeed && typeof post.price === "number" && post.price > 0;
            return (
              <article
                key={post.id || post.slug}
                className="relative group rounded-xl border border-border bg-card overflow-hidden hover:border-primary transition-colors flex flex-col"
                {...(hasPrice ? { "data-ecommerce-item": JSON.stringify({ item_id: post.slug, item_name: post.title, price: post.price, ...(post.categoryName ? { item_category: post.categoryName } : {}) }) } : {})}
              >
                {safeImg ? (
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={safeImg}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                ) : null}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {post.categoryName ? (
                      <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wide">
                        {post.categoryName}
                      </span>
                    ) : null}
                    <h3 className="font-semibold text-lg sm:text-xl leading-snug text-balance line-clamp-2 group-hover:text-primary transition-colors">
                      <Link
                        href={post.url}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current rounded-sm after:absolute after:inset-0 after:content-['']"
                        {...(hasPrice ? { "data-ecommerce-action": "select_item" } : {})}
                        {...(isServiceLikeFeed ? { "data-track-action": normalizedType === "service-areas" ? "service_area_click" : "service_click", "data-track-label": (normalizedType === "service-areas" ? "area_" : "service_") + post.slug.replace(/-/g, "_") } : {})}
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {hasPrice ? (
                      <p className="text-base font-bold tabular-nums text-foreground">
                        {fmtPrice(post.price!, post.currency)}
                      </p>
                    ) : null}
                    {post.excerpt ? (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                    ) : null}
                  </div>
                  {post.tags && post.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {post.tags.slice(0, 3).map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                {hasPrice ? (
                  <div className="relative z-10 mt-auto border-t border-border/70 px-5 py-3.5 flex flex-wrap items-center gap-2 bg-card">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const ev = new CustomEvent("wlr:cart-add", {
                          cancelable: true,
                          detail: {
                            slug: post.slug,
                            title: post.title,
                            price: post.price,
                            currency: post.currency || "USD",
                            image: safeImg,
                            quantity: 1,
                          },
                        });
                        window.dispatchEvent(ev);
                        if (!ev.defaultPrevented) {
                          fallbackAddToCart(post);
                        }
                        setAddedSlug(post.slug);
                        window.setTimeout(() => setAddedSlug((cur) => (cur === post.slug ? null : cur)), 1800);
                      }}
                      className="flex-1 min-w-[116px] whitespace-nowrap shrink-0 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {addedSlug === post.slug ? "Added" : "Add to Cart"}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(
                          new CustomEvent("wlr:open-quote", {
                            detail: {
                              item: post.title,
                              model: post.title,
                              price: post.price,
                              currency: post.currency || "USD",
                              mode: "reserve",
                            },
                          }),
                        );
                      }}
                      className="flex-1 min-w-[92px] whitespace-nowrap shrink-0 inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3.5 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Reserve
                    </button>
                  </div>
                ) : isServiceLikeFeed ? (
                  <div className="relative z-10 mt-auto border-t border-border/70 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 bg-card">
                    <Link
                      href={post.url}
                      className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                    >
                      View Details →
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(
                          new CustomEvent("wlr:open-quote", {
                            detail: {
                              service: post.title,
                              item: post.title,
                              mode: "quote",
                            },
                          }),
                        );
                      }}
                      className="whitespace-nowrap shrink-0 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Request Quote
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
