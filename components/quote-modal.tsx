"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { submitLeadForm } from "../lib/analytics/lead-form";
import { trackEcommerce } from "../lib/analytics/track-extended";

export const QUOTE_MODAL_EVENT = "wlr:open-quote";

interface QuoteFieldSpec {
  name: string;
  label: string;
  type: string;
  required?: boolean;
}

interface ModalLineItem {
  title: string;
  price?: number;
  currency?: string;
  quantity?: number;
}

type QuoteModalMode = "book" | "quote" | "demo" | "reserve" | "checkout" | "inquiry";

interface QuoteModalDetail {
  service?: string;
  package?: string;
  plan?: string;
  topic?: string;
  model?: string;
  item?: string;
  name?: string;
  title?: string;
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  price?: number | string;
  currency?: string;
  mode?: QuoteModalMode;
  items?: ModalLineItem[];
  subtotal?: number;
}

const FIELDS: QuoteFieldSpec[] = [
  {
    "name": "name",
    "label": "Full Name",
    "type": "text",
    "required": true
  },
  {
    "name": "email",
    "label": "Email Address",
    "type": "email",
    "required": true
  },
  {
    "name": "phone",
    "label": "Phone (optional)",
    "type": "tel",
    "required": false
  },
  {
    "name": "message",
    "label": "Project or Service Details",
    "type": "textarea",
    "required": false
  }
];
const CONTACT_PAGE_HREF: string | null = "/contact";

export function GlobalQuoteModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<QuoteModalMode>("quote");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [customHeading, setCustomHeading] = useState<string | null>(null);
  const [customSubtitle, setCustomSubtitle] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<{ price: number; currency: string } | null>(null);
  const [lineItems, setLineItems] = useState<ModalLineItem[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastEventOpenAtRef = useRef<number>(0);

  const openModal = useCallback((detail?: string | QuoteModalDetail) => {
    setSubmitted(false);
    const d: QuoteModalDetail =
      typeof detail === "string" ? { service: detail } : detail ?? {};
    const itemName = (d.service || d.package || d.plan || d.item || d.model || d.topic || d.name || d.title || "").trim() || null;
    const labelHint = (d.ctaLabel || "").trim();
    const modeFromLabel: QuoteModalMode | null = !labelHint
      ? null
      : /\b(demo|walkthrough|trial)\b/i.test(labelHint)
        ? "demo"
        : /\b(book|schedule|appointment)\b/i.test(labelHint)
          ? "book"
          : /\breserve\b/i.test(labelHint)
            ? "reserve"
            : null;
    const nextMode: QuoteModalMode =
      d.mode ||
      modeFromLabel ||
      (Array.isArray(d.items) && d.items.length > 0 ? "checkout" : "quote");
    setMode(nextMode);
    setSelectedItem(itemName);
    setCustomHeading(typeof d.heading === "string" && d.heading.trim() ? d.heading.trim() : null);
    setCustomSubtitle(typeof d.subtitle === "string" && d.subtitle.trim() ? d.subtitle.trim() : null);
    const rawPriceVal: unknown = d.price;
    const rawPrice =
      typeof rawPriceVal === "string"
        ? Number(rawPriceVal.replace(/[^0-9.]/g, ""))
        : Number(rawPriceVal);
    setSelectedPrice(
      Number.isFinite(rawPrice) && rawPrice > 0
        ? { price: rawPrice, currency: d.currency || "USD" }
        : null,
    );
    setLineItems(Array.isArray(d.items) ? d.items : []);
    setSendError(false);
    // ANALYTICS-FW-1 (owner decision D1): quote-style checkout opening = begin_checkout; the confirmed
    // submit is a lead (lead_type "order_request"). purchase is reserved for real paid orders.
    if (nextMode === "checkout" && Array.isArray(d.items) && d.items.length > 0) {
      trackEcommerce("begin_checkout", {
        currency: d.currency || d.items[0]?.currency || "USD",
        ...(typeof d.subtotal === "number" ? { value: d.subtotal } : {}),
        items: d.items.map((it) => ({
          item_id: it.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item",
          item_name: it.title,
          ...(typeof it.price === "number" ? { price: it.price } : {}),
          quantity: it.quantity && it.quantity > 0 ? it.quantity : 1,
        })),
      });
    }

    if (itemName) {
      setValues((prev) => ({
        ...prev,
        ...(FIELDS.some((f) => f.name === "golf_cart_of_interest") ? { golf_cart_of_interest: itemName } : {}),
        service: itemName,
        model: itemName,
        item: itemName,
      }));
    } else {
      setValues((prev) => {
        if (!prev.golf_cart_of_interest && !prev.service && !prev.model && !prev.item) return prev;
        const next = { ...prev };
        delete next.golf_cart_of_interest;
        delete next.service;
        delete next.model;
        delete next.item;
        return next;
      });
    }
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      lastEventOpenAtRef.current = Date.now();
      openModal((e as CustomEvent<QuoteModalDetail>).detail);
    };
    window.addEventListener("wlr:open-quote", onOpen);
    window.addEventListener("open-quote-modal", onOpen);
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (Date.now() - lastEventOpenAtRef.current < 50) return;
      const target = e.target instanceof Element ? e.target : null;
      const trigger = target?.closest<HTMLElement>(
        '[data-open-quote]:not([data-open-quote="false"]):not([data-open-quote="0"]), [data-quote-service], [data-book-service], [data-reserve-item], a[href="#popup-get-a-quote"], a[href$="#popup-get-a-quote"], a[href="#quote"], a[href="#book"], a[href="#estimate"], a[href="#demo"], a[href="#reserve"]',
      );
      if (!trigger) return;
      const enclosingForm = trigger.closest("form");
      if (
        enclosingForm &&
        (trigger.tagName === "FORM" ||
          (trigger.tagName === "BUTTON" && ((trigger.getAttribute("type") || "submit").toLowerCase() === "submit")) ||
          trigger.tagName === "INPUT")
      ) {
        return;
      }
      e.preventDefault();
      const rawAttr = trigger.getAttribute("data-open-quote");
      const cleanRawAttr = rawAttr && !/^(true|1|false|0)$/i.test(rawAttr.trim()) ? rawAttr.trim() : undefined;
      const itemAttr =
        trigger.getAttribute("data-quote-service") ||
        trigger.getAttribute("data-book-service") ||
        trigger.getAttribute("data-reserve-item") ||
        trigger.getAttribute("data-quote-model") ||
        trigger.getAttribute("data-open-quote-model") ||
        trigger.getAttribute("data-model") ||
        cleanRawAttr ||
        undefined;
      const priceAttr = Number(trigger.getAttribute("data-reserve-price") || trigger.getAttribute("data-quote-price") || "");
      const rawModeAttr = (trigger.getAttribute("data-quote-mode") || "").trim().toLowerCase();
      const hrefAttr = (trigger.getAttribute("href") || "").trim().toLowerCase();
      const explicitMode: QuoteModalMode | undefined =
        rawModeAttr === "book" || rawModeAttr === "quote" || rawModeAttr === "demo" || rawModeAttr === "reserve" || rawModeAttr === "inquiry"
          ? rawModeAttr
          : trigger.hasAttribute("data-book-service") || hrefAttr === "#book"
            ? "book"
            : hrefAttr === "#demo"
              ? "demo"
              : trigger.hasAttribute("data-reserve-item") || hrefAttr === "#reserve"
                ? "reserve"
                : undefined;
      openModal({
        service: itemAttr,
        price: Number.isFinite(priceAttr) && priceAttr > 0 ? priceAttr : undefined,
        currency: trigger.getAttribute("data-reserve-currency") || "USD",
        mode: explicitMode,
        ctaLabel: (trigger.textContent || "").trim() || undefined,
      });
    };
    document.addEventListener("click", onDocClick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wlr:open-quote", onOpen);
      window.removeEventListener("open-quote-modal", onOpen);
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [openModal, closeModal]);

  if (!open) return null;

  const fmt = (amt: number, cur = "USD") =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur }).format(amt);

  const headingText =
    customHeading ||
    (mode === "checkout"
      ? "Complete Reservation Checkout"
      : mode === "reserve" && selectedItem
        ? `Reserve ${selectedItem}`
        : mode === "book" && selectedItem
          ? `Book ${selectedItem}`
          : mode === "book"
            ? "Book an Appointment"
            : mode === "demo"
              ? "Book a Guided Walkthrough"
              : mode === "quote" && selectedItem
                ? `Request Estimate: ${selectedItem}`
                : "Book a Free Inspection");

  const subtitleText =
    customSubtitle ||
    (mode === "checkout"
      ? "Your cart items are pre-filled below. Enter your details to lock in your reservation."
      : mode === "reserve" && selectedItem
        ? "Your selection is pre-filled below. Complete your details to finish reserving."
        : mode === "book"
          ? "Pick your preferred details below and we will confirm availability quickly."
          : mode === "demo"
            ? "Tell us about your team and we will schedule a tailored walkthrough."
            : "Share your details below and Tidewater Pest & Wildlife Control will follow up promptly.");

  const submitLabel =
    mode === "checkout" || mode === "reserve"
      ? "Confirm Reservation"
      : mode === "book"
        ? "Request Booking"
        : mode === "demo"
          ? "Request Walkthrough"
          : "Submit Request";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={headingText}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeModal();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{headingText}</h2>
            <p className="mt-1 text-sm opacity-75">{subtitleText}</p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            data-track-label="quote_modal_close"
            onClick={closeModal}
            className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-medium hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Close
          </button>
        </div>

        {(selectedItem || lineItems.length > 0) && !submitted ? (
          <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm text-[var(--foreground)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-70">
              {lineItems.length > 0 ? "Order Summary" : "Selected Offering"}
            </p>
            {lineItems.length > 0 ? (
              <div className="space-y-1.5">
                {lineItems.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="font-medium">
                      {it.title} × {it.quantity || 1}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {typeof it.price === "number" && it.price > 0
                        ? fmt(it.price * (it.quantity || 1), it.currency || "USD")
                        : "On request"}
                    </span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2 font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">
                    {fmt(
                      lineItems.reduce((s, it) => s + (Number(it.price) || 0) * (it.quantity || 1), 0),
                      lineItems[0]?.currency || "USD",
                    )}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 font-medium">
                <span>{selectedItem}</span>
                {selectedPrice ? (
                  <span className="font-bold tabular-nums">{fmt(selectedPrice.price, selectedPrice.currency)}</span>
                ) : null}
              </div>
            )}
          </div>
        ) : null}

        {submitted ? (
          <div className="space-y-4 rounded-xl border border-[var(--primary)]/40 bg-[var(--background)] p-5 text-sm text-[var(--foreground)]">
            <p className="font-semibold">
              {mode === "checkout" || mode === "reserve"
                ? "Reservation request received."
                : mode === "book"
                  ? "Booking request received."
                  : "Request received."}
            </p>
            <p className="opacity-80">
              We have your request{selectedItem ? ` for ${selectedItem}` : ""} and will follow up shortly with confirmation details.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            id="quote-modal-request-form"
            aria-label={mode === "checkout" ? "order request" : mode === "book" ? "booking request" : "quote request"}
            data-attribute={mode === "checkout" ? "order_request" : "quote"}
            data-wlr-form="quote"
            data-wlr-lead-handled=""
            noValidate
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (sending) return;
              setSending(true);
              setSendError(false);
              const orderSummary = lineItems.map((it) => `${it.title} x${it.quantity ?? 1}`).join("; ");
              const outcome = await submitLeadForm(e.currentTarget, mode === "checkout" && orderSummary ? { extraFields: { order_items: orderSummary } } : {});
              setSending(false);
              if (outcome === "success" || outcome === "spam") {
                setSubmitted(true);
                if (mode === "checkout") {
                  window.dispatchEvent(new CustomEvent("wlr:cart-clear"));
                }
              } else if (outcome === "error") {
                setSendError(true);
              }
            }}
          >
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pointer-events-none absolute h-0 w-0 opacity-0" />
            {FIELDS.map((field) => (
              <div key={field.name}>
                <label htmlFor={`quote-${field.name}`} className="mb-1.5 block text-xs font-medium uppercase tracking-wide opacity-80">
                  {field.label}{field.required ? " *" : ""}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`quote-${field.name}`}
                    name={field.name}
                    required={field.required}
                    rows={3}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                ) : (
                  <input
                    id={`quote-${field.name}`}
                    name={field.name}
                    type={field.type || "text"}
                    required={field.required}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                )}
              </div>
            ))}
            <div className="pt-2">
              {sendError ? (
                <p role="alert" className="mb-3 text-sm font-medium text-[var(--foreground)]">
                  We couldn't send your request. Please check your connection and try again.
                </p>
              ) : null}
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] disabled:opacity-70"
              >
                <span>{sending ? "Sending…" : submitLabel}</span>
              </button>
            </div>
            {CONTACT_PAGE_HREF ? (
              <p className="pt-1 text-center text-xs opacity-75">
                Prefer directions, hours, or a full inquiry form?{" "}
                <a
                  href={CONTACT_PAGE_HREF}
                  onClick={closeModal}
                  className="font-medium underline underline-offset-4 hover:opacity-100"
                >
                  Visit our Contact page
                </a>
              </p>
            ) : null}
          </form>
        )}
      </div>
    </div>
  );
}
