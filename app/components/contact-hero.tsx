import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      data-analytics-section="hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#f7f5ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative">
          {/* Full-width porch backdrop */}
          <div className="relative h-[46svh] min-h-[320px] w-full overflow-hidden rounded-[14px] md:h-[52svh]">
            <GeneratedImage_a53_contact__hero_1 />
            {/* soft ink scrim anchored to the lower edge where the panel overlaps */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1e2a28]/45 to-transparent"
            />
          </div>

          {/* Opaque, softly rounded copy panel overlapping the lower edge */}
          <div className="relative z-10 -mt-16 md:-mt-24">
            <div className="grid grid-cols-1 items-end rounded-[14px] border border-[#d8ded8] bg-white p-6 shadow-sm md:p-10">
              <div className="max-w-3xl">
                <p className="font-body text-sm font-semibold text-[#2a7a72]">
                  Residential pest &amp; wildlife control
                </p>
                <h1
                  id="contact-hero-heading"
                  className="mt-3 max-w-[22ch] text-balance font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1e2a28]"
                >
                  Contact Tidewater Pest &amp; Wildlife Control
                </h1>
                <p className="mt-4 max-w-[60ch] font-body text-base font-normal leading-relaxed text-[#1e2a28] md:text-lg">
                  Tell us what you’ve noticed at home and request an inspection.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    data-open-quote="Inspection Request"
                    data-quote-mode="book"
                    data-track-label="hero_request_consultation"
                    className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] bg-[#2a7a72] px-6 py-3 font-body text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#23655e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2"
                  >
                    Book an Inspection
                  </button>
                  <a
                    href="/faq"
                    data-track-label="hero_view_faq"
                    className="inline-flex items-center gap-1.5 font-body text-base font-semibold text-[#1e2a28] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2"
                  >
                    Read the FAQ first
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
