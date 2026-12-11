"use client";

export default function HomeBookingCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

  return (
    <section
      data-analytics-section="home-booking-cta"
      className="w-full bg-[var(--color-surface-alt,#eef2ef)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,3fr)_auto] md:gap-8">
          <div className="min-w-0">
            <p className="font-inter text-sm font-medium text-[#2a7a72]">
              Book an inspection
            </p>
            <h2 className="mt-2 font-jakarta text-3xl font-bold tracking-tight text-[#1e2a28] md:text-4xl">
              Let’s take a look
            </h2>
            <p className="mt-3 max-w-prose font-inter text-base font-normal leading-relaxed text-[#1e2a28]">
              Tell us what you’ve noticed and request an inspection for your
              home.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              aria-haspopup="dialog"
              data-track-label="home_booking_cta_book_inspection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary,#2a7a72)] px-6 py-3 font-inter text-base font-medium text-[var(--color-primary-foreground,#ffffff)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef2ef]"
            >
              Book an Inspection
            </button>
            <a
              href="/contact"
              data-track-label="home_booking_cta_contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[#d8ded8] bg-[#ffffff] px-6 py-3 font-inter text-base font-medium text-[#1e2a28] transition-opacity duration-200 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef2ef]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
