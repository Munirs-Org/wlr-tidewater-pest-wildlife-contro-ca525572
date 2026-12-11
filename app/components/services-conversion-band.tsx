"use client";

import Link from "next/link";

export default function ServicesConversionBand() {
  return (
    <section
      id="book-inspection"
      data-analytics-section="services-conversion-band"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
      style={{ paddingBlock: "clamp(40px, 3.75vw, 72px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-4">
          <h2 className="font-heading font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">
            Not Sure Which Service You Need?
          </h2>
          <p className="font-body text-base font-normal leading-relaxed max-w-[65ch]">
            Book an inspection to find out what&rsquo;s happening and what to do next.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              data-open-quote
              data-track-label="services_book_inspection"
              data-track-action="cta_click"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
                  );
                }
              }}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 font-body text-sm font-semibold text-[var(--primary)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="services_contact_fallback"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-white/60 px-6 py-3 font-body text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us Instead
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
