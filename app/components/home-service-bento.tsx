import Link from "next/link";
import {
  GeneratedImage_a53_home__product_grid_1,
  GeneratedImage_a53_home__product_grid_2,
  GeneratedImage_a53_home__product_grid_3,
  GeneratedImage_a53_home__product_grid_4,
  GeneratedImage_a53_home__product_grid_5,
  GeneratedImage_a53_home_service_bento,
} from "../../components/generated-assets";

const services = [
  {
    title: "Termite Inspections",
    blurb:
      "Thorough checks for subterranean termite activity and mud tubes around your foundation and crawlspace.",
    href: "/services/termite-inspections",
    anchor: "termite-inspections",
    Image: GeneratedImage_a53_home__product_grid_1,
    alt: "Subterranean termite mud tubes climbing a shaded residential foundation",
    span: "md:col-span-3",
  },
  {
    title: "Mosquito Control",
    blurb:
      "Seasonal treatments that cut mosquito pressure in shaded yards, gardens, and outdoor living spaces.",
    href: "/services/mosquito-control",
    anchor: "mosquito-control",
    Image: GeneratedImage_a53_home__product_grid_2,
    alt: "Mosquito resting on a leaf in a shaded residential yard with garden context",
    span: "md:col-span-3",
  },
  {
    title: "Rodent Exclusion",
    blurb:
      "Sealing the gaps rodents use to enter, then clearing the activity they leave behind.",
    href: "/services/rodent-exclusion",
    anchor: "rodent-exclusion",
    Image: GeneratedImage_a53_home__product_grid_3,
    alt: "House mouse near a gap beneath a residential utility door",
    span: "md:col-span-2",
  },
  {
    title: "Bed Bug Treatment",
    blurb:
      "Targeted treatment plans for bedrooms and furniture, with clear prep and follow-up steps.",
    href: "/services/bed-bug-treatment",
    anchor: "bed-bug-treatment",
    Image: GeneratedImage_a53_home__product_grid_4,
    alt: "Mattress piping with small dark spots consistent with bed bug activity in a bedroom",
    span: "md:col-span-2",
  },
  {
    title: "Wildlife Removal",
    blurb:
      "Humane removal and entry repair for raccoons, squirrels, and other wildlife in Lowcountry homes.",
    href: "/services/wildlife-removal",
    anchor: "wildlife-removal",
    Image: GeneratedImage_a53_home__product_grid_5,
    alt: "Loose soffit panel leaving a plausible wildlife entry gap on a Lowcountry home",
    span: "md:col-span-2",
  },
];

export default function HomeServiceBento() {
  return (
    <section
      id="home-services"
      aria-labelledby="home-services-heading"
      className="wlr-bg-editorial-rules w-full bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-inter text-sm font-medium text-[#2a7a72]">
            Residential services
          </p>
          <h2
            id="home-services-heading"
            className="mt-2 font-jakarta text-3xl font-bold leading-tight tracking-tight text-[#1e2a28] md:text-4xl"
          >
            Explore Residential Pest Control in Charleston
          </h2>
          <p className="mt-3 font-inter text-base font-normal leading-relaxed text-[#1e2a28]/80">
            Start with what you&rsquo;ve noticed around your home.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-6">
          {services.map(({ title, blurb, href, anchor, Image, alt, span }) => (
            <Link
              key={anchor}
              href={href}
              data-track-action="service_click"
              data-track-label={`service_${anchor}`}
              className={`group relative block overflow-hidden rounded-xl border border-[#d8ded8] bg-white transition-opacity duration-200 focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${span}`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#eef2ef]">
                <Image
                  className="h-full w-full object-cover"
                  alt={alt}
                  loading="eager"
                  decoding="sync"
                />
              </div>
              <div className="p-5">
                <h3 className="font-jakarta text-lg font-bold leading-snug text-[#1e2a28] underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {title}
                </h3>
                <p className="mt-1.5 font-inter text-sm font-normal leading-relaxed text-[#1e2a28]/75">
                  {blurb}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[#d8ded8] bg-white">
          <div className="aspect-[21/9] w-full bg-[#eef2ef]">
            <GeneratedImage_a53_home_service_bento
              className="h-full w-full object-cover"
              alt="Subterranean termite mud tubes on a shaded residential foundation"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/services"
            data-track-label="home_view_all_services"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#2a7a72] px-6 py-3 font-inter text-sm font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            View all services
          </Link>
        </div>
      </div>
    </section>
  );
}
