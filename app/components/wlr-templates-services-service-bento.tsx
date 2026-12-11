export default function WlrTemplatesServicesServiceBento() {
  const tiles = [
    {
      title: "Where we look",
      body: "Accessible areas where termite activity may leave visible signs.",
      span: true,
    },
    {
      title: "What to mention",
      body: "Mud tubes, discarded wings, or damaged wood.",
      span: false,
    },
    {
      title: "What you learn",
      body: "What was observed, what could not be checked, and what to consider next.",
      span: false,
    },
  ];

  return (
    <section
      id="service-overview"
      aria-labelledby="service-overview-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="service-overview-heading"
          className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          What a termite inspection covers
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
          {tiles.map((tile) => (
            <article
              key={tile.title}
              className={`min-w-0 rounded-xl border border-border bg-background p-6 ${
                tile.span ? "md:col-span-2" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="mb-3 block h-2 w-2 rounded-full bg-primary"
              />
              <h3 className="font-display text-lg font-semibold text-foreground">
                {tile.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-foreground/80">
                {tile.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
