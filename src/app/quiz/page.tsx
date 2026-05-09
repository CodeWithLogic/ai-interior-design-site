import type { Metadata } from "next";

import StyleQuiz from "@/components/quiz/StyleQuiz";
import Container from "@/components/shared/Container";
import PageIntro from "@/components/shared/PageIntro";

export const metadata: Metadata = {
  title: "AI Style Quiz",
  description:
    "Take the AI interior style quiz and receive a luxury design direction, palette, and consultation brief.",
};

export default function QuizPage() {
  return (
    <main>
      <PageIntro
        eyebrow="AI Style Quiz"
        title="Find the interior direction that fits how you live."
        description="Answer a few focused questions and receive a premium style recommendation that can guide your WhatsApp consultation."
      />
      <section className="bg-background pb-20 sm:pb-24 lg:pb-28">
        <Container className="max-w-4xl">
          <StyleQuiz />
        </Container>
      </section>
    </main>
  );
}
