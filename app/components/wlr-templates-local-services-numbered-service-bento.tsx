import type { ReactNode } from "react";

type Card = {
  number: string;
  title: string;
  body: string;
};

const cards: Card[] = [
  {
    number: "01",
    title: "Visible signs",
    body: "Mud tubes along the foundation, discarded wings near window sills, or hollow-sounding wood are all worth a closer look during a termite inspection.",
  },
  {
    number: "02",
    title: "Wood concerns",
    body: "Damaged trim, blistered paint, or changes around flooring can point to activity behind the surface that is easy to miss day to day.",
  },
  {
    number: "03",
    title: "Access questions",
    body: "Areas near the foundation or crawl space often tell us the most, so we note anything that limits a thorough check before we arrive.",
  },
];

function NumberedCard({ card, wide }: { card: Card; wide?: boolean }): ReactNode {
  return (
    <article
      className={`flex min-w-0 flex-col rounded-xl border border-[#d8ded8] bg-white p-6 md:p-8 ${
        wide ? "lg:row-span-2" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="font-sans text-sm font-semibold tabular-nums text-[#2a7a72]"
      >
        {card.number}
      </span>
      <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-[#1e2a28] md:text-2xl">
        {card.title}
      </h3>
      <p className="mt-3 font-sans text-base leading-relaxed text-[#1e2a28]/80">
        {card.body}
      </p>
    </article>
  );
}

export default function WlrTemplatesLocalServicesNumberedServiceBento() {
  return (
    <section
      id="inspection-focus"
      aria-labelledby="inspection-focus-heading"
      className="wlr-bg-editorial-rules w-full bg-[#f7f5ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="inspection-focus-heading"
            className="font-heading text-3xl font-bold tracking-tight text-[#1e2a28]"
          >
            What an Inspection Can Reveal
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-[#1e2a28]/80">
            Tell us what you have noticed so we can discuss what to check.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-2">
          <NumberedCard card={cards[0]} wide />
          <NumberedCard card={cards[1]} />
          <NumberedCard card={cards[2]} />
        </div>
      </div>
    </section>
  );
}
