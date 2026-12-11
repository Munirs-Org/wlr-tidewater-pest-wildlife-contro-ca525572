import type { Metadata } from "next";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesServiceBento from "../../components/wlr-templates-services-service-bento";
import WlrTemplatesServicesInspectionWalkthrough from "../../components/wlr-templates-services-inspection-walkthrough";
import WlrTemplatesServicesCta from "../../components/wlr-templates-services-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Tidewater | Wlr Templates/Services (Official Site)",
  description:
    "Discover wlr templates/services with Tidewater Pest & Wildlife Control. Delivering dependable quality and verified care in Charleston. Call us now.",
};

export default function WlrTemplatesServicesPage() {
  return (
    <>
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesServiceBento />
      <WlrTemplatesServicesInspectionWalkthrough />
      <WlrTemplatesServicesCta />
    </>
  );
}