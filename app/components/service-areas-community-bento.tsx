import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasCommunityBento() {
  return (
    <section
      id="communities"
      aria-labelledby="communities-heading"
      data-analytics-section="service-areas-community-bento"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 max-w-2xl">
          <p className="font-inter mb-3 inline-flex rounded-full border border-[#d8ded8] bg-[#eef2ef] px-3 py-1 text-sm font-semibold text-[#1e2a28]">
            Service areas
          </p>
          <h2
            id="communities-heading"
            className="font-jakarta text-2xl font-bold leading-tight text-[#1e2a28] md:text-4xl"
          >
            Explore Residential Pest Control Service Areas
          </h2>
          <p className="font-inter mt-3 text-base font-normal leading-relaxed text-[#1e2a28]/80">
            Choose your community to ask about service at your address.
          </p>
        </div>
        <div className="min-w-0">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
