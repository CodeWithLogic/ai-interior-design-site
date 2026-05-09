import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.28em]",
          tone === "dark" ? "text-luxury-muted" : "text-luxury-gold"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-heading text-4xl font-medium leading-tight text-balance sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-8 sm:text-lg",
            tone === "dark" ? "text-white/65" : "text-foreground/65"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
