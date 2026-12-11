import Link from "next/link";
import { Check } from "lucide-react";

const prepPoints = [
  "Note where and when you saw signs of activity.",
  "Mention any areas that are hard to access.",
  "Ask what the inspection covers before your visit.",
];

export default function WlrTemplatesLocalServicesRuledInspectionWalkthrough() {
  return (
    <section
      data-analytics-section="inspection-walkthrough"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8">
          <div className="min-w-0">
            <p className="font-sans font-semibold text-sm text-[var(--color-primary)]">
              Licensed residential pest control
            </p>
            <h2 className="mt-3 font-heading font-bold text-3xl tracking-tight text-[var(--color-foreground)]">
              Before Your Inspection
            </h2>
            <p className="mt-4 font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
              We serve homes in Charleston, Mount Pleasant, Summerville and
              James Island.
            </p>
            <Link
              href="/service-areas"
              data-track-label="walkthrough_view_service_areas"
              className="mt-6 inline-flex items-center gap-1.5 font-sans font-semibold text-base text-[var(--color-primary)] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
            <p className="font-sans font-semibold text-sm text-[var(--color-foreground)]">
              How to prepare
            </p>
            <ul className="mt-4 space-y-4">
              {prepPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10"
                  >
                    <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  </span>
                  <span className="font-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/85">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
