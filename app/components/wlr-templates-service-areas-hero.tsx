import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-full max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 content-start gap-5">
          <div className="max-w-xl min-w-0">
            <p className="font-sans text-sm font-medium text-[#2a7a72]">
              Tidewater Pest &amp; Wildlife Control
            </p>
            <h1 className="mt-3 font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-balance text-[#1e2a28]">
              Pest Control in {"{{city}}"}
            </h1>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-[#1e2a28]/80">
              Licensed residential pest and wildlife control for Lowcountry
              homes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Residential Pest Control"
                data-quote-mode="book"
                data-track-label="hero_request_consultation"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#2a7a72] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#23655e] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef] focus-visible:outline-none"
              >
                Book a Free Inspection
              </button>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#1e2a28] underline-offset-4 transition-colors duration-200 hover:text-[#2a7a72] hover:underline focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef] focus-visible:outline-none rounded-[6px]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
