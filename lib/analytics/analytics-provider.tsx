"use client";

import { useEffect } from "react";
import { initTracking, trackLeadFormError, trackLeadFormResult } from "./track";
import { collectFormQualifiers, initExtendedTracking, trackEcommerce } from "./track-extended";
import { findLeadFormErrors, leadFormAnalytics } from "./lead-form";

export function AnalyticsProvider({ currency = "USD" }: { currency?: string }): null {
  useEffect(() => {
    const stopCore = initTracking();
    const stopExt = initExtendedTracking({ currency });
    // The automatic lead forwarder (lib/bind-analytics) reports outcomes for forms that do not use
    // submitLeadForm() through these exact framework helpers (§8), so every lead form is covered.
    (window as unknown as { __wlrLead?: unknown }).__wlrLead = {
      analytics: leadFormAnalytics,
      errors: findLeadFormErrors,
      result: trackLeadFormResult,
      error: trackLeadFormError,
      qualifiers: collectFormQualifiers,
      ecommerce: trackEcommerce,
    };
    return () => {
      stopExt?.();
      stopCore?.();
    };
  }, [currency]);
  return null;
}
