import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { Phone, ArrowRight, CheckCircle2, MapPin, ChevronRight } from "lucide-react";

export type LocalServiceData = unknown;

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const view: CptView = readCptView(data);

  const sections: CptView["sections"] = Array.isArray(view.sections) ? view.sections : [];
  const faqs: CptView["faqs"] = Array.isArray(view.faqs) ? view.faqs : [];
  const relatedLinks: CptView["relatedLinks"] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices: CptView["availableServices"] = Array.isArray(view.availableServices) ? view.availableServices : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];

  const hero = view.hero;
  const heroHeadline: string = hero?.headline && hero.headline.length > 0 ? hero.headline : view.title;
  const heroSubheadline: string = hero?.subheadline ?? "";
  const heroCtaText: string = hero?.ctaText ?? "Book a Free Inspection";
  const heroCtaLink: string = hero?.ctaLink ?? "/contact";

  const cta = view.cta;
  const showCta: boolean = Boolean(cta?.headline && cta.headline.length > 0);

  const offerings = sections.slice(0, Math.min(5, sections.length));
  const detailSections = sections.slice(offerings.length);
  const firstEyebrow: string = view.seo?.firstH2 ?? "";

  const verifiedFacts: string[] = [
    "Licensed & insured for South Carolina residential pest control",
    "Termite, mosquito, rodent, bed bug & wildlife services",
    "Serving Charleston, Mount Pleasant, Summerville & James Island",
  ];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Opening */}
      <section className="w-full border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          {firstEyebrow.length > 0 ? (
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-4">{firstEyebrow}</p>
          ) : (
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary)] mb-4">{view.category}</p>
          )}
          <h1 className="font-bold text-4xl md:text-5xl leading-tight max-w-3xl text-[var(--foreground)]">
            {heroHeadline}
          </h1>
          {heroSubheadline.length > 0 ? (
            <p className="mt-5 text-lg text-[var(--muted-foreground)] max-w-2xl">{heroSubheadline}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={heroCtaLink}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-3 rounded font-medium hover:opacity-90 transition-opacity"
            >
              {heroCtaText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 rounded font-medium text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Request a Callback
            </Link>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--border)]">
            {verifiedFacts.map((fact: string, i: number) => (
              <div
                key={fact}
                className={
                  "flex items-start gap-3 py-6 px-1 border-b md:border-b-0 border-[var(--border)] " +
                  (i > 0 ? "md:border-l md:pl-6 md:ml-0 border-[var(--border)]" : "")
                }
              >
                <CheckCircle2 className="w-5 h-5 mt-0.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                <p className="text-sm text-[var(--muted-foreground)]">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings — numbered editorial rows */}
      {offerings.length > 0 ? (
        <section className="w-full bg-[var(--surface-alt)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] mb-2">Our Residential Services</h2>
            <p className="text-[var(--muted-foreground)] max-w-2xl mb-10">
              Every treatment plan begins with a licensed inspection of your home and property — no obligation, no guesswork.
            </p>
            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {offerings.map((section: CptView["sections"][number], i: number) => {
                const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
                const scope: string = paragraphs.length > 0 ? paragraphs[0] : "";
                return (
                  <div key={section.id} className="py-8 grid grid-cols-[auto_1fr] gap-x-8 items-baseline">
                    <span className="text-2xl font-semibold text-[var(--primary)] tabular-nums w-12">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--foreground)]">
                        {section.heading || section.eyebrow || view.title}
                      </h3>
                      {scope.length > 0 ? (
                        <p className="mt-2 text-[var(--muted-foreground)] max-w-3xl">{scope}</p>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Details — tabbed detail groups */}
      {detailSections.length > 0 ? (
        <section className="w-full">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] mb-10">Service Details</h2>
            <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded bg-[var(--surface-alt)]">
              {detailSections.map((section: CptView["sections"][number]) => {
                const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
                const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
                const stats: CptView["sections"][number]["stats"] = Array.isArray(section.stats) ? section.stats : [];
                const tableHeaders: string[] = section.table?.headers ?? [];
                const tableRows: string[][] = section.table?.rows ?? [];
                return (
                  <details key={section.id} className="group border-b border-[var(--border)] last:border-b-0 open:bg-white/40">
                    <summary className="flex items-center justify-between cursor-pointer px-6 py-5">
                      <span className="font-semibold text-[var(--foreground)]">
                        {section.heading || section.eyebrow}
                      </span>
                      <ChevronRight className="w-5 h-5 text-[var(--primary)] group-open:rotate-90 transition-transform" aria-hidden="true" />
                    </summary>
                    <div className="px-6 pb-6 space-y-4">
                      {paragraphs.map((p: string, pi: number) => (
                        <p key={pi} className="text-[var(--muted-foreground)] leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {bullets.length > 0 ? (
                        <ul className="space-y-2">
                          {bullets.map((b: string, bi: number) => (
                            <li key={bi} className="flex items-start gap-2 text-[var(--muted-foreground)]">
                              <CheckCircle2 className="w-4 h-4 mt-0.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {stats.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                          {stats.map((stat: { value: string; label: string }, si: number) => (
                            <div key={si} className="border-l-2 border-[var(--primary)] pl-4">
                              <p className="text-2xl font-bold text-[var(--foreground)]">{stat.value}</p>
                              <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                            </div>
                          ))}
                        </div>
                      ) : null}
                      {tableHeaders.length > 0 && tableRows.length > 0 ? (
                        <div className="overflow-x-auto pt-2">
                          <table className="w-full text-sm">
                            <thead>
                              <tr>
                                {tableHeaders.map((h: string, hi: number) => (
                                  <th key={hi} className="text-left font-semibold text-[var(--foreground)] border-b border-[var(--border)] py-2 pr-6">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {tableRows.map((row: string[], ri: number) => (
                                <tr key={ri} className="border-b border-[var(--border)] last:border-b-0">
                                  {row.map((cell: string, ci: number) => (
                                    <td key={ci} className="py-2 pr-6 text-[var(--muted-foreground)]">
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Questions — two-column flowing list */}
      {faqs.length > 0 ? (
        <section className="w-full bg-[var(--surface-alt)] border-y border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-[var(--foreground)] mb-10">Common Questions</h2>
            <div className="columns-1 md:columns-2 gap-8">
              {faqs.map((faq: { question: string; answer: string }, fi: number) => (
                <div key={fi} className="break-inside-avoid mb-8 border-t border-[var(--border)] pt-6">
                  <h3 className="font-semibold text-[var(--foreground)] mb-2">{faq.question}</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related links & services */}
      {relatedLinks.length > 0 || availableServices.length > 0 || tags.length > 0 ? (
        <section className="w-full">
          <div className="max-w-6xl mx-auto px-6 py-14">
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-8">Explore More</h2>
            <div className="grid md:grid-cols-2 gap-10">
              {availableServices.length > 0 ? (
                <div>
                  <h3 className="text-sm uppercase tracking-[0.15em] text-[var(--primary)] mb-4">Our Services</h3>
                  <ul className="space-y-3">
                    {availableServices.map((svc: { label: string; href: string }) => (
                      <li key={svc.href}>
                        <Link href={svc.href} className="inline-flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--primary)] transition-colors">
                          {svc.label}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {relatedLinks.length > 0 ? (
                <div>
                  <h3 className="text-sm uppercase tracking-[0.15em] text-[var(--primary)] mb-4">Helpful Resources</h3>
                  <ul className="space-y-3">
                    {relatedLinks.map((link: { label: string; href: string }) => (
                      <li key={link.href}>
                        <Link href={link.href} className="inline-flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--primary)] transition-colors">
                          {link.label}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            {tags.length > 0 ? (
              <div className="mt-10 flex flex-wrap gap-2">
                {tags.map((tag: string) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--muted-foreground)]">
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <DynamicPostFeed postTypeSlug="local-services" contextual={{ currentSlug: view.slug, tags: view.tags }} limit={3} />

      {/* Next Step — photograph background with solid card */}
      {showCta ? (
        <section className="relative w-full mt-auto">
          <div className="absolute inset-0">
            {view.featuredImageUrl && view.featuredImageUrl.length > 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={view.featuredImageUrl}
                alt={`Residential pest control service area for ${view.title}`}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="sync"
              />
            ) : (
              <div className="w-full h-full bg-[#1e2a28]" />
            )}
          </div>
          <div className="relative max-w-6xl mx-auto px-6 py-20 flex justify-center md:justify-start">
            <div className="bg-[var(--background)] rounded p-8 md:p-12 max-w-xl shadow-lg">
              <h2 className="text-3xl font-bold text-[var(--foreground)]">{cta?.headline ?? ""}</h2>
              {cta?.description && cta.description.length > 0 ? (
                <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">{cta.description}</p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={cta?.buttonLink && cta.buttonLink.length > 0 ? cta.buttonLink : "/contact"}
                  data-open-quote={view.title}
                  className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-3 rounded font-medium hover:opacity-90 transition-opacity"
                >
                  {cta?.buttonText && cta.buttonText.length > 0 ? cta.buttonText : "Book a Free Inspection"}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {view.parentArea?.label && view.parentArea.label.length > 0 ? (
                  <Link
                    href={view.parentArea.href}
                    className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 rounded font-medium text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {view.parentArea.label}
                  </Link>
                ) : null}
              </div>
              {view.parentService && view.parentService.label.length > 0 && view.parentService.href.length > 0 ? (
                <p className="mt-6 text-sm text-[var(--muted-foreground)]">
                  Part of our{" "}
                  <Link href={view.parentService.href} className="text-[var(--primary)] underline underline-offset-2">
                    {view.parentService.label}
                  </Link>{" "}
                  program.
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : (
        <section className="w-full bg-[#1e2a28] mt-auto">
          <div className="max-w-6xl mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl font-bold text-white">Ready to protect your home?</h2>
            <p className="mt-4 text-neutral-200 max-w-xl mx-auto">
              Schedule a licensed inspection with Tidewater Pest &amp; Wildlife Control today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                data-open-quote={view.title}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-3 rounded font-medium hover:opacity-90 transition-opacity"
              >
                Book a Free Inspection
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
