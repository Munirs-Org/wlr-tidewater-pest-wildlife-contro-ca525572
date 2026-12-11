import Link from "next/link";

export default function WlrTemplatesServicesCta() {
  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="services-cta-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 items-center gap-8 text-center">
          <div className="min-w-0">
            <h2
              id="services-cta-heading"
              className="font-display text-3xl font-bold tracking-tight"
            >
              Concerned about termites?
            </h2>
            <p className="mt-3 font-sans text-base font-normal leading-relaxed text-white/90">
              Request an inspection and tell us what you&rsquo;re seeing around
              your home.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              data-open-quote
              data-track-label="cta_book_inspection"
              className="inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-[8px] border border-white/40 bg-white px-6 py-3 font-sans text-sm font-semibold text-[var(--primary)] transition-opacity duration-150 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="cta_contact"
              className="inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-[8px] px-6 py-3 font-sans text-sm font-semibold text-white underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact us instead
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
