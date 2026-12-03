import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ProblemProcess from "@/components/home/ProblemProcess";
import PricingPreview from "@/components/home/PricingPreview";
import ContactForm from "@/components/home/ContactForm";
import HowItWorks from "@/components/home/HowItWorks";
import AboutUs from "@/components/home/AboutUs";
import VideoShowcase from "@/components/home/VideoShowcase";
import Gallery from "@/components/home/Gallery";
import CTASection from "@/components/home/CTASection";
import EmergencyGuide from "@/components/home/EmergencyGuide";
import { company } from "@/data/company";

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${company.seo.domain}/#webpage`,
  url: company.seo.domain,
  name: "Rohrreinigung Kraft für Amberg und die Oberpfalz",
  inLanguage: "de",
  about: { "@id": `${company.seo.domain}/#organization` },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <HeroSection />

      <VideoShowcase />

      <ProblemProcess />

      <PricingPreview />

      <ContactForm />

      <HowItWorks />

      <EmergencyGuide />

      <AboutUs />

      <Gallery />

      <CTASection />
    </>
  );
}
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
