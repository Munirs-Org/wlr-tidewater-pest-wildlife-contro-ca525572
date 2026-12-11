import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutServiceBento from "../components/about-service-bento";
import AboutRuledTrustBand from "../components/about-ruled-trust-band";
import AboutInspectionWalkthrough from "../components/about-inspection-walkthrough";
import AboutClosingCta from "../components/about-closing-cta";

export const metadata: Metadata = {
  title: "About Tidewater Pest & Wildlife Control: Tidewater",
  description:
    "Discover about tidewater pest & wildlife control with Tidewater Pest & Wildlife Control. Providing verified options across Charleston. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutServiceBento />
      <AboutRuledTrustBand />
      <AboutInspectionWalkthrough />
      <AboutClosingCta />
    </>
  );
}
