import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesServiceBento from "../components/services-service-bento";
import ServicesRuledServiceProof from "../components/services-ruled-service-proof";
import ServicesInspectionSplit from "../components/services-inspection-split";
import ServicesConversionBand from "../components/services-conversion-band";

export const metadata: Metadata = {
  title: "Tidewater | Residential Pest Control Services (HQ)",
  description:
    "Discover residential pest control services with Tidewater Pest & Wildlife Control. Offering verified quality and support in Charleston. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesServiceBento />
      <ServicesRuledServiceProof />
      <ServicesInspectionSplit />
      <ServicesConversionBand />
    </>
  );
}
