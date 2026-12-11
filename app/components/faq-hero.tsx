import Link from "next/link";
import { GeneratedImage_a53_faqs__hero_1 } from "../../components/generated-assets";

export default function FaqHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height))] w-full items-center overflow-hidden bg-[#1e2a28]"
    >
      {/* Edge-to-edge photographic layer */}
      <div className="absolute inset-0 -z-10">
        <GeneratedImage_a53_faqs__hero_1 loading="eager" decoding="sync" className="h-full w-full object-cover object-[70%_center] md:object-center" />
        {/* Localized dark scrim over the quiet left crop, fading out before the porch */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141d1b]/90 via-[#141d1b]/55 to-transparent md:to-[#141d1b]/0"
          style={{ background: "linear-gradient(90deg, rgba(20,29,27,0.92) 0%, rgba(20,29,27,0.72) 34%, rgba(20,29,27,0.25) 58%, rgba(20,29,27,0) 78%)" }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="relative isolate grid grid-cols-1 content-center gap-5">
          <div className="min-w-0 max-w-xl">
            <p className="font-inter text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
              Residential Pest Control FAQ
            </p>
            <h1 className="mt-4 max-w-[16ch] font-jakarta text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.08] tracking-tight text-balance text-white">
              Before We Visit Your Home
            </h1>
            <p className="mt-5 max-w-[38ch] font-inter text-base leading-relaxed text-white/90 md:text-lg">
              Find out what a residential pest inspection covers and what to share when you request a visit.
            </p>

            <div className="mt-8 flex min-w-0 flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Residential Pest Inspection"
                data-quote-mode="book"
                data-track-label="hero_book_inspection"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary,#2a7a72)] px-6 py-3 font-inter text-sm font-semibold text-[var(--primary-foreground,#ffffff)] transition-colors duration-200 hover:bg-[#236a63] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a28] focus-visible:outline-none"
              >
                Book an Inspection
              </button>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-inter text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors duration-200 hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a28] focus-visible:outline-none"
              >
                Explore Services
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
