import Link from "next/link";
import { Building2, Hammer, Home, Sparkles } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { SERVICES } from "@/lib/constants";

const serviceIcons = {
  home: Home,
  hammer: Hammer,
  sparkles: Sparkles,
  building: Building2,
};

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:items-end">
          <SectionHeader
            eyebrow="Services"
            title="Complete interior direction, from first idea to final styling."
            description="Every engagement begins with lifestyle clarity and ends with a design system your vendors can execute with confidence."
          />
          <div className="lg:justify-self-end">
            <Link
              href="/services"
              className="inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-luxury-gold transition hover:text-foreground"
            >
              Explore Services
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = serviceIcons[service.icon];

            return (
              <Card
                key={service.title}
                className="rounded-lg border border-luxury-muted/75 bg-white/70 py-0 shadow-[0_24px_70px_rgba(17,17,17,0.06)]"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="mb-8 grid size-12 place-items-center rounded-full bg-luxury-muted/60 text-luxury-gold">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-heading text-2xl font-medium">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-foreground/65">
                    {service.summary}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-luxury-muted px-3 py-1 text-xs text-foreground/62"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
