import Link from "next/link";
import { MapPin } from "lucide-react";

const cities = [
  { name: "Charleston, SC", href: "/service-areas/charleston-sc" },
  { name: "Mount Pleasant, SC", href: "/service-areas/mount-pleasant-sc" },
  { name: "Summerville, SC", href: "/service-areas/summerville-sc" },
  { name: "James Island, SC", href: "/service-areas/james-island-sc" },
];

export default function ContactServiceAreaBand() {
  return (
    <section
      id="contact-service-area"
      aria-labelledby="contact-service-area-heading"
      className="w-full bg-[var(--color-surface-alt,#eef2ef)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="contact-service-area-heading"
          className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-[var(--color-foreground,#1e2a28)]"
        >
          Check Your Service Area
        </h2>
        <p className="mt-3 max-w-[65ch] font-body text-base font-normal leading-relaxed text-[var(--color-foreground,#1e2a28)]">
          We serve homes across the Lowcountry, including these communities.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <li
              key={city.name}
              className="min-w-0 rounded-xl border border-[var(--color-border,#d8ded8)] bg-[var(--color-surface,#ffffff)] px-5 py-4"
            >
              <div className="flex items-center gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-primary,#2a7a72)]"
                />
                <span className="min-w-0 font-body text-sm font-semibold leading-snug text-[var(--color-foreground,#1e2a28)]">
                  {city.name}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="/service-areas"
            data-track-label="area_view_service_areas"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-primary,#2a7a72)] px-5 py-2.5 font-body text-sm font-semibold text-[var(--color-primary,#2a7a72)] underline-offset-4 transition-colors hover:bg-[var(--color-primary,#2a7a72)] hover:text-[var(--color-primary-foreground,#ffffff)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#2a7a72)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt,#eef2ef)] hover:underline focus-visible:underline"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
