import Link from "next/link";

const proofPoints = [
  {
    title: "Licensed residential pest control",
    body: "Trained, licensed technicians treating homes across the Lowcountry.",
  },
  {
    title: "4 Lowcountry service areas",
    body: "Charleston, Mount Pleasant, Summerville, and James Island.",
  },
  {
    title: "5 residential services",
    body: "Termites, mosquitoes, rodents, bed bugs, and wildlife removal.",
  },
];

const cities = [
  { label: "Charleston, SC", href: "/service-areas/charleston-sc" },
  { label: "Mount Pleasant, SC", href: "/service-areas/mount-pleasant-sc" },
  { label: "Summerville, SC", href: "/service-areas/summerville-sc" },
  { label: "James Island, SC", href: "/service-areas/james-island-sc" },
];

export default function AboutRuledTrustBand() {
  return (
    <section
      data-analytics-section="about-ruled-trust-band"
      className="wlr-bg-editorial-rules w-full bg-[var(--accent)] text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold" style={{ color: "#ffffff" }}>Local coverage</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
            Serving Lowcountry Homes
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: "#ffffff" }}>
            Charleston, SC · Mount Pleasant, SC · Summerville, SC · James Island, SC
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {proofPoints.map((point) => (
            <li
              key={point.title}
              className="min-w-0 border-t border-white/25 pt-5"
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-white"
                />
                <h3 className="text-base font-semibold text-white">{point.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "#ffffff" }}>{point.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/25 pt-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {cities.map((city) => (
              <li key={city.href}>
                <Link
                  href={city.href}
                  data-track-action="service_area_click"
                  data-track-label={`area_${city.href.split("/").pop()}`}
                  className="text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {city.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/service-areas"
            data-track-label="about_view_service_areas"
            className="inline-flex w-fit items-center gap-2 rounded-[8px] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
