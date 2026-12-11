import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesNumberedServiceBento from "../../components/wlr-templates-local-services-numbered-service-bento";
import WlrTemplatesLocalServicesRuledInspectionWalkthrough from "../../components/wlr-templates-local-services-ruled-inspection-walkthrough";
import WlrTemplatesLocalServicesCompactBookingCta from "../../components/wlr-templates-local-services-compact-booking-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Local Services by Tidewater - Center",
  description:
    "Discover wlr templates/local services with Tidewater Pest & Wildlife Control. Offering verified quality and support in Charleston. Call us now.",
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesNumberedServiceBento />
      <WlrTemplatesLocalServicesRuledInspectionWalkthrough />
      <WlrTemplatesLocalServicesCompactBookingCta />
    </>
  );
}