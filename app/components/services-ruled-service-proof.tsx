import Link from "next/link";

const serviceAreas = [
  { label: "Charleston, SC", href: "/service-areas/charleston-sc" },
  { label: "Mount Pleasant, SC", href: "/service-areas/mount-pleasant-sc" },
  { label: "Summerville, SC", href: "/service-areas/summerville-sc" },
  { label: "James Island, SC", href: "/service-areas/james-island-sc" },
];

export default function ServicesRuledServiceProof() {
  return (
    <section
      data-analytics-section="services-ruled-service-proof"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 border-y border-[#d8ded8] py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center">
          <div className="min-w-0">
            <p className="font-body text-sm font-semibold text-[#2a7a72]">
              Licensed &amp; Local
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold leading-tight text-[#1e2a28]">
              Licensed Pest Control in the Lowcountry
            </h2>
            <Link
              href="/service-areas"
              data-track-label="proof_view_service_areas"
              className="mt-4 inline-flex items-center gap-1.5 font-body text-base font-semibold text-[#2a7a72] underline underline-offset-4 transition-colors hover:text-[#1e5a54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <ul className="flex min-w-0 flex-wrap items-center gap-x-8 gap-y-4">
            {serviceAreas.map((area) => (
              <li key={area.label} className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#2a7a72]"
                />
                <Link
                  href={area.href}
                  data-track-action="service_area_click"
                  data-track-label={`area_${area.label
                    .toLowerCase()
                    .replace(/[^a-z]+/g, "-")
                    .replace(/^-|-$/g, "")}`}
                  className="font-body text-base font-normal leading-relaxed text-[#1e2a28] underline-offset-4 transition-colors hover:text-[#2a7a72] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
                >
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
