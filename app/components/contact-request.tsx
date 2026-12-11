"use client";

import { useEffect, useRef, useState } from "react";
import { submitLeadForm } from "@/lib/analytics/lead-form";
import { ShieldCheck, Bug, Squirrel } from "lucide-react";

const SERVICES = [
  "Termite Inspections",
  "Mosquito Control",
  "Rodent Exclusion",
  "Bed Bug Treatment",
  "Wildlife Removal",
  "Not sure yet",
];

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Licensed residential pest control",
    body: "Inspections and treatments handled by licensed technicians for Lowcountry homes.",
  },
  {
    icon: Bug,
    title: "Termite inspections, mosquito control and bed bug treatment",
    body: "Targeted programs for the pests that thrive in our humid coastal climate.",
  },
  {
    icon: Squirrel,
    title: "Rodent exclusion and wildlife removal",
    body: "Seal entry points and remove unwanted guests from attics and crawl spaces.",
  },
];

export default function ContactRequest() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [service, setService] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("service") || params.get("item") || params.get("model") || params.get("subject");
    if (prefill) setService(prefill);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const outcome = await submitLeadForm(e.currentTarget);
      if (outcome === "success" || outcome === "spam") {
        setStatus("success");
      } else if (outcome === "error") {
        setStatus("error");
      } else {
        setStatus("idle");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClasses =
    "w-full rounded-md border border-[#d8ded8] bg-white px-3 py-2.5 font-body text-base text-[#1e2a28] placeholder:text-[#6b7a76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72]";

  return (
    <section
      id="contact-request"
      data-analytics-section="contact-request"
      className="wlr-bg-editorial-rules w-full bg-[#f7f5ef] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-xl border border-[#d8ded8] bg-[#f7f5ef] p-6 md:p-10">
          <h2 className="font-heading text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1e2a28]">
            Contact Tidewater Pest &amp; Wildlife Control Directly
          </h2>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-[#1e2a28]/80">
            Tell us where you&rsquo;re seeing activity and how we can reach you.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="min-w-0">
              {status === "success" ? (
                <div
                  role="status"
                  className="rounded-lg border border-[#2a7a72] bg-white p-6 font-body text-base text-[#1e2a28]"
                >
                  <p className="font-heading text-lg font-bold text-[#1e2a28]">Request received.</p>
                  <p className="mt-2 leading-relaxed">
                    Your inspection is not yet scheduled. We&rsquo;ll follow up to confirm a time
                    that works for you.
                  </p>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  id="contact-request-form"
                  aria-label="Inspection request form"
                  data-attribute="contact"
                  noValidate
                  data-wlr-lead-handled
                  aria-busy={status === "sending"}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                  />

                  <div>
                    <label
                      htmlFor="cr-name"
                      className="mb-1.5 block font-body text-sm font-semibold text-[#1e2a28]"
                    >
                      Name
                    </label>
                    <input
                      id="cr-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cr-email"
                      className="mb-1.5 block font-body text-sm font-semibold text-[#1e2a28]"
                    >
                      Email
                    </label>
                    <input
                      id="cr-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cr-city"
                      className="mb-1.5 block font-body text-sm font-semibold text-[#1e2a28]"
                    >
                      City or ZIP code
                    </label>
                    <input
                      id="cr-city"
                      name="city"
                      type="text"
                      required
                      autoComplete="postal-code"
                      className={`${inputClasses} tabular-nums`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cr-service"
                      className="mb-1.5 block font-body text-sm font-semibold text-[#1e2a28]"
                    >
                      Service needed
                    </label>
                    <select
                      id="cr-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={inputClasses}
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cr-message"
                      className="mb-1.5 block font-body text-sm font-semibold text-[#1e2a28]"
                    >
                      Message <span className="font-normal text-[#1e2a28]/60">(optional)</span>
                    </label>
                    <textarea
                      id="cr-message"
                      name="message"
                      rows={4}
                      className={inputClasses}
                    />
                    <p className="mt-1.5 font-body text-sm text-[#1e2a28]/70">
                      Tell us what you noticed and where.
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      data-track-label="contact_request_submit"
                      className="inline-flex items-center justify-center rounded-lg bg-[#2a7a72] px-6 py-3 font-body text-base font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7a72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5ef] disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending request" : "Send Inspection Request"}
                    </button>
                    <p aria-live="polite" role="status" className="sr-only">
                      {status === "sending" ? "Sending request" : ""}
                    </p>
                    {status === "error" && (
                      <p role="alert" className="mt-3 font-body text-sm text-[#a04b2f]">
                        Something went wrong sending your request. Please try again.
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>

            <div className="min-w-0 border-t border-[#d8ded8] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-body text-sm font-semibold uppercase tracking-wide text-[#2a7a72]">
                What we handle
              </p>
              <ul className="mt-5 space-y-6">
                {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
                  <li key={title} className="flex gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2a7a72]/10 text-[#2a7a72]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-base font-bold leading-snug text-[#1e2a28]">
                        {title}
                      </p>
                      <p className="mt-1 font-body text-sm leading-relaxed text-[#1e2a28]/75">
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
