"use client";

import type { PortfolioCategory } from "@/types/content";
import { cn } from "@/lib/utils";

type PortfolioFilterProps = {
  categories: PortfolioCategory[];
  activeCategory: PortfolioCategory | "All";
  onChange: (category: PortfolioCategory | "All") => void;
};

export default function PortfolioFilter({
  categories,
  activeCategory,
  onChange,
}: PortfolioFilterProps) {
  const filters: Array<PortfolioCategory | "All"> = ["All", ...categories];

  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
      aria-label="Portfolio filters"
    >
      {filters.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={cn(
            "h-10 shrink-0 rounded-full border px-4 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold",
            activeCategory === category
              ? "border-foreground bg-foreground text-white"
              : "border-luxury-muted bg-white/70 text-foreground/65 hover:border-luxury-gold hover:text-foreground"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
