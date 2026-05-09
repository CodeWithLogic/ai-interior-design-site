import ConsultationCta from "@/components/home/ConsultationCta";
import HeroSection from "@/components/home/HeroSection";
import ProcessSection from "@/components/home/ProcessSection";
import QuizPreviewSection from "@/components/home/QuizPreviewSection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import LocalBusinessJsonLd from "@/components/shared/LocalBusinessJsonLd";

export default function HomePage() {
  return (
    <main>
      <LocalBusinessJsonLd />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection compact />
      <QuizPreviewSection />
      <ProcessSection />
      <TestimonialsSection />
      <ConsultationCta />
    </main>
  );
}
