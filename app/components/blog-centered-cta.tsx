"use client";

import Link from "next/link";

export default function BlogCenteredCta() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      data-analytics-section="blog-centered-cta"
      className="w-full bg-[var(--primary)] py-[clamp(40px,3.75vw,72px)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 justify-items-center gap-4 px-6 text-center">
          <h2 className="font-jakarta text-[clamp(1.5rem,4vw,3rem)] font-bold leading-tight tracking-tight text-balance text-[var(--primary-foreground)]">
            Want Us to Take a Look?
          </h2>
          <p className="font-inter max-w-[52ch] text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us what you’ve noticed and request an inspection for your
            Lowcountry home.
          </p>
          <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-track-label="blog_book_inspection"
              onClick={openQuote}
              className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-colors duration-200 hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Inspection
            </button>
            <Link
              href="/contact"
              data-track-label="blog_contact"
              className="inline-flex items-center justify-center rounded-[8px] border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
