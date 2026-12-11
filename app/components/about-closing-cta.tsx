"use client";

import Link from "next/link";

export default function AboutClosingCta() {
  return (
    <section
      id="book-inspection"
      data-analytics-section="about-closing-cta"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Show Us What You’ve Noticed
          </h2>
          <p className="max-w-[52ch] text-base font-normal leading-relaxed text-foreground/80">
            Tell us what is happening at home when you request an inspection.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-track-label="about_closing_book_inspection"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
                );
              }}
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="about_closing_contact"
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
