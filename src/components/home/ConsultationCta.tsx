import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { COMPANY, WHATSAPP_URL } from "@/lib/constants";

const ctaImage =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80";

export default function ConsultationCta() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="relative isolate overflow-hidden bg-[#111111] px-6 py-16 text-white shadow-[0_30px_90px_rgba(17,17,17,0.18)] sm:px-10 lg:px-14">
          <Image
            src={ctaImage}
            alt="Elegant interior consultation table with samples and warm lighting"
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,0.92),rgba(17,17,17,0.68),rgba(17,17,17,0.35))]" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-luxury-muted">
                Consultation
              </p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-medium leading-tight text-balance sm:text-5xl lg:text-6xl">
                Share your site, taste, and timeline. We will shape the first direction.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
                Book a WhatsApp consultation with {COMPANY.name}. Bring your
                floor plan, room photos, or a short wish list.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                asChild
                className="h-12 rounded-full bg-white px-6 text-[#111111] hover:bg-luxury-muted"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" />
                  Book on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-white/5 px-6 text-white hover:bg-white hover:text-[#111111]"
              >
                <Link href="/portfolio">
                  View Portfolio
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
