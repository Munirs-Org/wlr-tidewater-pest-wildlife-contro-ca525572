// components/templates/PostTemplate.tsx
// Dedicated native SCAI long-form blog article renderer for blog/[slug].
import React from "react";
import Link from "next/link";
import "@/app/scai-article.css";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface PostData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  content?: Record<string, unknown>;
  overview?: string[];
  faqs?: Array<{ question: string; answer: string }>;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  [key: string]: unknown;
}

function escapeAttr(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function PostTemplate({ data }: { data: PostData }) {
  const content = (data.content && typeof data.content === "object" ? data.content : {}) as Record<string, unknown>;
  const safeFeaturedImg =
    typeof data.featuredImageUrl === "string" &&
    data.featuredImageUrl &&
    !data.featuredImageUrl.startsWith("/api/sites/") &&
    !/localhost/i.test(data.featuredImageUrl)
      ? data.featuredImageUrl
      : typeof content.featuredImageUrl === "string" &&
          content.featuredImageUrl &&
          !content.featuredImageUrl.startsWith("/api/sites/") &&
          !/localhost/i.test(content.featuredImageUrl)
        ? content.featuredImageUrl
        : null;

  let scaiHtml = typeof content.scaiArticleHtml === "string" ? content.scaiArticleHtml : "";
  if (scaiHtml && safeFeaturedImg && !/data-component=["']scai-featured-image["']/i.test(scaiHtml)) {
    const imgFigure = `\n\n<figure data-component="scai-featured-image" class="scai-featured-image">\n  <img src="${escapeAttr(safeFeaturedImg)}" alt="${escapeAttr(data.title || "Article illustration")}" loading="eager" decoding="sync" />\n</figure>`;
    if (scaiHtml.includes("</header>")) {
      scaiHtml = scaiHtml.replace("</header>", `</header>${imgFigure}`);
    } else {
      scaiHtml = `${imgFigure}\n\n${scaiHtml}`;
    }
  }

  const overview = (
    Array.isArray(content.overview)
      ? content.overview
      : Array.isArray(data.overview)
        ? data.overview
        : []
  ).filter((p): p is string => typeof p === "string" && p.trim().length > 0);
  const sections = (Array.isArray(content.sections) ? content.sections : []) as Array<{
    id?: string;
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
  }>;
  const faqs = (
    Array.isArray(content.faqs)
      ? content.faqs
      : Array.isArray(data.faqs)
        ? data.faqs
        : []
  ) as Array<{ question: string; answer: string }>;

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground flex flex-col">

      <main className="flex-1">
        {scaiHtml ? (
          <article
            className="scai-wrapper"
            dangerouslySetInnerHTML={{ __html: scaiHtml }}
          />
        ) : (
          <article className="scai-wrapper">
            <header className="scai-header">
              <nav aria-label="Breadcrumb" className="scai-breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/blog">Blog</Link>
              </nav>
              <h1 className="scai-h1">{data.title}</h1>
            </header>
            {safeFeaturedImg ? (
              <figure className="scai-featured-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={safeFeaturedImg}
                  alt={data.title}
                  loading="eager"
                  decoding="sync"
                />
              </figure>
            ) : null}
            {overview.map((p, idx) => (
              <p key={idx} className="scai-paragraph scai-lead">{p}</p>
            ))}
            {sections.map((sec, idx) => (
              <section key={sec.id || idx} className="scai-section">
                {sec.heading ? <h2 className="scai-h2">{sec.heading}</h2> : null}
                {Array.isArray(sec.paragraphs)
                  ? sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="scai-paragraph">{p}</p>
                    ))
                  : null}
              </section>
            ))}
            {faqs.length > 0 ? (
              <section className="scai-faq">
                <h2 className="scai-faq-title">Frequently Asked Questions</h2>
                <div className="scai-faq-list">
                  {faqs.map((faq, idx) => (
                    <details key={idx} className="scai-faq-item" open={idx === 0}>
                      <summary className="scai-faq-question">{faq.question}</summary>
                      <p className="scai-faq-answer">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
        )}

        {/* Related Articles Feed */}
        <section className="py-14 px-6 sm:px-12 border-t border-border bg-card/30">
          <div className="max-w-5xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">More from the Blog</h2>
            <DynamicPostFeed
              postTypeSlug="blog"
              contextual={{
                category:
                  (typeof data.categoryName === "string" ? data.categoryName : undefined) ??
                  (typeof data.categorySlug === "string" ? data.categorySlug : undefined) ??
                  data.category ??
                  undefined,
                tags: data.tags ?? [],
                currentSlug: data.slug,
              }}
              limit={3}
            />
          </div>
        </section>
      </main>

    </div>
  );
}
