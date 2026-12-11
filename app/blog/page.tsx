import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogRuledProofStrip from "../components/blog-ruled-proof-strip";
import BlogEditorialGuideBento from "../components/blog-editorial-guide-bento";
import BlogSplitInspectionChecklist from "../components/blog-split-inspection-checklist";
import BlogCenteredCta from "../components/blog-centered-cta";

export const metadata: Metadata = {
  title: "Residential Pest Control Blog by Tidewater - Guide",
  description:
    "Discover residential pest control blog with Tidewater Pest & Wildlife Control. Offering verified quality and support in Charleston. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogRuledProofStrip />
      <BlogEditorialGuideBento />
      <BlogSplitInspectionChecklist />
      
      <section data-wlr-cpt-hub-feed="blog" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="blog" limit={24} />
      </section>
<BlogCenteredCta />
    </>
  );
}
