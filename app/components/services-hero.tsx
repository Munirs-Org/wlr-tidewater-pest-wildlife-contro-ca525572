import Link from "next/link";
import { GeneratedImage_a53_pest_and_wildlife_services__hero_1 } from "../../components/generated-assets";

export default function ServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="relative isolate w-full overflow-hidden bg-[var(--color-background,#f7f5ef)]"
    >
      {/* Hero background photo layer */}
      <div className="absolute inset-0 -z-10">
        <GeneratedImage_a53_pest_and_wildlife_services__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Directional left-edge gradient scrim: solid warm canvas fading partway across, keeping the porch subject clear on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(247,245,239,0.97) 0%, rgba(247,245,239,0.94) 30%, rgba(247,245,239,0.72) 46%, rgba(247,245,239,0) 68%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,245,239,0) 0%, rgba(247,245,239,0.55) 100%)",
          }}
        />
      </div>

      <div className="mx-auto flex w-full max-w-7xl px-6 md:px-12">
        <div className="grid w-full grid-cols-1 gap-8 py-[clamp(40px,3.75vw,72px)] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10">
          <div
            className="min-w-0"
            style={{ minHeight: "calc(100svh - var(--site-header-height, 72px))" }}
          >
            <div className="flex h-full flex-col justify-center py-10 lg:py-0">
              <p className="font-body text-sm font-semibold uppercase tracking-wide text-[#2a7a72]">
                Residential Pest Control
              </p>
              <h1 className="mt-4 max-w-[16ch] font-heading font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-tight text-[#1e2a28]">
                Pest Help for Your Home
              </h1>
              <p className="mt-5 max-w-[42ch] font-body text-lg font-normal leading-relaxed text-[#1e2a28]/80">
                Licensed pest and wildlife services for Lowcountry homes.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  data-open-quote="Pest Control Inspection"
                  data-quote-mode="book"
                  data-track-label="hero_book_inspection"
                  className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary,#2a7a72)] px-6 py-3 font-body text-base font-semibold text-[var(--primary-foreground,#ffffff)] transition-colors duration-200 hover:bg-[#23655e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
                >
                  Book an Inspection
                </button>
                <Link
                  href="/contact"
                  data-track-label="hero_contact_fallback"
                  className="font-body text-base font-semibold text-[#2a7a72] underline-offset-4 transition-colors duration-200 hover:text-[#23655e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
                >
                  Or send us a message
                </Link>
              </div>
            </div>
          </div>
          {/* Right cell intentionally open: the photographic subject occupies this side of the background layer */}
          <div aria-hidden="true" className="hidden min-w-0 lg:block" />
        </div>
      </div>
    </section>
  );
}
