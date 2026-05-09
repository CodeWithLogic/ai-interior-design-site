"use client";

import { useMemo, useState } from "react";

import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import PortfolioFilter from "@/components/portfolio/PortfolioFilter";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
} from "@/lib/constants";
import type { PortfolioCategory } from "@/types/content";

type PortfolioSectionProps = {
  compact?: boolean;
};

export default function PortfolioSection({ compact = false }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | "All">(
    "All"
  );

  const projects = useMemo(() => {
    if (activeCategory === "All") {
      return compact ? PORTFOLIO_PROJECTS.slice(0, 5) : PORTFOLIO_PROJECTS;
    }

    return PORTFOLIO_PROJECTS.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory, compact]);

  return (
    <section id="portfolio" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:items-end">
          <SectionHeader
            eyebrow="Portfolio"
            title="Rooms with restraint, warmth, and a strong point of view."
            description="A selection of residences, apartments, villas, and boutique spaces designed for atmosphere and everyday use."
          />
          <div className="lg:justify-self-end">
            <PortfolioFilter
              categories={PORTFOLIO_CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>
        </div>

        <div className="mt-12 columns-1 gap-5 space-y-5 md:columns-2 xl:columns-3">
          {projects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
