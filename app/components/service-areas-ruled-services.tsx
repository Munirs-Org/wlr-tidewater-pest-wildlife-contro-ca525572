import Link from "next/link";

const services = [
  {
    name: "Termite Inspections",
    href: "/services/termite-inspections",
    description:
      "A close look at crawl spaces, foundations, and wood framing for termite activity and conditions that invite it.",
  },
  {
    name: "Mosquito Control",
    href: "/services/mosquito-control",
    description:
      "Seasonal treatments for yards, standing water, and shaded resting spots so evenings outside stay comfortable.",
  },
  {
    name: "Rodent Exclusion",
    href: "/services/rodent-exclusion",
    description:
      "Sealing entry points and addressing attractants to keep rats and mice out of attics, walls, and kitchens.",
  },
  {
    name: "Bed Bug Treatment",
    href: "/services/bed-bug-treatment",
    description:
      "Targeted treatment plans for bedrooms and furniture, with clear preparation steps before we arrive.",
  },
  {
    name: "Wildlife Removal",
    href: "/services/wildlife-removal",
    description:
      "Humane removal and exclusion for raccoons, squirrels, and other wildlife that find their way indoors.",
  },
];

export default function ServiceAreasRuledServices() {
  return (
    <section
      id="service-options"
      aria-labelledby="service-options-heading"
      className="wlr-bg-editorial-rules bg-[#eef2ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-12">
          <div className="min-w-0">
            <p className="font-inter text-sm font-semibold text-[#2a7a72]">
              Residential Services
            </p>
            <h2
              id="service-options-heading"
              className="font-jakarta mt-2 text-2xl font-bold leading-tight text-[#1e2a28] md:text-4xl"
            >
              What&rsquo;s Available at Your Address?
            </h2>
            <p className="font-inter mt-4 text-base font-normal leading-relaxed text-[#1e2a28]/80">
              Tidewater provides licensed residential pest control. Share your
              address and what you&rsquo;ve noticed so we can discuss the right
              service.
            </p>
            <Link
              href="/services"
              data-track-label="service_options_view_services"
              className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#2a7a72] px-5 py-3 font-inter text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-150 hover:bg-[#23655e] focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef2ef] relative z-10"
            >
              View Pest and Wildlife Services
            </Link>
          </div>

          <ul className="min-w-0 divide-y divide-[#d8ded8]">
            {services.map((service) => (
              <li key={service.name} className="py-5 first:pt-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2a7a72]"
                  />
                  <div className="min-w-0">
                    <h3 className="font-jakarta text-lg font-semibold text-[#1e2a28]">
                      <Link
                        href={service.href}
                        data-track-action="service_click"
                        data-track-label={`service_${service.href.split("/").pop()}`}
                        className="after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef2ef]"
                      >
                        {service.name}
                      </Link>
                    </h3>
                    <p className="font-inter mt-1 text-base font-normal leading-relaxed text-[#1e2a28]/75">
                      {service.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
