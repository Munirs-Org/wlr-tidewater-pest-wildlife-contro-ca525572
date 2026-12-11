"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Guide = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  body: string[];
};

const termiteGuides: Guide[] = [
  {
    slug: "how-to-choose-termite-inspections-services",
    category: "Termite Inspections",
    title: "How to Choose Termite Inspection Services",
    summary:
      "What to ask before booking, from licensing and scope to how findings get reported.",
    body: [
      "Start by confirming the inspector is licensed for wood-destroying organism work in South Carolina and that the inspection covers the full structure, not just the slab edge.",
      "Ask whether the written report includes photos, treatment recommendations, and any warranty terms. A clear report is the difference between a guess and a plan.",
      "Finally, compare scope rather than price alone: attic and crawlspace access, moisture readings, and a follow-up conversation all matter for Lowcountry homes.",
    ],
  },
  {
    slug: "termite-inspections-cost-breakdown",
    category: "Termite Inspections",
    title: "Termite Inspection Cost Breakdown",
    summary:
      "The factors that shape inspection pricing and what typically drives treatment quotes.",
    body: [
      "Inspection pricing usually reflects home size, crawlspace and attic accessibility, and whether the visit includes a formal wood-destroying organism report.",
      "Treatment quotes vary with the termite species, treatment method, and the amount of exposed soil or framing that needs coverage.",
      "Ask for the quote in writing with the treatment method, coverage area, and warranty spelled out before you commit.",
    ],
  },
];

const mosquitoGuides: Guide[] = [
  {
    slug: "termite-inspections-vs-mosquito-control",
    category: "Mosquito Control",
    title: "Termite Inspections vs Mosquito Control",
    summary:
      "Two different problems, two different schedules. Here is how to tell which your home needs first.",
    body: [
      "Termite inspections protect the structure itself and are about hidden damage, so they are periodic and evidence-driven.",
      "Mosquito control is seasonal and habitat-driven: standing water, shaded resting spots, and yard use patterns shape the plan.",
      "Many Lowcountry homes benefit from both, sequenced so a structural inspection happens before the heavy mosquito months begin.",
    ],
  },
];

const wildlifeGuides: Guide[] = [
  {
    slug: "5-signs-you-need-rodent-exclusion",
    category: "Rodents",
    title: "5 Signs You Need Rodent Exclusion",
    summary:
      "Droppings, gnaw marks, and the other clues that point to entry points worth sealing.",
    body: [
      "Look for droppings along walls, gnaw marks on trim or wiring, and greasy rub marks along baseboards where rodents travel.",
      "Scratching sounds at night and shredded nesting material in quiet corners are strong signs of an active interior.",
      "Exclusion works because it closes the entry points rather than only treating the animals already inside.",
    ],
  },
  {
    slug: "how-to-prepare-for-termite-inspections",
    category: "Bed Bugs & Wildlife",
    title: "How to Prepare for a Termite Inspection",
    summary:
      "A short checklist that makes the visit faster and the findings easier to act on.",
    body: [
      "Clear access to the crawlspace door, attic hatch, and the perimeter of the foundation so the inspector can work without delays.",
      "Note any soft wood, blistered paint, or discarded wings you have noticed, and where you noticed them.",
      "Plan for about an hour, and ask for the report walkthrough before the inspector leaves.",
    ],
  },
];

function GuideCard({
  guide,
  onOpen,
  className = "",
}: {
  guide: Guide;
  onOpen: (guide: Guide) => void;
  className?: string;
}) {
  return (
    <article
      data-guide-card
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#d8ded8] bg-white ${className}`}
    >
      <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#eef2ef] via-[#d8ded8] to-[#c9d3cc]" />
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-1.5 inline-flex max-w-full items-center rounded-md bg-[#eef2ef] px-2.5 py-1 font-inter text-xs font-semibold text-[#2a7a72]">
          <span className="truncate">{guide.category}</span>
        </span>
        <h4 className="font-jakarta text-lg font-bold leading-snug text-[#1e2a28]">
          {guide.title}
        </h4>
        <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-[#1e2a28]/75">
          {guide.summary}
        </p>
        <button
          type="button"
          onClick={() => onOpen(guide)}
          className="mt-4 inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#2a7a72] px-4 py-2.5 font-inter text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#23655e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          Read: {guide.title}
        </button>
        <details className="mt-3 border-t border-[#d8ded8] pt-3">
          <summary className="cursor-pointer font-inter text-xs font-semibold text-[#2a7a72]">
            Read without JavaScript
          </summary>
          <div className="mt-2 space-y-2">
            {guide.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="font-inter text-sm leading-relaxed text-[#1e2a28]/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

function SplitGuideCard({
  guide,
  onOpen,
}: {
  guide: Guide;
  onOpen: (guide: Guide) => void;
}) {
  return (
    <article
      data-guide-card
      className="group grid min-w-0 grid-cols-1 overflow-hidden rounded-xl border border-[#d8ded8] bg-white md:grid-cols-2"
    >
      <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#eef2ef] via-[#d8ded8] to-[#c9d3cc] md:aspect-auto md:h-full" />
      <div className="flex flex-col p-5 md:p-6">
        <span className="mb-1.5 inline-flex max-w-full items-center rounded-md bg-[#eef2ef] px-2.5 py-1 font-inter text-xs font-semibold text-[#2a7a72]">
          <span className="truncate">{guide.category}</span>
        </span>
        <h4 className="font-jakarta text-lg font-bold leading-snug text-[#1e2a28]">
          {guide.title}
        </h4>
        <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-[#1e2a28]/75">
          {guide.summary}
        </p>
        <button
          type="button"
          onClick={() => onOpen(guide)}
          className="mt-4 inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#2a7a72] px-4 py-2.5 font-inter text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#23655e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          Read: {guide.title}
        </button>
        <details className="mt-3 border-t border-[#d8ded8] pt-3">
          <summary className="cursor-pointer font-inter text-xs font-semibold text-[#2a7a72]">
            Read without JavaScript
          </summary>
          <div className="mt-2 space-y-2">
            {guide.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="font-inter text-sm leading-relaxed text-[#1e2a28]/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function BlogEditorialGuideBento() {
  const [activeGuide, setActiveGuide] = useState<Guide | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openGuide = useCallback((guide: Guide) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActiveGuide(guide);
  }, []);

  const closeGuide = useCallback(() => {
    setActiveGuide(null);
    if (triggerRef.current && typeof triggerRef.current.focus === "function") {
      triggerRef.current.focus();
    }
    triggerRef.current = null;
  }, []);

  useEffect(() => {
    if (!activeGuide) return;
    titleRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGuide();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeGuide, closeGuide]);

  return (
    <section
      id="blog-guides"
      data-analytics-section="blog_guides"
      aria-labelledby="blog-guides-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f7f5ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-inter text-xs font-semibold uppercase tracking-wide text-[#2a7a72]">
            Reading guides
          </p>
          <h2
            id="blog-guides-heading"
            className="mt-2 font-jakarta text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1e2a28]"
          >
            Explore Residential Pest Control Blog
          </h2>
          <p className="mt-3 font-inter text-base leading-relaxed text-[#1e2a28]/75">
            Start with what you’re seeing around your home.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-y-10">
          {/* Band 1: Termite Inspections (2 guides, lead tile left) */}
          <div data-guide-row className="grid grid-cols-1 gap-6 md:grid-cols-5">
            <GuideCard
              guide={termiteGuides[0]}
              onOpen={openGuide}
              className="md:col-span-3"
            />
            <GuideCard
              guide={termiteGuides[1]}
              onOpen={openGuide}
              className="md:col-span-2"
            />
          </div>

          {/* Band 2: Mosquito Control (1 split guide) */}
          <div data-guide-row className="grid grid-cols-1 gap-6">
            <SplitGuideCard guide={mosquitoGuides[0]} onOpen={openGuide} />
          </div>

          {/* Band 3: Rodents, Bed Bugs and Wildlife (2 guides, lead tile right) */}
          <div data-guide-row className="grid grid-cols-1 gap-6 md:grid-cols-5">
            <GuideCard
              guide={wildlifeGuides[0]}
              onOpen={openGuide}
              className="md:col-span-2"
            />
            <GuideCard
              guide={wildlifeGuides[1]}
              onOpen={openGuide}
              className="md:col-span-3"
            />
          </div>
        </div>
      </div>

      {activeGuide ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2a28]/60 p-4"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeGuide();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-dialog-title"
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#d8ded8] bg-white p-6 shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex max-w-full items-center rounded-md bg-[#eef2ef] px-2.5 py-1 font-inter text-xs font-semibold text-[#2a7a72]">
                <span className="truncate">{activeGuide.category}</span>
              </span>
              <button
                type="button"
                onClick={closeGuide}
                aria-label="Close guide"
                className="shrink-0 rounded-md p-1.5 font-inter text-sm font-semibold text-[#1e2a28] transition-colors hover:bg-[#eef2ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72]"
              >
                Close
              </button>
            </div>
            <h3
              id="guide-dialog-title"
              tabIndex={-1}
              className="mt-3 font-jakarta text-xl font-bold leading-snug text-[#1e2a28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72]"
            >
              {activeGuide.title}
            </h3>
            <div className="mt-4 space-y-3">
              {activeGuide.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="font-inter text-base leading-relaxed text-[#1e2a28]/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
