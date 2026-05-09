import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { PROCESS_STEPS } from "@/lib/constants";

export default function ProcessSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <SectionHeader
            eyebrow="Method"
            title="A calmer way to plan a premium home."
            description="The process is structured enough for clarity and flexible enough for personal taste, site discoveries, and evolving priorities."
          />

          <div className="grid gap-4">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.title}
                className="grid gap-5 border-b border-luxury-muted py-6 first:pt-0 sm:grid-cols-[5rem_1fr]"
              >
                <p className="font-heading text-4xl text-luxury-gold/80">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-heading text-2xl font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/64">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
