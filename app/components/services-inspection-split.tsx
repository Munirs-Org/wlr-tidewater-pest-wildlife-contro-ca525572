import { CheckCircle2 } from "lucide-react";

const checklist = [
  {
    title: "Exterior gaps and entry points",
    body: "We walk the perimeter looking for openings pests use to get inside.",
  },
  {
    title: "Roofline and foundation conditions",
    body: "We check eaves, soffits, and the foundation line for damage or access.",
  },
  {
    title: "Signs of activity indoors",
    body: "We look for droppings, nesting material, and other evidence in key rooms.",
  },
  {
    title: "Yard conditions around the home",
    body: "We note moisture, vegetation, and debris that attract pests near the house.",
  },
];

export default function ServicesInspectionSplit() {
  return (
    <section
      data-analytics-section="services-inspection-split"
      className="w-full bg-[#eef2ef] py-[clamp(40px,3.75vw,72px)] text-[#1e2a28]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start md:gap-8 lg:gap-12">
          <div>
            <p className="font-body text-sm font-semibold text-[#2a7a72]">
              Inspection walkthrough
            </p>
            <h2 className="mt-2 font-heading font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">
              What We Look At During an Inspection
            </h2>
            <p className="mt-4 font-body text-base font-normal leading-relaxed text-[#1e2a28]/80">
              What we check depends on where you&rsquo;ve noticed activity and
              the type of pest you suspect.
            </p>
          </div>

          <ol className="rounded-xl border border-[#d8ded8] bg-white p-6 md:p-8">
            {checklist.map((item, i) => (
              <li
                key={item.title}
                className={
                  i < checklist.length - 1
                    ? "flex min-w-0 gap-4 border-b border-[#d8ded8] pb-5"
                    : "flex min-w-0 gap-4"
                }
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2a7a72]"
                />
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#1e2a28]/75">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
