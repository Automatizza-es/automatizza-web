import { AboutSection } from "@/components/home/AboutSection";
import { CalculatorSection } from "@/components/home/CalculatorSection";
import { ChangeShowcaseSection } from "@/components/home/ChangeShowcaseSection";
import { ContactSection } from "@/components/home/ContactSection";
import { EditorialMotion } from "@/components/home/EditorialMotion";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Header } from "@/components/layout/Header";
import { LegacyContactRedirect } from "@/components/contact/LegacyContactRedirect";
import { SiteIdentityStructuredData } from "@/components/seo/SiteIdentityStructuredData";
import { privacyPolicy } from "@/content/privacy";

// Cambiar a true para recuperar la sección, conservada con sus estilos y animaciones.
const showProcessSection = false;

export default function Home() {
  return (
    <>
      <SiteIdentityStructuredData />
      <LegacyContactRedirect />
      <EditorialMotion />
      <Header redesign overlayHero />
      <main>
        <HeroSection />
        <ChangeShowcaseSection />
        <ProjectsSection />
        <ServicesSection />
        {showProcessSection && <ProcessSection />}
        <CalculatorSection />
        <AboutSection companyName={privacyPolicy.legalName} />
        <FaqSection />
      </main>
      <ContactSection />
    </>
  );
}
