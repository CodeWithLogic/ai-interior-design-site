import type { Metadata } from "next";
import { Building2, Hammer, Home, Sparkles } from "lucide-react";

import ConsultationCta from "@/components/home/ConsultationCta";
import Container from "@/components/shared/Container";
import PageIntro from "@/components/shared/PageIntro";
import { Card, CardContent } from "@/components/ui/card";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full home interiors, luxury renovations, AI style direction, and boutique commercial interior design services.",
};

const serviceIcons = {
  home: Home,
  hammer: Hammer,
  sparkles: Sparkles,
  building: Building2,
};

export default function ServicesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Services"
        title="Interior design services for refined homes and premium spaces."
        description="Choose a complete design engagement or a focused scope. Every service is structured for clear decisions, premium materials, and execution-ready direction."
      />
      <section className="bg-background pb-20 sm:pb-24 lg:pb-28">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {SERVICES.map((service) => {
              const Icon = serviceIcons[service.icon];

              return (
                <Card
                  key={service.title}
                  className="rounded-lg border border-luxury-muted/75 bg-white py-0 shadow-[0_24px_70px_rgba(17,17,17,0.06)]"
                >
                  <CardContent className="p-6 sm:p-8">
                    <Icon className="size-7 text-luxury-gold" />
                    <h2 className="mt-7 font-heading text-3xl font-medium">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-foreground/65">
                      {service.summary}
                    </p>
                    <ul className="mt-7 space-y-3 text-sm text-foreground/70">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="border-t border-luxury-muted pt-3"
                        >
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
      <ConsultationCta />
    </main>
  );
}
