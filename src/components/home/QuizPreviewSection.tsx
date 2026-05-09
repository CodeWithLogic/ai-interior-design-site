import Link from "next/link";
import { ArrowRight, BrainCircuit, Palette, Sparkles } from "lucide-react";

import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";

const signals = [
  { label: "Mood", icon: Palette },
  { label: "Materials", icon: Sparkles },
  { label: "Lifestyle", icon: BrainCircuit },
];

export default function QuizPreviewSection() {
  return (
    <section className="bg-[#111111] py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <SectionHeader
            eyebrow="AI Style Intelligence"
            title="A sharper brief before your first design call."
            description="The quiz translates taste, room priorities, and timelines into a practical direction your designer can refine."
            tone="dark"
          />

          <div className="border border-white/12 bg-white/[0.04] p-5 shadow-[0_26px_80px_rgba(0,0,0,0.28)] sm:p-7">
            <div className="grid grid-cols-3 gap-3">
              {signals.map((signal) => {
                const Icon = signal.icon;

                return (
                  <div
                    key={signal.label}
                    className="grid aspect-square place-items-center border border-white/10 bg-white/[0.04] text-center"
                  >
                    <Icon className="mb-2 size-5 text-luxury-muted" />
                    <p className="text-xs uppercase tracking-[0.18em] text-white/68">
                      {signal.label}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="font-heading text-2xl">
                Your result becomes a moodboard prompt, palette, and consultation
                agenda.
              </p>
              <Button
                asChild
                className="mt-6 h-12 rounded-full bg-white px-6 text-[#111111] hover:bg-luxury-muted"
              >
                <Link href="/quiz">
                  Start Quiz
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
