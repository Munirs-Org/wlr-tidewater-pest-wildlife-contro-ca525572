import Link from "next/link";
import {
  Bug,
  ShieldCheck,
  BedDouble,
  Squirrel,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    name: "Termite Inspections",
    slug: "termite-inspections",
    description:
      "Thorough checks of crawl spaces, foundations, and framing for termite activity and moisture damage.",
    icon: Bug,
    featured: true,
  },
  {
    name: "Mosquito Control",
    slug: "mosquito-control",
    description:
      "Seasonal treatments for yards, standing water, and shaded resting areas so you can use your outdoor space again.",
    icon: ShieldCheck,
  },
  {
    name: "Rodent Exclusion",
    slug: "rodent-exclusion",
    description:
      "Sealing entry points, trapping, and cleanup to keep rats and mice out of attics and walls.",
    icon: Bug,
  },
  {
    name: "Bed Bug Treatment",
    slug: "bed-bug-treatment",
    description:
      "Targeted treatment plans for bedrooms and furniture, with clear prep and follow-up steps.",
    icon: BedDouble,
  },
  {
    name: "Wildlife Removal",
    slug: "wildlife-removal",
    description:
      "Humane removal and exclusion for raccoons, squirrels, and other wildlife in Lowcountry homes.",
    icon: Squirrel,
  },
];

export default function WlrTemplatesServiceAreasServiceBento() {
  return (
    <section
      id="area-services"
      aria-labelledby="area-services-heading"
      className="wlr-bg-editorial-rules w-full bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="area-services-heading"
            className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Residential Pest and Wildlife Services
          </h2>
          <p className="mt-3 font-sans text-sm font-normal leading-relaxed text-foreground/70">
            Licensed help for the most common pest and wildlife problems in
            Lowcountry homes, starting with a clear inspection and a plan.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.slug}
                className={`overflow-hidden rounded-xl border border-border bg-background p-6 ${
                  service.featured ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-primary"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                      {service.name}
                    </h3>
                    <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-foreground/70">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={`/services/${service.slug}`}
                    data-track-action="service_click"
                    data-track-label={`service_${service.slug}`}
                    className="inline-flex min-w-[110px] items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 py-2 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href="/services"
            data-track-label="service_bento_view_all"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-5 py-2.5 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            View All Services
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
