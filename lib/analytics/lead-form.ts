/**
 * Lead form outcome tracking (owner ANALYTICS_FRAMEWORK.md §8). Every exit path is tracked, in order:
 * honeypot → client validation → awaited POST → success / failure. Field VALUES never reach the
 * dataLayer — only field names, counts and the form's identity (§1 rule 2).
 */
import { eventSection, trackLeadFormError, trackLeadFormResult, type LeadFormAnalytics } from "./track";
import { collectFormQualifiers } from "./track-extended";

export type LeadOutcome = "success" | "invalid" | "spam" | "error";
type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const SKIP_TYPES = ["submit", "button", "reset", "image", "password", "file"];

function isHoneypot(el: Field): boolean {
  const name = el.name || "";
  return name.charAt(0) === "_" || name === "company_website" || el.hasAttribute("data-honeypot");
}

function fieldsOf(form: HTMLFormElement): Field[] {
  return Array.from(form.querySelectorAll<Field>("input, textarea, select")).filter(
    (el) => !el.disabled && SKIP_TYPES.indexOf((el.type || "").toLowerCase()) < 0,
  );
}

/** §7.6 identity: id → form_identifier, aria-label → form_name, data-attribute → form_type. */
export function leadFormAnalytics(form: HTMLFormElement, fallbackType = "lead"): LeadFormAnalytics {
  const submit = form.querySelector<HTMLButtonElement | HTMLInputElement>('button[type="submit"], input[type="submit"], button:not([type])');
  const label = submit ? (submit instanceof HTMLInputElement ? submit.value : submit.textContent) : "";
  const type = form.getAttribute("data-attribute") || fallbackType;
  return {
    form_type: type,
    form_identifier: form.id || form.getAttribute("data-wlr-form") || form.getAttribute("name") || "lead-form",
    form_name: form.getAttribute("aria-label") || form.getAttribute("data-analytics-form-name") || type,
    click_text: (label || "submit").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 120),
    event_section: eventSection(form),
  };
}

/** First invalid field (by NAME only) + total count, mapped to the §8 error vocabulary. */
export function findLeadFormErrors(form: HTMLFormElement): { field: string; type: string; count: number } | null {
  const invalid: Array<{ field: string; type: string }> = [];
  for (const el of fieldsOf(form)) {
    if (isHoneypot(el) || el.type === "hidden") continue;
    const value = String(el.value || "").trim();
    const name = el.name || el.id || "field";
    const kind = (el.type || "").toLowerCase();
    if (el.required && (!value || ((kind === "checkbox" || kind === "radio") && !(el as HTMLInputElement).checked))) {
      invalid.push({ field: name, type: "required_field_missing" });
    } else if (value && kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      invalid.push({ field: name, type: "invalid_email" });
    } else if (value && kind === "tel" && value.replace(/\D/g, "").length < 7) {
      invalid.push({ field: name, type: "invalid_phone" });
    } else if (value && el.validity && !el.validity.valid) {
      invalid.push({ field: name, type: "invalid_format" });
    }
  }
  return invalid.length > 0 ? { field: invalid[0]!.field, type: invalid[0]!.type, count: invalid.length } : null;
}

function leadEndpoint(form: HTMLFormElement): string {
  const w = window as unknown as { __WLR_LAUNCHPAD_ORIGIN__?: string };
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const origin = w.__WLR_LAUNCHPAD_ORIGIN__ || (local ? "http://localhost:3000" : "https://wlr-launchpad-blush.vercel.app");
  const raw = form.getAttribute("data-wlr-form") || form.getAttribute("data-analytics-form-id") || form.getAttribute("name") || form.id || "contact";
  const key = raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) || "contact";
  return origin + "/api/leads/" + encodeURIComponent(key) + "/submit";
}

/**
 * Submit a lead form with full outcome tracking. Put `data-wlr-lead-handled` and `noValidate` on the
 * <form> (so the automatic lead forwarder skips it) and show success only when this returns
 * "success" (also treat "spam" as success in the UI so bots learn nothing).
 */
export async function submitLeadForm(
  form: HTMLFormElement,
  opts: { formType?: string; extraFields?: Record<string, string> } = {},
): Promise<LeadOutcome> {
  form.setAttribute("data-wlr-lead-handled", "");
  const analytics = leadFormAnalytics(form, opts.formType);
  const qualifiers = collectFormQualifiers(form);
  const fields: Record<string, string> = {};
  let honeypot = "";
  for (const el of fieldsOf(form)) {
    const kind = (el.type || "").toLowerCase();
    if ((kind === "checkbox" || kind === "radio") && !(el as HTMLInputElement).checked) continue;
    if (isHoneypot(el)) {
      honeypot = honeypot || String(el.value || "");
      continue;
    }
    if (kind === "hidden" && !el.name) continue;
    const value = String(el.value || "").slice(0, 2000);
    if (value) fields[(el.name || el.id || "field").slice(0, 80)] = value;
  }
  if (honeypot) {
    trackLeadFormError(analytics, { interaction_type: "spam_error", error_name: "honeypot_triggered", error_type: "bot_detected" }, qualifiers);
    return "spam";
  }
  const invalid = findLeadFormErrors(form);
  if (invalid) {
    trackLeadFormError(analytics, { interaction_type: "form_error", error_name: "field_validation_failed", error_type: invalid.type, field_id: invalid.field, error_count: invalid.count }, qualifiers);
    if (typeof form.reportValidity === "function") form.reportValidity();
    return "invalid";
  }
  try {
    const w = window as unknown as { __WLR_SITE_ID__?: string };
    const res = await fetch(leadEndpoint(form), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ siteId: w.__WLR_SITE_ID__ || location.hostname, fields: Object.assign(fields, opts.extraFields || {}), consentGranted: true, source: location.href }),
    });
    if (!res.ok) throw new Error("lead_submit_" + res.status);
    trackLeadFormResult(analytics, "successful", qualifiers);
    return "success";
  } catch {
    trackLeadFormError(analytics, { interaction_type: "system_error", error_name: "lead_form_submission_failed", error_type: navigator.onLine ? "js_exception" : "network_offline" }, qualifiers);
    return "error";
  }
}
