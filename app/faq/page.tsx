import type { Metadata } from "next";
import FaqHero from "../components/faq-hero";
import FaqNumberedFaq from "../components/faq-numbered-faq";
import FaqConversionBand from "../components/faq-conversion-band";

export const metadata: Metadata = {
  title: "Residential Pest Control FAQ by Tidewater - Center",
  description:
    "Discover residential pest control faq with Tidewater Pest & Wildlife Control. Offering verified quality and support in Charleston. Call us now.",
};

export default function FaqPage() {
  return (
    <>
      <FaqHero />
      <FaqNumberedFaq />
      <FaqConversionBand />
    </>
  );
}
