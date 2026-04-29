import { AboutSection } from "@/components/landing/AboutSection";
import { ClientsSection } from "@/components/landing/ClientsSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { Footer } from "@/components/landing/Footer";
import { GallerySection } from "@/components/landing/GallerySection";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { MonitoringSection } from "@/components/landing/MonitoringSection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { SolutionsSection } from "@/components/landing/SolutionsSection";
import { SummarySection } from "@/components/landing/SummarySection";
import { neutechLanding } from "@/content/neutechLanding";

export default function Home() {
  return (
    <>
      <Header content={neutechLanding} />
      <main>
        <HeroSection hero={neutechLanding.hero} contact={neutechLanding.contact} />
        <SummarySection cards={neutechLanding.summaryCards} />
        <AboutSection about={neutechLanding.about} contact={neutechLanding.contact} />
        <ClientsSection clients={neutechLanding.clients} brands={neutechLanding.brands} />
        <SolutionsSection solutions={neutechLanding.solutions} />
        <ServicesSection services={neutechLanding.services} />
        <MonitoringSection monitoring={neutechLanding.monitoring} contact={neutechLanding.contact} />
        <GallerySection gallery={neutechLanding.gallery} />
        <ContactSection contact={neutechLanding.contact} />
      </main>
      <Footer content={neutechLanding} />
    </>
  );
}
