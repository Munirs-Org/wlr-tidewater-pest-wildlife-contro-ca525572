import Link from "next/link";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="services-hero-heading"
      className="wlr-bg-grid bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.75vw,72px)]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-8 lg:gap-12 min-h-[calc(100svh-var(--site-header-height))]">
          {/* Left column: copy + booking controls */}
          <div className="min-w-0 flex flex-col justify-center">
            <p className="font-sans font-semibold text-sm uppercase tracking-wide text-primary">
              Licensed residential pest control
            </p>
            <h1
              id="services-hero-heading"
              className="mt-4 font-display font-bold text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-tight text-balance text-foreground"
            >
              Termite Inspections
            </h1>
            <p className="mt-5 max-w-[46ch] font-sans font-normal text-lg leading-relaxed text-foreground/80">
              Find out whether signs around your Lowcountry home point to
              termites and what to do next.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Termite Inspections"
                data-quote-mode="book"
                aria-haspopup="dialog"
                data-track-label="hero_book_inspection"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-sans font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book an Inspection
              </button>
              <Link
                href="/services"
                data-track-label="hero_explore_services"
                className="inline-flex items-center justify-center rounded-[8px] border border-border bg-background px-6 py-3 font-sans font-semibold text-foreground transition-colors duration-200 hover:bg-surface-alt focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore all services
              </Link>
            </div>
          </div>

          {/* Right bay: decorative architectural grid, CSS only, no image */}
          <div
            aria-hidden="true"
            className="relative hidden lg:block h-full min-h-[420px] overflow-hidden rounded-[14px] border border-border bg-surface"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(30,42,40,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,42,40,0.06) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="absolute left-10 top-10 bottom-10 w-px bg-border" />
            <div className="absolute right-10 top-10 bottom-10 w-px bg-border" />
            <div className="absolute left-10 right-10 top-10 h-px bg-border" />
            <div className="absolute left-10 right-10 bottom-10 h-px bg-border" />
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/30" />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
