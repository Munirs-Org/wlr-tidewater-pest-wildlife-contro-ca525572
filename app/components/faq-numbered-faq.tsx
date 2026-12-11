import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What pests do you treat in Lowcountry homes?",
    a: "We handle the full range of residential pest problems across the Lowcountry, including termites, mosquitoes, rodents, bed bugs, and nuisance wildlife. Every visit starts with an inspection so we treat the actual source, not just the symptoms.",
  },
  {
    q: "How does the first inspection work?",
    a: "A licensed technician walks the interior and exterior of your home, checks common entry points and moisture areas, and documents anything active. You get a clear explanation of what we found and a written recommendation before any treatment begins.",
  },
  {
    q: "Are treatments safe for children and pets?",
    a: "We use products and application methods approved for residential use and apply them with your household in mind. We will tell you exactly which areas were treated and any simple steps to take before kids and pets return to those spaces.",
  },
  {
    q: "How soon can you come out?",
    a: "We schedule most inspections within a few business days, and urgent issues like active rodent or wildlife activity are prioritized. When you request a visit, we confirm a time window that works for your schedule.",
  },
  {
    q: "Which areas do you serve?",
    a: "We make house calls throughout Charleston, Mount Pleasant, Summerville, and James Island. If you are nearby but not listed, send us a note through the contact form and we will confirm whether we can reach you.",
  },
];

export default function FaqNumberedFaq() {
  return (
    <section
      data-analytics-section="faq"
      aria-labelledby="faq-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="faq-heading"
          className="font-jakarta font-bold text-2xl md:text-4xl leading-tight tracking-tight text-foreground"
        >
          Explore Residential Pest Control FAQ
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8 lg:gap-12 items-start">
          <div className="md:border-r md:border-border md:pr-8 lg:pr-12">
            <p className="font-inter font-semibold text-sm tabular-nums text-primary">
              01 &ndash; 05
            </p>
            <p className="mt-3 font-inter font-normal text-base leading-relaxed text-foreground/80">
              From identifying a pest to checking your appointment, here&rsquo;s
              what to know before you book.
            </p>
          </div>
          <div>
            <Accordion type="multiple" defaultValue={["item-0"]}>
              {faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="gap-4 py-5 text-left hover:no-underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    <span className="flex min-w-0 items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-inter font-semibold text-sm tabular-nums text-primary"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="min-w-0 font-jakarta font-semibold text-base md:text-lg leading-snug text-foreground">
                        {item.q}
                      </h3>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-0 md:pl-9">
                    <p className="max-w-prose font-inter font-normal text-base leading-relaxed text-foreground/80">
                      {item.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
