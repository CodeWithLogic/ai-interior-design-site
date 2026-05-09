"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import { COMPANY, HERO_IMAGE, HERO_STATS, WHATSAPP_URL } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[88svh] overflow-hidden bg-[#111111] pt-28 text-white">
      <Image
        src={HERO_IMAGE}
        alt="Luxury living room with warm stone, custom furniture, and soft natural light"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72),rgba(0,0,0,0.38)_48%,rgba(0,0,0,0.12))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),rgba(0,0,0,0.12)_34%,rgba(0,0,0,0.74))]" />

      <Container className="relative z-10 flex min-h-[calc(88svh-7rem)] flex-col justify-end pb-10 sm:pb-14 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-luxury-muted sm:text-sm">
            Luxury Interior Design Studio
          </p>
          <h1 className="mt-5 font-heading text-5xl font-medium leading-[0.95] text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            Timeless homes for modern Indian living.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            {COMPANY.name} creates cinematic, minimal, and deeply personal
            interiors for residences, apartments, villas, and boutique spaces.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              className="h-12 rounded-full bg-white px-6 text-[#111111] hover:bg-luxury-muted"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" />
                Book WhatsApp Consultation
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-white/35 bg-white/10 px-6 text-white backdrop-blur-md hover:bg-white hover:text-[#111111]"
            >
              <Link href="/quiz">
                Take Style Quiz
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-12 grid gap-3 border-t border-white/18 pt-6 sm:grid-cols-3 lg:max-w-3xl"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl text-luxury-muted">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/54">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
