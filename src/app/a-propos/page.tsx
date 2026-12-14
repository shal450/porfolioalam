import { Suspense } from "react";
import AboutPageContent from "../../components/AboutPageContent";
import ServicesSection from "../../components/ServicesSection";

export default function AboutPage() {
  return (
    <main className="portfolio-page about-page">
      <AboutPageContent />
      <Suspense fallback={null}>
        <ServicesSection />
      </Suspense>
    </main>
  );
}
