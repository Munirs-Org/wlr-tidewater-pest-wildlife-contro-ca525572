import HomeBookingCta from "./components/home-booking-cta";
import HomeFaqBand from "./components/home-faq-band";
import HomeHero from "./components/home-hero";
import HomeInspectionWalkthrough from "./components/home-inspection-walkthrough";
import HomeRuledTrust from "./components/home-ruled-trust";
import HomeServiceAreaStrip from "./components/home-service-area-strip";
import HomeServiceBento from "./components/home-service-bento";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceBento />
      <HomeRuledTrust />
      <HomeInspectionWalkthrough />
      <HomeServiceAreaStrip />
      <HomeFaqBand />
      <HomeBookingCta />
    </>
  );
}
