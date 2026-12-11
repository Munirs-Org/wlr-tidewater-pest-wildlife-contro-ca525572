import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      data-analytics-section="hero"
      className="relative isolate w-full overflow-hidden bg-[#1e2a28]"
    >
      {/* Background photo layer */}
      <div className="absolute inset-0">
        <GeneratedImage_a53_home__hero_1 />
      </div>

      {/* Left-weighted scrim: fades to transparent partway across, entry stays clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1e2a28]/90 via-[#1e2a28]/55 to-transparent md:to-transparent"
        style={{ background: "linear-gradient(90deg, rgba(30,42,40,0.92) 0%, rgba(30,42,40,0.72) 32%, rgba(30,42,40,0.35) 55%, rgba(30,42,40,0) 78%)" }}
      />
      {/* Strengthened lower-left scrim on narrow widths */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 md:hidden"
        style={{ background: "linear-gradient(0deg, rgba(30,42,40,0.85) 0%, rgba(30,42,40,0) 100%)" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-full max-w-7xl items-end px-6 pb-[clamp(40px,5vw,72px)] pt-[clamp(40px,3.75vw,72px)] md:items-center md:px-12">
        <div className="grid w-full grid-cols-1 items-end gap-8 md:grid-cols-12 md:items-center">
          <div className="col-span-1 min-w-0 md:col-span-7">
            <p className="font-inter text-sm font-medium uppercase tracking-wide text-white/80">
              Tidewater Pest &amp; Wildlife Control
            </p>
            <h1 className="font-jakarta mt-4 max-w-[36rem] text-balance text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-tight tracking-tight text-white">
              Residential Pest Control in Charleston
            </h1>
            <p className="font-inter mt-5 max-w-[34ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
              You don’t need to know what’s getting in. Tell us what you’ve
              noticed around your home.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <button
                type="button"
                data-open-quote="Residential Pest Control"
                data-quote-mode="book"
                aria-haspopup="dialog"
                data-track-label="hero_request_consultation"
                className="font-inter inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a28]"
              >
                Book an Inspection
              </button>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="font-inter inline-flex items-center gap-1.5 text-base font-medium text-white underline-offset-4 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e2a28] hover:underline"
              >
                Explore services
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
