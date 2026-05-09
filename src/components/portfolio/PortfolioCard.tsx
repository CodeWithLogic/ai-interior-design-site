"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import type { PortfolioProject } from "@/types/content";
import { cn } from "@/lib/utils";

const aspectClass = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[5/3]",
  square: "aspect-square",
};

type PortfolioCardProps = {
  project: PortfolioProject;
  index: number;
};

export default function PortfolioCard({ project, index }: PortfolioCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.18) }}
      className="group break-inside-avoid overflow-hidden bg-white shadow-[0_22px_70px_rgba(17,17,17,0.08)]"
    >
      <div className={cn("relative overflow-hidden", aspectClass[project.aspect])}>
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.62))] opacity-90 transition group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/72">
            {project.category} / {project.year}
          </p>
          <h3 className="mt-2 font-heading text-3xl font-medium">
            {project.title}
          </h3>
        </div>
      </div>
      <div className="border border-t-0 border-luxury-muted/80 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-luxury-gold">
          {project.location}
        </p>
        <p className="mt-3 text-sm leading-7 text-foreground/64">
          {project.description}
        </p>
      </div>
    </motion.article>
  );
}
