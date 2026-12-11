import Link from "next/link";

const steps = [
  {
    title: "Tell us what you've noticed",
    body: "Share where you've seen activity or heard noises. You don't need to identify the pest; we'll figure that out during the visit.",
  },
  {
    title: "We inspect the whole home",
    body: "A licensed technician checks the attic, crawlspace, foundation line, and entry points, then walks you through what was found.",
  },
  {
    title: "You get a clear plan",
    body: "We explain the treatment or exclusion work we recommend, what it costs, and what to expect after the first visit.",
  },
];

export default function HomeInspectionWalkthrough() {
  return (
    <section
      id="home-inspection"
      aria-labelledby="home-inspection-heading"
      className="bg-background py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-12">
          <div>
            <p className="font-inter text-sm font-medium text-primary">
              The inspection
            </p>
            <h2
              id="home-inspection-heading"
              className="font-jakarta mt-3 max-w-[20ch] text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              What to expect at an inspection
            </h2>
            <p className="font-inter mt-4 max-w-[46ch] text-base font-normal leading-relaxed text-foreground/80">
              Tell us where you&rsquo;ve seen activity or heard noises. You
              don&rsquo;t need to identify the pest.
            </p>
            <Link
              href="/contact"
              data-track-label="inspection_request_visit"
              className="font-inter mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Request a visit
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <ol className="grid grid-cols-1 gap-6">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="font-jakarta mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold tabular-nums text-primary-foreground"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-jakarta text-lg font-bold tracking-tight text-foreground">
                      <span className="sr-only">
                        Step {index + 1}:{" "}
                      </span>
                      {step.title}
                    </h3>
                    <p className="font-inter mt-2 text-base font-normal leading-relaxed text-foreground/80">
                      {step.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
