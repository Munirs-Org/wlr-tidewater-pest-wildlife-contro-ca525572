import Link from "next/link";

const serviceAreas = [
  { name: "Charleston, SC", href: "/service-areas/charleston-sc" },
  { name: "Mount Pleasant, SC", href: "/service-areas/mount-pleasant-sc" },
  { name: "Summerville, SC", href: "/service-areas/summerville-sc" },
  { name: "James Island, SC", href: "/service-areas/james-island-sc" },
];

export default function HomeServiceAreaStrip() {
  return (
    <section
      data-analytics-section="home-service-areas"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 border-y border-[#d8ded8] py-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
          <h2 className="font-jakarta text-xl font-bold tracking-tight text-[#1e2a28]">
            Where we make house calls
          </h2>

          <ul className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
            {serviceAreas.map((area, index) => (
              <li key={area.href} className="flex min-w-0 items-center gap-3">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-4 w-px bg-[#d8ded8]"
                  />
                )}
                <Link
                  href={area.href}
                  data-track-action="service_area_click"
                  data-track-label={`area_${area.href.split("/").pop()}`}
                  className="font-inter text-base font-normal text-[#1e2a28] underline decoration-[#d8ded8] underline-offset-4 transition-colors hover:text-[#2a7a72] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffffff] rounded-sm"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="md:justify-self-end">
            <Link
              href="/service-areas"
              data-track-label="home_service_areas"
              className="inline-flex items-center gap-1.5 rounded-sm font-inter text-base font-medium text-[#2a7a72] underline underline-offset-4 transition-colors hover:text-[#1e2a28] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffffff] px-1 py-1"
            >
              View service areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
