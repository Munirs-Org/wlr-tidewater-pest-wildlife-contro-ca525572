"use client";

import Link from "next/link";

const steps = [
  {
    title: "Share the address where you need service.",
    body: "We confirm coverage across our Lowcountry communities before anything else.",
  },
  {
    title: "Describe what you’ve noticed and where.",
    body: "A short note about the pest, wildlife, or damage helps us prepare the right visit.",
  },
  {
    title: "Tell us when you’d prefer a visit.",
    body: "We’ll follow up about coverage and scheduling. The visit is not confirmed until we reply.",
  },
];

function openQuote() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  }
}

export default function ServiceAreasVisitWalkthrough() {
  return (
    <section
      id="request-a-visit"
      data-analytics-section="request-a-visit"
      className="w-full bg-neutral-950 text-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          {/* Invitation first in DOM and on mobile; right column at desktop */}
          <div className="order-1 lg:order-2 min-w-0">
            <p className="font-inter text-sm font-semibold uppercase tracking-wide text-neutral-300">
              Request a Visit
            </p>
            <h2 className="mt-3 font-jakarta text-2xl font-bold leading-tight text-neutral-50 md:text-4xl">
              Request a Visit for Your Home
            </h2>
            <p className="mt-4 max-w-prose font-inter text-base font-normal leading-relaxed text-neutral-200">
              Tell us where you live and what you’ve noticed. We’ll follow up
              about coverage and scheduling.
            </p>
            <div className="mt-6 flex min-w-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={openQuote}
                data-track-label="service_areas_book_inspection"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-neutral-50 px-5 py-3 font-inter text-sm font-semibold text-neutral-950 transition-opacity duration-150 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-neutral-50 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                Book an Inspection
              </button>
              <Link
                href="/contact"
                data-track-label="service_areas_contact_tidewater"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-neutral-400 px-5 py-3 font-inter text-sm font-semibold text-neutral-50 transition-colors duration-150 hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-neutral-50 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                Contact Tidewater
              </Link>
            </div>
          </div>

          {/* Ordered walkthrough, left column at desktop */}
          <div className="order-2 lg:order-1 min-w-0">
            <ol className="space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 font-inter text-sm font-semibold tabular-nums text-neutral-50"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-jakarta text-base font-semibold leading-snug text-neutral-50">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-inter text-sm font-normal leading-relaxed text-neutral-300">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
