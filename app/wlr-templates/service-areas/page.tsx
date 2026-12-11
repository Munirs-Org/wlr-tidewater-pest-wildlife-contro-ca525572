import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceBento from "../../components/wlr-templates-service-areas-service-bento";
import WlrTemplatesServiceAreasInspectionWalkthrough from "../../components/wlr-templates-service-areas-inspection-walkthrough";
import WlrTemplatesServiceAreasBookingCta from "../../components/wlr-templates-service-areas-booking-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Tidewater | Wlr Templates/Service Areas (Overview)",
  description:
    "Discover wlr templates/service areas with Tidewater Pest & Wildlife Control. Serving Charleston with dependable solutions and client care. Call today.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceBento />
      <WlrTemplatesServiceAreasInspectionWalkthrough />
      <WlrTemplatesServiceAreasBookingCta />
    </>
  );
}