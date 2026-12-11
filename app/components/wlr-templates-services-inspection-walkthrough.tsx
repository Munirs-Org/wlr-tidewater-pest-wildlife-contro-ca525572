const steps = [
  {
    title: "Tell us what you noticed.",
    body: "Share where and when you saw signs.",
  },
  {
    title: "Have the area checked.",
    body: "Point out your concerns so the inspector can review accessible areas.",
  },
  {
    title: "Review next steps.",
    body: "Discuss the findings and whether follow-up is recommended.",
  },
];

export default function WlrTemplatesServicesInspectionWalkthrough() {
  return (
    <section
      id="service-walkthrough"
      aria-labelledby="service-walkthrough-heading"
      className="wlr-bg-editorial-rules bg-[#eef2ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8 md:px-12">
        <div className="min-w-0">
          <p className="font-sans text-sm font-semibold text-[#2a7a72]">
            The process
          </p>
          <h2
            id="service-walkthrough-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1e2a28] md:text-4xl"
          >
            How your inspection works
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#1e2a28]">
            Licensed residential service for Lowcountry homes.
          </p>
        </div>

        <ol className="min-w-0 divide-y divide-[#d8ded8] border-t border-[#d8ded8]">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-5 py-6">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2a7a72] font-sans text-sm font-semibold tabular-nums text-white"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-[#1e2a28]">
                  {step.title}
                </h3>
                <p className="mt-1 font-sans text-base leading-relaxed text-[#1e2a28]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
