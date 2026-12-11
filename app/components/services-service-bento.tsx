import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesServiceBento() {
  return (
    <section
      id="service-catalog"
      aria-labelledby="service-catalog-heading"
      data-analytics-section="service-catalog"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-[#2a7a72]">
            Residential services
          </p>
          <h2
            id="service-catalog-heading"
            className="mt-2 font-heading font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-[#1e2a28]"
          >
            Explore Residential Pest Control Services
          </h2>
          <p className="mt-3 font-body text-base font-normal leading-relaxed text-[#1e2a28]/80">
            Find the service that fits what you&rsquo;re seeing at home.
          </p>
        </div>
        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
