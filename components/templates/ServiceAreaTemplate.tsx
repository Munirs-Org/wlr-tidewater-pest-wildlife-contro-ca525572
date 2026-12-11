import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";

export type ServiceAreaData = unknown;

type SectionView = CptView["sections"][number];

function HeroMosaic({ featuredImageUrl, city }: { featuredImageUrl: string | null; city: string }): React.JSX.Element {
  const imgs: { src: string; alt: string; span: string }[] = featuredImageUrl
    ? [
        { src: featuredImageUrl, alt: `Home exterior treated by Tidewater Pest & Wildlife Control in ${city}, South Carolina`, span: "md:row-span-2 md:col-span-2" },
        { src: featuredImageUrl, alt: `Technician performing a termite inspection in ${city}`, span: "md:col-span-1" },
        { src: featuredImageUrl, alt: `Sealed crawlspace vent after rodent exclusion in ${city}`, span: "md:col-span-1" },
      ]
    : [];
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:w-[55%] shrink-0">
      {imgs.map((img: { src: string; alt: string; span: string }, i: number) => (
        <div key={i} className={`${img.span} overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-alt)]`}>
          <img
            src={img.src}
            alt={img.alt}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function OfferingsGrid({ services }: { services: { label: string; href: string }[] }): React.JSX.Element | null {
  if (services.length === 0) return null;
  return (
    <div className="grid gap-px bg-[var(--border)] border border-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service: { label: string; href: string }) => (
        <div key={service.href} className="bg-[var(--surface-alt)] p-6 flex flex-col gap-2 text-left">
          <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--foreground)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
            {service.label}
          </h3>
          <p className="text-sm text-[var(--muted-foreground)]">
            Licensed inspection and treatment scope for homes across the Lowcountry.
          </p>
          <Link href={service.href} className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)] hover:underline">
            Service details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ))}
    </div>
  );
}

function DetailTabs({ sections }: { sections: SectionView[] }): React.JSX.Element | null {
  if (sections.length === 0) return null;
  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {sections.map((section: SectionView) => {
        const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
        const stats: SectionView["stats"] = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders: string[] = section.table?.headers ?? [];
        const tableRows: string[][] = section.table?.rows ?? [];
        return (
          <section key={section.id} id={section.id} className="py-8 scroll-mt-24">
            {section.eyebrow ? (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">{section.eyebrow}</p>
            ) : null}
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--foreground)]">{section.heading}</h2>
            <div className="mt-4 space-y-4">
              {paragraphs.map((paragraph: string, i: number) => (
                <p key={i} className="text-[var(--muted-foreground)] leading-relaxed">{paragraph}</p>
              ))}
            </div>
            {bullets.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {bullets.map((bullet: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-[var(--foreground)]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {stats.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
                {stats.map((stat: { value: string; label: string }, i: number) => (
                  <div key={i} className="bg-[var(--surface-alt)] p-5 text-center">
                    <p className="text-2xl font-semibold text-[var(--primary)]">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-[var(--muted-foreground)]">{stat.label}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {tableHeaders.length > 0 && tableRows.length > 0 ? (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr>
                      {tableHeaders.map((header: string, i: number) => (
                        <th key={i} className="border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-left font-semibold text-[var(--foreground)]">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row: string[], r: number) => (
                      <tr key={r}>
                        {row.map((cell: string, c: number) => (
                          <td key={c} className="border border-[var(--border)] px-4 py-2 text-[var(--muted-foreground)]">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

function QuestionsBlock({ faqs }: { faqs: { question: string; answer: string }[] }): React.JSX.Element | null {
  if (faqs.length === 0) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <nav aria-label="Question topics" className="hidden lg:block">
        <ul className="sticky top-24 space-y-px border-l border-[var(--border)]">
          {faqs.map((faq: { question: string; answer: string }, i: number) => (
            <li key={i}>
              <a
                href={`#faq-${i}`}
                className="block border-l-2 border-transparent py-2 pl-4 text-sm text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
              >
                {faq.question}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="divide-y divide-[var(--border)]">
        {faqs.map((faq: { question: string; answer: string }, i: number) => (
          <div key={i} id={`faq-${i}`} className="py-5 scroll-mt-24">
            <h3 className="text-base font-semibold text-[var(--foreground)]">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const view: CptView = readCptView(data);

  const sections: SectionView[] = Array.isArray(view.sections) ? view.sections : [];
  const faqs: { question: string; answer: string }[] = Array.isArray(view.faqs) ? view.faqs : [];
  const services: { label: string; href: string }[] = Array.isArray(view.availableServices) ? view.availableServices : [];
  const relatedLinks: { label: string; href: string }[] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];

  const headline: string = view.hero?.headline ?? view.title;
  const subheadline: string = view.hero?.subheadline ?? "";
  const ctaText: string = view.hero?.ctaText ?? "Book a Free Inspection";
  const ctaLink: string = view.hero?.ctaLink ?? "/contact";

  const firstH2: string = view.seo?.firstH2 ?? "";
  const sectionsWithEyebrow: SectionView[] = sections.map((section: SectionView, i: number) =>
    i === 0 && firstH2 && !section.eyebrow ? { ...section, eyebrow: firstH2 } : section,
  );

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Opening */}
      <section className="w-full border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 flex flex-col md:flex-row gap-10 items-start">
          <div className="md:w-[45%]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              Service Area — {view.title}
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-[var(--foreground)]">{headline}</h1>
            {subheadline ? (
              <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">{subheadline}</p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={ctaLink}
                data-open-quote={view.title}
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90"
              >
                {ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]">
                <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                Talk to a technician
              </Link>
            </div>
            {view.parentArea ? (
              <p className="mt-6 text-sm text-[var(--muted-foreground)]">
                Part of our{" "}
                <Link href={view.parentArea.href} className="font-semibold text-[var(--primary)] hover:underline">
                  {view.parentArea.label}
                </Link>{" "}
                program.
              </p>
            ) : null}
          </div>
          <HeroMosaic featuredImageUrl={view.featuredImageUrl} city={view.title} />
        </div>
      </section>

      {/* Offerings */}
      {services.length > 0 ? (
        <section className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Licensed Offerings</p>
            <h2 className="mb-8 text-2xl md:text-3xl font-semibold text-[var(--foreground)]">
              Residential pest control services we deliver in {view.title}
            </h2>
            <OfferingsGrid services={services} />
          </div>
        </section>
      ) : null}

      {/* Details — tabbed detail groups */}
      {sectionsWithEyebrow.length > 0 ? (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <DetailTabs sections={sectionsWithEyebrow} />
          </div>
        </section>
      ) : null}

      {/* Questions — sticky index + grouped answers */}
      {faqs.length > 0 ? (
        <section className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <h2 className="mb-8 text-2xl md:text-3xl font-semibold text-[var(--foreground)]">
              Questions homeowners in {view.title} ask us
            </h2>
            <QuestionsBlock faqs={faqs} />
          </div>
        </section>
      ) : null}

      {/* Related links */}
      {relatedLinks.length > 0 ? (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 py-10">
            <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">Helpful resources</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {relatedLinks.map((link: { label: string; href: string }) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)] hover:underline">
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Next Step — large centered statement */}
      {view.cta?.headline ? (
        <section className="w-full">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Next Step</p>
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-[var(--foreground)]">{view.cta.headline}</h2>
            {view.cta.description ? (
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">{view.cta.description}</p>
            ) : null}
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                href={view.cta.buttonLink || "/contact"}
                data-open-quote={view.title}
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--primary)] px-8 py-4 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90"
              >
                {view.cta.buttonText || ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* Related service areas */}
      <div className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="mb-6 text-2xl font-semibold text-[var(--foreground)]">More service areas</h2>
          <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: view.slug, tags }} limit={3} />
        </div>
      </div>
    </div>
  );
}
