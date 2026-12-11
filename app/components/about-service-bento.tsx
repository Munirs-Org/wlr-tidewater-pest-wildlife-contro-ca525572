import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

type Service = {
  name: string;
  href: string;
  blurb: string;
  points: string[];
};

const services: Service[] = [
  {
    name: "Termite Inspections",
    href: "/services/termite-inspections",
    blurb:
      "Thorough checks of crawl spaces, foundations, and framing for termite activity and the moisture conditions that invite it.",
    points: ["Crawl space and foundation review", "Moisture and wood-to-ground checks"],
  },
  {
    name: "Mosquito Control",
    href: "/services/mosquito-control",
    blurb:
      "Seasonal treatments that target breeding and resting sites around yards, so porches and patios stay usable.",
    points: ["Breeding site reduction", "Barrier treatments for yards"],
  },
  {
    name: "Rodent Exclusion",
    href: "/services/rodent-exclusion",
    blurb:
      "Sealing the gaps rodents use to enter, then removing the activity already inside attics and wall voids.",
    points: ["Entry point sealing", "Attic and crawlspace cleanup"],
  },
  {
    name: "Bed Bug Treatment",
    href: "/services/bed-bug-treatment",
    blurb:
      "Targeted treatment plans for bedrooms and furniture, with clear preparation steps and follow-up visits.",
    points: ["Room-by-room treatment", "Follow-up verification visits"],
  },
  {
    name: "Wildlife Removal",
    href: "/services/wildlife-removal",
    blurb:
      "Humane removal of raccoons, squirrels, and other wildlife from attics and chimneys, followed by exclusion work.",
    points: ["Humane trapping and removal", "Chimney and vent exclusion"],
  },
];

export default function AboutServiceBento() {
  return (
    <section
      id="our-work"
      aria-labelledby="our-work-heading"
      className="w-full bg-[#f7f5ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2a7a72]">Our services</p>
          <h2
            id="our-work-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#1e2a28] md:text-3xl"
          >
            About Tidewater Pest &amp; Wildlife Control
          </h2>
          <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-[#1e2a28]/80">
            We provide five licensed residential pest and wildlife services for
            homes across the Lowcountry. Every visit starts with an inspection,
            so the plan fits your home rather than a preset package.
          </p>
          <Link
            href="/services"
            data-track-label="service_view_all"
            className="mt-5 inline-flex items-center gap-2 rounded-[8px] border border-[#d8ded8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1e2a28] transition-colors hover:border-[#2a7a72] hover:text-[#2a7a72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef]"
          >
            View Pest &amp; Wildlife Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6 md:[&>*:nth-child(-n+2)]:col-span-3 md:[&>*:nth-child(n+3)]:col-span-2">
          {services.map((service) => (
            <article
              key={service.name}
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#d8ded8] bg-white"
            >
              <div className="flex h-32 w-full items-center justify-center bg-[#eef2ef]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2a7a72]">
                  <ShieldCheck className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold tracking-tight text-[#1e2a28]">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1e2a28]/75">
                  {service.blurb}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-[#1e2a28]/80"
                    >
                      <span
                        className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#2a7a72]"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 pt-1">
                  <Link
                    href={service.href}
                    data-track-action="service_click"
                    data-track-label={`service_${service.href.split("/").pop()}`}
                    className="inline-flex flex-1 min-w-[110px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[#d8ded8] bg-white px-4 py-2 text-sm font-semibold text-[#1e2a28] transition-colors hover:border-[#2a7a72] hover:text-[#2a7a72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
