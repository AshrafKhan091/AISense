import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import SportAnimals from "@/components/SportAnimals";
import IoTBackbone from "@/components/IoTBackbone";
import HealthIntelligence from "@/components/HealthIntelligence";
import PatentedTechnology from "@/components/PatentedTechnology";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <SportAnimals />
      <IoTBackbone />
      <HealthIntelligence />
      <PatentedTechnology />
      <CTA />
      <Footer />
    </div>
  );
}
