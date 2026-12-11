import { Droplets, DoorOpen, Bug, Ear } from "lucide-react";

const items = [
  {
    icon: Droplets,
    title: "Moisture near foundations",
    note: "Standing water, damp crawl spaces, and leaky spigots attract termites and mosquitoes.",
  },
  {
    icon: DoorOpen,
    title: "Entry gaps and damaged screens",
    note: "Check door sweeps, vent covers, and window screens for openings rodents can use.",
  },
  {
    icon: Bug,
    title: "Signs of nests or burrows",
    note: "Shredded insulation, mud tubes, or fresh digging along the foundation are worth flagging.",
  },
  {
    icon: Ear,
    title: "Recent sightings, sounds, or damage",
    note: "Note where you first saw activity and when. Take photos only if you can do so safely.",
  },
];

export default function BlogSplitInspectionChecklist() {
  return (
    <section
      id="inspection-notes"
      aria-labelledby="inspection-notes-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,72px)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 md:px-12">
        <div>
          <p className="font-inter text-sm font-semibold text-[var(--color-primary)]">
            Inspection prep
          </p>
          <h2
            id="inspection-notes-heading"
            className="mt-2 font-jakarta text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-tight"
          >
            What to Note Before an Inspection
          </h2>
          <p className="mt-4 max-w-[65ch] font-inter text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
            A few simple observations before we arrive help our technicians
            work faster and target the right areas of your home on the first
            visit.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 border-b border-[var(--color-border)] pb-6 last:border-b-0 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
              >
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <h3 className="font-jakarta text-base font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 font-inter text-sm font-normal leading-relaxed text-[var(--color-foreground)]/75">
                  {item.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
