import type { ReactElement } from "react";

const keyPoints = [
  "Describe what you saw or heard.",
  "Note where and when it happened.",
  "Mention any areas that are hard to access.",
];

export default function AboutInspectionWalkthrough(): ReactElement {
  return (
    <section
      id="inspection-walkthrough"
      aria-labelledby="inspection-walkthrough-heading"
      className="w-full bg-[#eef2ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
          {/* Copy column (first in reading order on mobile) */}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#2a7a72]">
              Before we arrive
            </p>
            <h2
              id="inspection-walkthrough-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#1e2a28] md:text-3xl"
            >
              What to Share Before an Inspection
            </h2>
            <p className="mt-4 max-w-[60ch] text-base font-normal leading-relaxed text-[#1e2a28]/80">
              You do not need to identify the pest before reaching out. Start
              with what you noticed around your home.
            </p>
            <ul className="mt-6 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex min-w-0 items-start gap-3 text-base leading-relaxed text-[#1e2a28]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-[#2a7a72]"
                  />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architectural photo panel (below copy on mobile, right on desktop) */}
          <div className="relative min-w-0 overflow-hidden rounded-xl border border-[#d8ded8] bg-white">
            <div
              aria-hidden="true"
              className="relative aspect-[4/3] w-full"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, #eef2ef 0%, #d8ded8 45%, #b9c6c0 100%)",
              }}
            >
              {/* Quiet architectural framing: porch columns and eave line */}
              <div className="absolute inset-x-0 top-0 h-[14%] bg-[#1e2a28]/15" />
              <div className="absolute bottom-0 left-[12%] h-[62%] w-[7%] bg-[#1e2a28]/20" />
              <div className="absolute bottom-0 left-[46%] h-[62%] w-[7%] bg-[#1e2a28]/20" />
              <div className="absolute bottom-0 left-[80%] h-[62%] w-[7%] bg-[#1e2a28]/20" />
              <div className="absolute inset-x-0 bottom-0 h-[10%] bg-[#1e2a28]/10" />
              {/* Directional light fading from the upper left */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, rgba(247,245,239,0.85) 0%, rgba(247,245,239,0.35) 38%, rgba(247,245,239,0) 62%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
