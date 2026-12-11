import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactRequest from "../components/contact-request";
import ContactServiceAreaBand from "../components/contact-service-area-band";

export const metadata: Metadata = {
  title: "Contact Tidewater Pest & Wildlife Control — Center",
  description:
    "Discover contact tidewater pest & wildlife control with Tidewater Pest & Wildlife Control. Providing verified options across Charleston. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactRequest />
      <ContactServiceAreaBand />
    </>
  );
}
