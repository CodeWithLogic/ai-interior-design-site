import { Star } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeader
          eyebrow="Client Notes"
          title="Premium work is felt in the quiet details."
          description="Clients come to us for refined visuals, but they stay for planning clarity, execution discipline, and spaces that remain easy to live in."
          align="center"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="rounded-lg border border-luxury-muted/75 bg-background py-0 shadow-[0_22px_60px_rgba(17,17,17,0.05)]"
            >
              <CardContent className="p-6 sm:p-7">
                <div className="flex gap-1 text-luxury-gold">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star
                      key={`${testimonial.name}-${index}`}
                      className="size-4 fill-current"
                    />
                  ))}
                </div>
                <blockquote className="mt-7 font-heading text-2xl leading-snug text-foreground">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <div className="mt-8 border-t border-luxury-muted pt-5">
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-foreground/58">
                    {testimonial.role}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
