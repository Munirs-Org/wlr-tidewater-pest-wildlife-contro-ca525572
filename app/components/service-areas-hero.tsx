import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative overflow-hidden bg-[var(--color-background)]"
    >
      {/* Photographic hero canvas: entry weighted right, quiet left edge for copy */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Directional edge gradient: solid warm canvas on the left fading partway across */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f7f5ef_0%,#f7f5ef_38%,rgba(247,245,239,0.86)_52%,rgba(247,245,239,0.35)_70%,rgba(247,245,239,0)_88%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="font-inter text-sm font-semibold uppercase tracking-wide text-[#2a7a72]">
              Service Areas
            </p>
            <h1 className="mt-3 max-w-[16ch] font-jakarta text-[clamp(2rem,4.25vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#1e2a28]">
              Residential Pest Control Service Areas
            </h1>
            <p className="mt-5 max-w-[52ch] font-inter text-base font-normal leading-relaxed text-[#1e2a28] md:text-lg">
              Licensed pest control for homes in Charleston, Mount Pleasant,
              Summerville, and James Island.
            </p>

            <ul className="mt-6 space-y-2">
              {[
                "Charleston, SC",
                "Mount Pleasant, SC",
                "Summerville, SC",
                "James Island, SC",
              ].map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 font-inter text-sm font-semibold text-[#1e2a28]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#2a7a72]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {area}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Residential Pest Control Inspection"
                data-quote-mode="book"
                data-track-label="hero_book_inspection"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--primary)] px-6 py-3 font-inter text-sm font-semibold text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
              >
                Book an Inspection
              </button>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="inline-flex items-center gap-1.5 rounded-[8px] px-2 py-2 font-inter text-sm font-semibold text-[#1e2a28] underline-offset-4 transition-colors duration-200 hover:text-[#2a7a72] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right column stays open so the porch and walkway read cleanly */}
          <div className="hidden min-w-0 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
