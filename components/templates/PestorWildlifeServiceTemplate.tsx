import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import {
  ShieldCheck,
  Binoculars,
  Route,
  ClipboardCheck,
  Phone,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

export type PestorWildlifeServiceData = unknown;

type SectionView = CptView["sections"][number];

export function PestorWildlifeServiceTemplate({ data }: { data: PestorWildlifeServiceData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const heroHeadline = hero?.headline || view.title;
  const heroSub = hero?.subheadline || "";
  const ctaText = hero?.ctaText || "Request a Free Inspection";
  const ctaLink = hero?.ctaLink || "/contact";

  const sections: SectionView[] = Array.isArray(view.sections) ? view.sections : [];
  const faqs = Array.isArray(view.faqs) ? view.faqs : [];
  const cta = view.cta;
  const availableServices = Array.isArray(view.availableServices) ? view.availableServices : [];
  const relatedLinks = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const parentService = view.parentService;
  const parentArea = view.parentArea;
  const firstH2 = view.seo?.firstH2 || "";
  const featuredImageUrl = view.featuredImageUrl;

  const stepIcons = [Binoculars, Route, ClipboardCheck, ShieldCheck];

  const ctaPanel = cta && typeof cta === "object" && cta.headline ? cta : null;

  const leftColumns = faqs.filter((faq: CptView["faqs"][number], i: number) => i % 2 === 0);
  const rightColumns = faqs.filter((faq: CptView["faqs"][number], i: number) => i % 2 !== 0);

  const renderFaqColumn = (items: CptView["faqs"]) => (
    <div className="flex flex-col gap-5">
      {items.map((faq: CptView["faqs"][number], i: number) => (
        <div key={i} className="border-t border-[var(--border)] pt-4">
          <p className="font-display text-base font-semibold text-[var(--foreground)]">
            {faq.question}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* 1. OPENING — Centered typographic masthead above one wide shallow photo plate */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-5xl px-6 pt-14 pb-10 text-center">
          {parentService ? (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              Residential Service
              {parentArea ? (
                <>
                  {" "}
                  · <Link href={parentArea.href} className="underline underline-offset-2 hover:text-[var(--primary)]">{parentArea.label}</Link>
                </>
              ) : null}
            </p>
          ) : null}
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold leading-tight text-[var(--foreground)]">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
              {heroSub}
            </p>
          ) : null}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ctaLink}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {ctaText}
            </Link>
            <Link
              href="/contact"
              data-open-quote={view.title}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Ask Us a Question
            </Link>
          </div>
          {parentService ? (
            <p className="mt-4 text-sm text-[var(--muted-foreground)]">
              Part of{" "}
              <Link href={parentService.href} className="font-medium text-[var(--primary)] underline underline-offset-2">
                {parentService.label}
              </Link>
            </p>
          ) : null}
        </div>
        <div className="mx-auto w-full max-w-6xl px-6 pb-14">
          <div className="w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
            {featuredImageUrl ? (
              <img
                src={featuredImageUrl}
                alt={`${view.title} — licensed pest control service for Lowcountry homes`}
                loading="eager"
                decoding="sync"
                className="h-64 md:h-80 w-full object-cover"
              />
            ) : (
              <div className="h-40 w-full bg-[var(--primary)]/10" aria-hidden="true" />
            )}
          </div>
        </div>
      </section>

      {/* 2. DETAILS — Tabbed detail groups */}
      <section className="w-full border-t border-[var(--border)]">
        <div className="mx-auto w-full max-w-4xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--foreground)]">
            About This Service
          </h2>
          {sections.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--border)] pb-3">
              {sections.map((section: SectionView, i: number) => (
                <a
                  key={section.id || i}
                  href={`#${section.id || `section-${i}`}`}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  {section.eyebrow || section.heading || `Section ${i + 1}`}
                </a>
              ))}
            </div>
          ) : null}
          <div className="mt-10 flex flex-col gap-14">
            {sections.map((section: SectionView, i: number) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              const hasTable = Boolean(section.table) && tableHeaders.length > 0 && tableRows.length > 0;
              const isSeeded = i === 0 && firstH2 ? true : false;
              return (
                <div key={section.id || i} id={section.id || `section-${i}`} className="scroll-mt-24">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                    {isSeeded && !section.eyebrow ? firstH2 : section.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[var(--foreground)]">
                    {section.heading}
                  </h2>
                  {paragraphs.map((paragraph: string, pi: number) => (
                    <p key={pi} className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="mt-5 flex flex-col gap-2">
                      {bullets.map((bullet: string, bi: number) => (
                        <li key={bi} className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stats.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                      {stats.map((stat: { value: string; label: string }, si: number) => (
                        <div key={si} className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-4">
                          <p className="font-display text-xl font-bold text-[var(--primary)]">{stat.value}</p>
                          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {hasTable ? (
                    <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[var(--surface-alt)]">
                          <tr>
                            {tableHeaders.map((header: string, hi: number) => (
                              <th key={hi} className="px-4 py-3 font-semibold text-[var(--foreground)]">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], ri: number) => (
                            <tr key={ri} className="border-t border-[var(--border)]">
                              {row.map((cell: string, ci: number) => (
                                <td key={ci} className="px-4 py-3 text-[var(--muted-foreground)]">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROCESS — Grid of steps with small line icons and two-line explanations */}
      {ctaPanel ? (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto w-full max-w-5xl px-6 py-16">
            <h2 className="text-center font-display text-2xl md:text-3xl font-bold text-[var(--foreground)]">
              {ctaPanel.headline}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((step: number) => {
                const Icon = stepIcons[step];
                return (
                  <div key={step} className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5">
                    <Icon className="h-6 w-6 text-[var(--primary)]" strokeWidth={1.5} aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-[var(--foreground)]">
                      {step === 0 ? "We inspect" : step === 1 ? "We explain" : step === 2 ? "We treat" : "We protect"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {step === 0
                        ? "A licensed technician checks your home and surrounding property for activity."
                        : step === 1
                          ? "You get a plain-language plan with clear pricing before any work begins."
                          : step === 2
                            ? "Targeted, family-safe treatments are applied where they matter most."
                            : "Follow-up visits keep the problem from coming back season after season."}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. QUESTIONS — Two-column flowing list of short questions with visible answers */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)]">
          <div className="mx-auto w-full max-w-5xl px-6 py-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--foreground)]">
              Questions Homeowners Ask
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2 md:divide-x md:divide-[var(--border)]">
              <div className="md:pr-10">{renderFaqColumn(leftColumns)}</div>
              <div className="md:pl-10 mt-8 md:mt-0">{renderFaqColumn(rightColumns)}</div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Related services feed */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <DynamicPostFeed
            postTypeSlug="services"
            contextual={{ currentSlug: view.slug, tags: view.tags }}
            limit={3}
          />
        </div>
      </section>

      {/* 5. NEXT STEP — Two side-by-side action panels with one line each */}
      <section className="w-full border-t border-[var(--border)]">
        <div className="mx-auto w-full max-w-4xl px-6 py-16">
          <h2 className="text-center font-display text-2xl md:text-3xl font-bold text-[var(--foreground)]">
            {ctaPanel ? ctaPanel.headline : "Ready When You Are"}
          </h2>
          <p className="mt-3 text-center text-base text-[var(--muted-foreground)]">
            {ctaPanel && ctaPanel.description
              ? ctaPanel.description
              : `Book ${view.title.toLowerCase()} for your Lowcountry home today.`}
          </p>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Link
              href={ctaPanel && ctaPanel.buttonLink ? ctaPanel.buttonLink : "/contact"}
              className="group flex flex-col justify-between rounded-xl bg-[var(--primary)] p-8 text-white transition-opacity hover:opacity-90"
            >
              <CalendarCheck className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
              <div className="mt-6">
                <p className="font-display text-xl font-bold text-white">
                  {ctaPanel && ctaPanel.buttonText ? ctaPanel.buttonText : "Book Online"}
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Schedule your inspection in under two minutes.
                </p>
              </div>
            </Link>
            <Link
              href="/contact"
              data-open-quote={view.title}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-8 text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
            >
              <Phone className="h-7 w-7 text-[var(--primary)]" strokeWidth={1.5} aria-hidden="true" />
              <div className="mt-6">
                <p className="font-display text-xl font-bold text-[var(--foreground)]">Call a Technician</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Talk through your pest problem with a licensed pro.
                </p>
              </div>
            </Link>
          </div>
          {(availableServices.length > 0 || relatedLinks.length > 0) && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-6 text-sm">
              {availableServices.map((service: { label: string; href: string }, i: number) => (
                <Link key={`svc-${i}`} href={service.href} className="text-[var(--primary)] underline underline-offset-2">
                  {service.label}
                </Link>
              ))}
              {relatedLinks.map((link: { label: string; href: string }, i: number) => (
                <Link key={`rel-${i}`} href={link.href} className="text-[var(--muted-foreground)] underline underline-offset-2 hover:text-[var(--primary)]">
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
