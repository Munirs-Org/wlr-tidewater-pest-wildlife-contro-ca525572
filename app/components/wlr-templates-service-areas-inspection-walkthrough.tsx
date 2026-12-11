import Link from "next/link";

const steps = [
  {
    title: "Tell us what you noticed and where.",
    body: "Share the rooms, crawl spaces, or exterior areas where you have seen activity so we know where to focus.",
  },
  {
    title: "Ask which areas of your home may need inspection.",
    body: "We will walk you through the parts of a Lowcountry home that commonly need a closer look, from the foundation line to the attic.",
  },
  {
    title: "Discuss treatment, exclusion, or removal based on the findings.",
    body: "Once we understand the situation, we can talk through the right approach for your home, whether that is treatment, exclusion work, or wildlife removal.",
  },
];

export default function WlrTemplatesServiceAreasInspectionWalkthrough() {
  return (
    <section
      data-analytics-section="inspection-walkthrough"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div>
            <p className="font-sans text-sm font-medium text-[var(--color-primary)]">
              Licensed Residential Pest Control
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight md:text-3xl">
              Start With an Inspection
            </h2>
            <p className="mt-3 max-w-[45ch] font-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
              Not sure what you&rsquo;re seeing? Tell us what you&rsquo;ve noticed so we can discuss the right next step.
            </p>
            <Link
              href="/contact"
              data-track-label="walkthrough_request_inspection"
              className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-5 py-2.5 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              Request an Inspection
            </Link>
          </div>

          <ol className="border-t border-[var(--color-border)]">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 border-b border-[var(--color-border)] py-5 first:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-sans text-sm font-semibold tabular-nums text-[var(--color-primary-foreground)]"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-semibold tracking-tight md:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-[var(--color-foreground)]/75 md:text-base">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
