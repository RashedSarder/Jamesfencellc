import { Contact } from "@/components/Contact";
import { EstimateSection } from "@/components/EstimateSection";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <Gallery />
      <Reviews />
      <ServiceArea />
      <EstimateSection />
      <Contact />
    </>
  );
}
