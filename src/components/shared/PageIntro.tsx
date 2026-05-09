import Container from "@/components/shared/Container";
import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export default function PageIntro({
  eyebrow,
  title,
  description,
  className,
}: PageIntroProps) {
  return (
    <section className={cn("bg-background pb-14 pt-32 sm:pt-36", className)}>
      <Container>
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-luxury-gold">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-heading text-5xl font-medium leading-tight text-balance sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/65 sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
