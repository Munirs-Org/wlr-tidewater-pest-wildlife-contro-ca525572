"use client";

import Link from "next/link";

export default function FaqConversionBand() {
  return (
    <section
      data-analytics-section="faq-conversion-band"
      aria-labelledby="faq-conversion-heading"
      className="w-full bg-[var(--color-surface-alt,#eef2ef)] wlr-bg-editorial-rules py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--color-border,#d8ded8)] pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0">
            <h2
              id="faq-conversion-heading"
              className="font-jakarta font-bold text-2xl md:text-3xl leading-tight tracking-tight text-[var(--color-foreground,#1e2a28)]"
            >
              Ready to Book or Ask a Question?
            </h2>
            <p className="mt-3 max-w-xl font-inter font-normal text-base leading-relaxed text-[var(--color-foreground,#1e2a28)]">
              Request an inspection or tell us what you’ve noticed at home.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <button
              type="button"
              data-open-quote
              data-track-label="faq_book_inspection"
              data-track-action="faq_book_inspection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary,#2a7a72)] px-6 py-3 font-inter font-semibold text-base text-[var(--color-primary-foreground,#ffffff)] transition-opacity duration-150 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#2a7a72)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt,#eef2ef)]"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="faq_send_question"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--color-border,#d8ded8)] bg-[var(--color-background,#f7f5ef)] px-6 py-3 font-inter font-semibold text-base text-[var(--color-foreground,#1e2a28)] transition-colors duration-150 hover:bg-[var(--color-surface,#ffffff)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#2a7a72)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt,#eef2ef)]"
            >
              Send a Question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
