/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Tidewater Pest & Wildlife Control",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Services","href":"/services"},{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Service Areas","href":"/service-areas"},{"label":"FAQ","href":"/faq"}] },
    cta: {"label":"Book a Free Inspection","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    headerBackground: "#f7f5ef",
    navAlignment: "center",
  },
  footer: {
    siteName: "Tidewater Pest & Wildlife Control",
    columns: [{"title":"Services","links":[{"label":"All Services","href":"/services"},{"label":"FAQ","href":"/faq"}]},{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Charleston, SC","href":"/contact?area=charleston"},{"label":"Mount Pleasant, SC","href":"/contact?area=mount-pleasant"},{"label":"Summerville, SC","href":"/contact?area=summerville"},{"label":"James Island, SC","href":"/contact?area=james-island"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Licensed residential pest control: termite inspections, mosquito control, rodent exclusion, bed bug treatment, and wildlife removal for homes across the Lowcountry. Based in Charleston, SC.",
    contact: {"serviceAreas":["Charleston, SC","Mount Pleasant, SC","Summerville, SC","James Island, SC"]},
    legal: "© 2026 Tidewater Pest & Wildlife Control. All rights reserved.",
  },
};
