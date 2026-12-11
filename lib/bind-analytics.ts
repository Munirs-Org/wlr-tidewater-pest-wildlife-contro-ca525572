// A55 + ANALYTICS-FW-1: GA4 binding resolved at BUILD time from DB truth (empty = honest dormant).
// Interaction tracking lives in lib/analytics/track.ts (framework v2.1); this file never pushes
// click/submit events. wlrTrack only accepts framework event names and adds the v2.1 envelope.
export const GA4_MEASUREMENT_ID = "" as const;

const SCHEMA_VERSION = "2.1";
const FRAMEWORK_EVENTS: readonly string[] = ["content_interaction","navigation_interaction","form_interaction","error_interaction","user_interaction","feature_interaction","generate_lead","view_item_list","select_item","view_item","add_to_wishlist","add_to_cart","remove_from_cart","view_cart","begin_checkout","add_shipping_info","add_payment_info","purchase","view_promotion","select_promotion"];

interface WlrAnalyticsState {
  schemaVersion: string;
  measurementId: string;
  initialized: boolean;
  leadForwarding?: boolean;
}

function eventId(): string {
  const c = typeof crypto !== "undefined" ? (crypto as Crypto & { randomUUID?: () => string }) : undefined;
  return "evt_" + (c && typeof c.randomUUID === "function" ? c.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2));
}

function frameworkPush(layer: unknown[], event: string, payload: Record<string, unknown> = {}): void {
  if (FRAMEWORK_EVENTS.indexOf(event) < 0) return;
  const out: Record<string, unknown> = { event };
  for (const [k, v] of Object.entries(payload)) if (v !== undefined && v !== "") out[k] = v;
  out.event_id = eventId();
  out._schema_version = SCHEMA_VERSION;
  out.dispatch_source = "client";
  if (typeof location !== "undefined") out.page_location = location.origin + location.pathname;
  layer.push(out);
}

type LeadHelpers = {
  analytics: (form: HTMLFormElement, fallbackType?: string) => Record<string, unknown>;
  errors: (form: HTMLFormElement) => { field: string; type: string; count: number } | null;
  result: (a: Record<string, unknown>, r: "successful" | "failure", extra?: Record<string, unknown>) => void;
  error: (a: Record<string, unknown>, e: Record<string, unknown>, extra?: Record<string, unknown>) => void;
  qualifiers: (form: HTMLFormElement) => Record<string, unknown>;
};

function leadHelpers(): LeadHelpers | null {
  const l = (window as unknown as { __wlrLead?: LeadHelpers }).__wlrLead;
  return l && typeof l.result === "function" ? l : null;
}

function leadFormKey(form: HTMLFormElement): string {
  const rawKey = form.getAttribute("data-wlr-form") || form.getAttribute("data-analytics-form-id") || form.getAttribute("name") || form.getAttribute("id") || "contact";
  return rawKey === "form" ? "contact" : rawKey.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) || "contact";
}

function guessLeadType(form: HTMLFormElement): string {
  const k = (leadFormKey(form) + " " + (typeof location !== "undefined" ? location.pathname : "")).toLowerCase();
  return /quote|estimate/.test(k) ? "quote" : /newsletter|subscribe/.test(k) ? "newsletter" : /contact/.test(k) ? "contact" : "lead";
}

function isSearchForm(form: HTMLFormElement): boolean {
  return form.getAttribute("role") === "search" || !!form.querySelector('input[type="search"]');
}

/** Lead forwarder + §8 outcome tracking for forms that do not call submitLeadForm() themselves. */
function forwardLeadSubmission(form: HTMLFormElement): void {
  if (typeof fetch !== "function" || typeof form.querySelectorAll !== "function") return;
  if (form.hasAttribute("data-wlr-lead-handled") || isSearchForm(form)) return;
  try {
    const formKey = leadFormKey(form);
    const fields: Record<string, string> = {};
    let honeypot = "";
    const controls = form.querySelectorAll("input, textarea, select");
    for (let i = 0; i < controls.length; i++) {
      const el = controls[i] as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      if (el.disabled) continue;
      const t = (el.type || "").toLowerCase();
      if (t === "submit" || t === "button" || t === "reset" || t === "image" || t === "password" || t === "file") continue;
      if ((t === "checkbox" || t === "radio") && !(el as HTMLInputElement).checked) continue;
      const rawName = el.name || el.id || el.getAttribute("aria-label") || el.getAttribute("placeholder") || t || `field_${i}`;
      const key = rawName.trim().slice(0, 80);
      if (!key) continue;
      if (key === "company_website" || key.startsWith("_") || el.hasAttribute("data-honeypot")) {
        honeypot = honeypot || String(el.value || "");
        continue;
      }
      if (t === "hidden") continue;
      const val = String(el.value || "").slice(0, 2000);
      if (val.length > 0) fields[key] = val;
    }
    if (Object.keys(fields).length === 0) return;
    const lead = leadHelpers();
    const analytics = lead ? lead.analytics(form, guessLeadType(form)) : null;
    const extra = lead ? lead.qualifiers(form) : {};
    if (honeypot) {
      if (lead && analytics) lead.error(analytics, { interaction_type: "spam_error", error_name: "honeypot_triggered", error_type: "bot_detected" }, extra);
      return;
    }
    const w = window as unknown as { __WLR_LAUNCHPAD_ORIGIN__?: string; __WLR_SITE_ID__?: string };
    const loc = typeof location !== "undefined" ? location : null;
    const origin =
      w.__WLR_LAUNCHPAD_ORIGIN__ ||
      (loc && (loc.hostname === "localhost" || loc.hostname === "127.0.0.1") ? "http://localhost:3000" : "https://wlr-launchpad-blush.vercel.app");
    const siteRef = w.__WLR_SITE_ID__ || (loc ? loc.hostname : "unknown");
    const failed = () => {
      if (lead && analytics) lead.error(analytics, { interaction_type: "system_error", error_name: "lead_form_submission_failed", error_type: typeof navigator !== "undefined" && navigator.onLine === false ? "network_offline" : "js_exception" }, extra);
    };
    fetch(`${origin}/api/leads/${encodeURIComponent(formKey)}/submit`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ siteId: siteRef, fields, consentGranted: true, source: loc ? loc.href : undefined }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) return failed();
        if (lead && analytics) lead.result(analytics, "successful", extra);
      })
      .catch(failed);
  } catch {
    // never break the page's own form UX
  }
}

/** Browser validation blocked a submit (forms without noValidate): one §8 form_error per attempt. */
function reportInvalidLeadForm(form: HTMLFormElement): void {
  if (form.hasAttribute("data-wlr-lead-handled") || isSearchForm(form)) return;
  const f = form as HTMLFormElement & { __wlrInvalidAt?: number };
  const now = Date.now();
  if (f.__wlrInvalidAt && now - f.__wlrInvalidAt < 400) return;
  f.__wlrInvalidAt = now;
  setTimeout(() => {
    const lead = leadHelpers();
    const errs = lead ? lead.errors(form) : null;
    if (!lead || !errs) return;
    lead.error(lead.analytics(form, guessLeadType(form)), { interaction_type: "form_error", error_name: "field_validation_failed", error_type: errs.type, field_id: errs.field, error_count: errs.count }, lead.qualifiers(form));
  }, 0);
}

export function bindAnalytics(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as typeof window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __wlrAnalytics?: WlrAnalyticsState;
    wlrTrack?: (event: string, payload?: Record<string, unknown>) => void;
  };
  const layer = (w.dataLayer = w.dataLayer || []);
  const gtag = (w.gtag = w.gtag || function () { layer.push(arguments); });
  const state = (w.__wlrAnalytics = w.__wlrAnalytics || { schemaVersion: SCHEMA_VERSION, measurementId: GA4_MEASUREMENT_ID, initialized: false });
  if (!state.initialized) {
    state.initialized = true;
    gtag("js", new Date());
    if (state.measurementId) gtag("config", state.measurementId);
  }
  w.wlrTrack = (event: string, payload: Record<string, unknown> = {}): void => frameworkPush(layer, event, payload);
  if (typeof document !== "undefined" && !state.leadForwarding) {
    state.leadForwarding = true;
    document.addEventListener("submit", (evt: Event) => {
      const t = evt.target as Element | null;
      const form = t && typeof t.closest === "function" ? (t.closest("form") as HTMLFormElement | null) : null;
      if (form) forwardLeadSubmission(form);
    }, true);
    document.addEventListener("invalid", (evt: Event) => {
      const t = evt.target as Element | null;
      const form = t && typeof t.closest === "function" ? (t.closest("form") as HTMLFormElement | null) : null;
      if (form) reportInvalidLeadForm(form);
    }, true);
  }
  return true;
}

export function analyticsBootstrapScript(options: { environment?: string; measurementId?: string } = {}): string {
  const measurementId = options.measurementId ?? GA4_MEASUREMENT_ID;
  const state = { schemaVersion: SCHEMA_VERSION, measurementId, initialized: false };
  const transport = measurementId ? `gtag('config',${JSON.stringify(measurementId)});` : "";
  return [
    "window.dataLayer=window.dataLayer||[];",
    "var gtag=window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};",
    `window.__wlrAnalytics=window.__wlrAnalytics||${JSON.stringify(state)};`,
    `var _wlrEv=${JSON.stringify(FRAMEWORK_EVENTS)};`,
    "window.wlrTrack=function(ev,p){if(_wlrEv.indexOf(ev)<0)return;var o={event:ev};p=p||{};for(var k in p){if(p[k]!==undefined&&p[k]!=='')o[k]=p[k];}o.event_id='evt_'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2));o._schema_version='2.1';o.dispatch_source='client';o.page_location=location.origin+location.pathname;window.dataLayer.push(o);};",
    `if(!window.__wlrAnalytics.initialized){window.__wlrAnalytics.initialized=true;gtag('js',new Date());${transport}}`,
    "if(typeof document!=='undefined'&&!window.__wlrAnalytics.leadForwarding){window.__wlrAnalytics.leadForwarding=true;",
    "function _L(){var l=window.__wlrLead;return l&&typeof l.result==='function'?l:null;}",
    "function _key(f){var rk=f.getAttribute('data-wlr-form')||f.getAttribute('data-analytics-form-id')||f.getAttribute('name')||f.getAttribute('id')||'contact';if(typeof rk!=='string')rk='contact';return (rk==='form'?'contact':rk.replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,64))||'contact';}",
    "function _type(f){var k=(_key(f)+' '+location.pathname).toLowerCase();return /quote|estimate/.test(k)?'quote':/newsletter|subscribe/.test(k)?'newsletter':/contact/.test(k)?'contact':'lead';}",
    "function _skip(f){return f.hasAttribute('data-wlr-lead-handled')||f.getAttribute('role')==='search'||!!f.querySelector('input[type=\"search\"]');}",
    "function _fwd(f){if(typeof fetch!=='function'||typeof f.querySelectorAll!=='function'||_skip(f))return;try{var fk=_key(f);var fd={},hp='',cs=f.querySelectorAll('input,textarea,select');for(var i=0;i<cs.length;i++){var el=cs[i];if(el.disabled)continue;var t=(el.type||'').toLowerCase();if(t==='submit'||t==='button'||t==='reset'||t==='image'||t==='password'||t==='file')continue;if((t==='checkbox'||t==='radio')&&!el.checked)continue;var k=(el.name||el.id||el.getAttribute('aria-label')||el.getAttribute('placeholder')||t||('field_'+i)).trim().slice(0,80);if(!k)continue;if(k==='company_website'||k.charAt(0)==='_'||el.hasAttribute('data-honeypot')){hp=hp||String(el.value||'');continue;}if(t==='hidden')continue;var v=String(el.value||'').slice(0,2000);if(v.length>0)fd[k]=v;}if(Object.keys(fd).length===0)return;var L=_L(),A=L?L.analytics(f,_type(f)):null,X=L?L.qualifiers(f):{};if(hp){if(L)L.error(A,{interaction_type:'spam_error',error_name:'honeypot_triggered',error_type:'bot_detected'},X);return;}var loc=location;var orig=window.__WLR_LAUNCHPAD_ORIGIN__||(loc.hostname==='localhost'||loc.hostname==='127.0.0.1'?'http://localhost:3000':'https://wlr-launchpad-blush.vercel.app');var sr=window.__WLR_SITE_ID__||loc.hostname;var fail=function(){if(L)L.error(A,{interaction_type:'system_error',error_name:'lead_form_submission_failed',error_type:navigator.onLine===false?'network_offline':'js_exception'},X);};fetch(orig+'/api/leads/'+encodeURIComponent(fk)+'/submit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({siteId:sr,fields:fd,consentGranted:true,source:loc.href}),keepalive:true}).then(function(r){if(!r.ok)return fail();if(L)L.result(A,'successful',X);}).catch(fail);}catch(err){}}",
    "document.addEventListener('submit',function(e){var f=e.target&&e.target.closest?e.target.closest('form'):null;if(f)_fwd(f);},true);",
    "document.addEventListener('invalid',function(e){var f=e.target&&e.target.closest?e.target.closest('form'):null;if(!f||_skip(f))return;var n=Date.now();if(f.__wlrInvalidAt&&n-f.__wlrInvalidAt<400)return;f.__wlrInvalidAt=n;setTimeout(function(){var L=_L(),er=L?L.errors(f):null;if(!L||!er)return;L.error(L.analytics(f,_type(f)),{interaction_type:'form_error',error_name:'field_validation_failed',error_type:er.type,field_id:er.field,error_count:er.count},L.qualifiers(f));},0);},true);",
    "}",
  ].join("");
}
