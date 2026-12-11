import Link from "next/link";

export default function WlrTemplatesServiceAreasBookingCta() {
  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="service-areas-cta-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 gap-4">
          <h2
            id="service-areas-cta-heading"
            className="font-heading text-2xl font-bold tracking-tight md:text-3xl"
          >
            Need Help in Your Neighborhood?
          </h2>
          <p className="font-sans max-w-2xl text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us what&rsquo;s happening at your home and request an
            inspection. We serve Charleston, Mount Pleasant, Summerville, and
            James Island.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              data-open-quote
              data-track-label="cta_request_inspection"
              className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 font-sans text-sm font-semibold text-[var(--primary)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)] motion-reduce:transition-none"
            >
              Request an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="cta_contact_us"
              className="inline-flex items-center justify-center rounded-[8px] border border-white/60 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
