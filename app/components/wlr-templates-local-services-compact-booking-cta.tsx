"use client";

import Link from "next/link";

export default function WlrTemplatesLocalServicesCompactBookingCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="local-service-booking-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.75vw,72px)]">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="local-service-booking-heading"
            className="font-heading font-bold text-3xl tracking-tight text-balance text-[var(--primary-foreground)]"
          >
            Schedule a Termite Inspection
          </h2>
          <p className="font-sans font-normal text-base leading-relaxed max-w-xl text-[var(--primary-foreground)]">
            Tell us what you noticed and when you are available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              data-open-quote
              data-track-label="cta_book_inspection"
              onClick={openQuote}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-white px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-colors duration-150 hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="cta_contact_us"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-white/70 px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
