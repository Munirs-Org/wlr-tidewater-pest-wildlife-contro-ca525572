import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasCommunityBento from "../components/service-areas-community-bento";
import ServiceAreasRuledServices from "../components/service-areas-ruled-services";
import ServiceAreasVisitWalkthrough from "../components/service-areas-visit-walkthrough";

export const metadata: Metadata = {
  title: "Residential Pest Control Service Areas | Tidewater",
  description:
    "Discover residential pest control service areas with Tidewater Pest & Wildlife Control. Providing verified options across Charleston. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasCommunityBento />
      <ServiceAreasRuledServices />
      <ServiceAreasVisitWalkthrough />
    </>
  );
}
