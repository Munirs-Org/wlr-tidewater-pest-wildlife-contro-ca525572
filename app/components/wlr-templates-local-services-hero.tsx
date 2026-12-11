import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Licensed residential pest control",
  "Serving Charleston and nearby Lowcountry communities",
];

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background text-foreground"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          {/* Headline spans both desktop columns */}
          <div className="min-w-0 lg:col-span-2">
            <p className="font-sans text-sm font-semibold text-primary">
              Tidewater Pest &amp; Wildlife Control
            </p>
            <h1 className="mt-3 font-heading text-[clamp(2.25rem,5.5vw,5rem)] font-bold leading-[1.05] tracking-tight text-balance text-foreground">
              Termite Inspections in Charleston
            </h1>
          </div>

          {/* Supporting copy + booking (left) */}
          <div className="min-w-0">
            <p className="max-w-[42ch] font-sans text-lg leading-relaxed text-foreground/80">
              Ask a licensed pest control team to check your Charleston home
              for signs of termite activity.
            </p>
            <ul className="mt-6 space-y-2.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span className="font-sans text-sm font-medium text-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Termite Inspections"
                data-quote-mode="book"
                data-track-label="hero_book_inspection"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#23655e] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book an Inspection
              </button>
              <Link
                href="/contact"
                data-track-label="hero_contact"
                className="font-sans text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Or send us a message
              </Link>
            </div>
          </div>

          {/* Warm ruled service-area panel (right) */}
          <div className="min-w-0">
            <div className="aspect-video w-full rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)] p-6 md:p-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-primary">
                Service Area
              </p>
              <p className="mt-2 font-heading text-xl font-bold leading-snug text-foreground md:text-2xl">
                Inspections across the Lowcountry
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {[
                  { label: "Charleston, SC", href: "/service-areas/charleston-sc" },
                  { label: "Mount Pleasant, SC", href: "/service-areas/mount-pleasant-sc" },
                  { label: "Summerville, SC", href: "/service-areas/summerville-sc" },
                  { label: "James Island, SC", href: "/service-areas/james-island-sc" },
                ].map((area) => (
                  <li key={area.label} className="flex items-center gap-2">
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-primary"
                    />
                    <Link
                      href={area.href}
                      data-track-action="service_area_click"
                      data-track-label={`area_${area.label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")}`}
                      className="font-sans text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[var(--border)] pt-4 font-sans text-sm leading-relaxed text-foreground/70">
                Not sure if you are in range? Send your address and we will
                confirm coverage before your visit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
