import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules relative w-full overflow-hidden bg-[#f7f5ef]"
    >
      {/* Full-bleed photographic plate: warm Lowcountry porch backdrop with
          directional scrim fading from the left copy edge toward the subject. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, #f7f5ef 0%, #f7f5ef 34%, rgba(247,245,239,0.86) 48%, rgba(238,242,239,0.35) 68%, rgba(216,222,216,0.15) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-1/3 md:block"
        style={{
          background:
            "linear-gradient(180deg, #eef2ef 0%, #d8ded8 55%, #c9d2c9 100%)",
          opacity: 0.55,
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-full max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="col-span-1 min-w-0 md:col-span-6">
            <p className="font-inter text-sm font-semibold tracking-wide text-[#2a7a72]">
              Tidewater Pest &amp; Wildlife Control
            </p>
            <h1
              id="blog-hero-heading"
              className="font-jakarta mt-3 max-w-[17ch] text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.08] tracking-tight text-[#1e2a28] text-balance"
            >
              Residential Pest Control Blog
            </h1>
            <p className="font-inter mt-5 max-w-[42ch] text-base font-normal leading-relaxed text-[#1e2a28] text-pretty">
              Learn what to look for at home, from termite mud tubes to gaps
              that let rodents inside.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                data-open-quote="Book an Inspection"
                data-quote-mode="book"
                data-track-label="hero_book_inspection"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#2a7a72] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-150 hover:bg-[#23655e] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
              >
                Book an Inspection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#d8ded8] bg-white px-6 py-3 text-sm font-semibold text-[#1e2a28] transition-colors duration-150 hover:border-[#2a7a72] hover:text-[#2a7a72] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
