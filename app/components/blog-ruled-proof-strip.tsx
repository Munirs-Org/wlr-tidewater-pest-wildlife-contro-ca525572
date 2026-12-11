import { ShieldCheck, MapPin, Home } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    text: "Licensed residential pest control",
  },
  {
    icon: MapPin,
    text: "Serving Charleston and nearby communities",
  },
  {
    icon: Home,
    text: "Pest control and wildlife removal for homes",
  },
];

export default function BlogRuledProofStrip() {
  return (
    <section
      aria-labelledby="blog-proof-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="blog-proof-heading" className="sr-only">
          About Tidewater
        </h2>
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-4 border border-[var(--color-border)] bg-background px-6 py-8 md:grid-cols-3 md:gap-6 md:px-10">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <li
                key={item.text}
                className={`flex min-w-0 items-start gap-3 ${
                  i > 0
                    ? "border-t border-[var(--color-border)] pt-4 md:border-t-0 md:border-l md:pl-6 md:pt-0"
                    : ""
                }`}
              >
                <span aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <p className="font-inter text-sm font-normal leading-relaxed text-[var(--color-foreground)]">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
