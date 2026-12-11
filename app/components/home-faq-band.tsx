import Link from "next/link";

const faqs = [
  {
    question: "What happens during the first visit?",
    answer:
      "A licensed technician walks the exterior and interior, identifies the pest or wildlife activity, and explains what treatment or exclusion work your home needs before anything begins.",
  },
  {
    question: "Do I need to leave my home?",
    answer:
      "Most residential treatments let you stay home. If a service does require time away, such as certain bed bug treatments, we tell you clearly when scheduling so you can plan ahead.",
  },
  {
    question: "How do you price the work?",
    answer:
      "Pricing is based on your home's size, the pest involved, and the scope of treatment or exclusion. You get a written estimate after the inspection, with no obligation to book.",
  },
];

export default function HomeFaqBand() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      data-analytics-section="home-faq"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl min-w-0">
            <p className="font-inter text-sm font-medium text-white/80">
              Questions homeowners ask us
            </p>
            <h2
              id="home-faq-heading"
              className="mt-2 font-jakarta text-3xl font-bold tracking-tight text-white"
            >
              Before you book
            </h2>
          </div>
          <Link
            href="/faq"
            data-track-label="home_faq_read_more"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-white px-5 py-2.5 font-inter text-sm font-medium text-[var(--primary)] transition-colors duration-150 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Read more FAQs
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className={
                "min-w-0 md:px-0 " +
                (i > 0 ? "md:border-l md:border-white/20 md:pl-8" : "")
              }
            >
              <h3 className="font-jakarta text-lg font-bold text-white">
                {faq.question}
              </h3>
              <p className="mt-3 font-inter text-base font-normal leading-relaxed text-white/85">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
