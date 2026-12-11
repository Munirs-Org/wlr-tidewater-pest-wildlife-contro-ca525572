import Link from "next/link";
import { GeneratedImage_a53_about__hero_1 } from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height))] flex-col overflow-hidden bg-[#f7f5ef]"
    >
      {/* Hero background layer */}
      <div className="absolute inset-0 -z-10">
        <GeneratedImage_a53_about__hero_1 className="absolute inset-0 h-full w-full object-cover object-[center_60%]" />
        {/* Warm canvas scrim: solid at the copy block, fading partway down into the photograph */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-[#f7f5ef] via-[#f7f5ef]/85 to-transparent"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 grid-rows-[auto_1fr] px-6 md:px-12">
        {/* Copy block: rhythm applied here, not around the image */}
        <div className="flex flex-col items-center py-[clamp(40px,3.75vw,72px)] text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2a7a72]">
            Our Story
          </p>
          <h1 className="mx-auto mt-4 max-w-[21ch] text-balance font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#1e2a28]">
            About Tidewater Pest &amp; Wildlife Control
          </h1>
          <p className="mx-auto mt-5 max-w-[50ch] text-pretty text-base font-normal leading-relaxed text-[#1e2a28]/80">
            Licensed residential pest control for Lowcountry homes, from termite
            inspections to wildlife removal.
          </p>
          <div className="mt-8 flex min-w-0 flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Book an Inspection"
              data-quote-mode="book"
              data-track-label="hero_book_inspection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#23645d] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef] focus-visible:outline-none"
            >
              Book an Inspection
            </button>
            <Link
              href="/services"
              data-track-label="hero_explore_services"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[#d8ded8] bg-white px-6 py-3 text-sm font-semibold text-[#1e2a28] transition-colors duration-200 hover:border-[#2a7a72] hover:text-[#2a7a72] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef] focus-visible:outline-none"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Remaining space belongs to the photograph (background layer shows through) */}
        <div aria-hidden="true" className="min-h-[240px] flex-1" />
      </div>
    </section>
  );
}
