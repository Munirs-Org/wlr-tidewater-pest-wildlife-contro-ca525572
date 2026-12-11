const facts = [
  {
    title: "Licensed residential pest control",
    body: "Trained, licensed technicians treat every home with methods suited to Lowcountry conditions.",
  },
  {
    title: "Five pest and wildlife services for homes",
    body: "Termite inspections, mosquito control, rodent exclusion, bed bug treatment, and wildlife removal.",
  },
  {
    title: "Serving Charleston, Mount Pleasant, Summerville, and James Island",
    body: "House calls across the Lowcountry, scheduled around your week.",
  },
];

export default function HomeRuledTrust() {
  return (
    <section
      data-analytics-section="home-trust"
      aria-labelledby="home-trust-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="relative">
          <h2
            id="home-trust-heading"
            className="font-jakarta text-3xl font-bold tracking-tight"
          >
            Licensed help for Lowcountry homes
          </h2>
          <div
            aria-hidden="true"
            className="mt-5 h-px w-full bg-[var(--color-border)]"
          />
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {facts.map((fact, i) => (
            <li
              key={fact.title}
              className={`min-w-0 ${
                i > 0
                  ? "border-t border-[var(--color-border)] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"
                  : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <div className="min-w-0">
                  <h3 className="font-jakarta text-lg font-bold leading-snug">
                    {fact.title}
                  </h3>
                  <p className="mt-2 font-inter text-base font-normal leading-relaxed text-[#3d4a48]">
                    {fact.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
