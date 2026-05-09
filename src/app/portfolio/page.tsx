import type { Metadata } from "next";

import BeforeAfterSlider from "@/components/portfolio/BeforeAfterSlider";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import Container from "@/components/shared/Container";
import PageIntro from "@/components/shared/PageIntro";
import SectionHeader from "@/components/shared/SectionHeader";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Luxury interior design portfolio featuring residences, apartments, villas, and boutique spaces by Faiz Interior Studio.",
};

const beforeImage =
  "https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1400&q=80";
const afterImage =
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80";

export default function PortfolioPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Portfolio"
        title="Premium spaces designed with atmosphere and discipline."
        description={`Explore selected residential and boutique interiors by ${COMPANY.name}. Each project is shaped around lifestyle, light, material, and long-term comfort.`}
      />
      <PortfolioSection />
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <SectionHeader
              eyebrow="Transformation"
              title="A design direction changes how a room works, not only how it looks."
              description="Use the slider as a simple preview of how layout clarity, material restraint, and lighting can shift a space from ordinary to intentional."
            />
            <BeforeAfterSlider
              beforeImage={beforeImage}
              afterImage={afterImage}
              beforeAlt="Before interior room with basic finishes"
              afterAlt="After interior room with warm luxury finishes"
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
