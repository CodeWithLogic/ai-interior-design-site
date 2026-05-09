"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, RotateCcw, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, QUIZ_QUESTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Answers = Record<string, string>;

type StyleRecommendation = {
  styleName: string;
  summary: string;
  palette: string[];
  priorities: string[];
  prompt: string;
};

const fallbackRecommendation: StyleRecommendation = {
  styleName: "Quiet Luxe",
  summary:
    "A warm minimalist direction with natural stone, textured fabrics, tailored lighting, and concealed storage.",
  palette: ["Ivory", "Warm beige", "Soft gold", "Charcoal"],
  priorities: ["Layered lighting", "Custom storage", "Durable premium materials"],
  prompt:
    "Luxury warm minimalist Indian home interior, natural stone, linen, oak, soft gold accents, cinematic lighting.",
};

function getSelectedValues(answers: Answers) {
  return QUIZ_QUESTIONS.flatMap((question) => {
    const answerId = answers[question.id];
    const option = question.options.find((item) => item.id === answerId);

    return option ? [option.value] : [];
  });
}

function getAnswerSummary(answers: Answers) {
  return QUIZ_QUESTIONS.flatMap((question) => {
    const answerId = answers[question.id];
    const option = question.options.find((item) => item.id === answerId);

    return option ? [`${question.question}: ${option.label}`] : [];
  }).join("\n");
}

function getStyleResultWhatsappUrl(
  recommendation: StyleRecommendation,
  answers: Answers
) {
  const answerSummary = getAnswerSummary(answers);
  const message = [
    `Hello ${COMPANY.name}, I completed the AI Style Quiz.`,
    "",
    `Style result: ${recommendation.styleName}`,
    `Summary: ${recommendation.summary}`,
    `Palette: ${recommendation.palette.join(", ")}`,
    `Priorities: ${recommendation.priorities.join(", ")}`,
    "",
    "Quiz answers:",
    answerSummary,
    "",
    "Please help me book a consultation based on this result.",
  ].join("\n");

  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export default function StyleQuiz() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendation, setRecommendation] =
    useState<StyleRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];
  const progress = ((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100;
  const selectedValues = useMemo(() => getSelectedValues(answers), [answers]);
  const canContinue = Boolean(answers[currentQuestion.id]);

  function selectOption(optionId: string) {
    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: optionId,
    }));
  }

  async function completeQuiz() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/style", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, selectedValues }),
      });

      if (!response.ok) {
        throw new Error("Unable to generate recommendation");
      }

      const data = (await response.json()) as StyleRecommendation;
      setRecommendation(data);
    } catch {
      setRecommendation(fallbackRecommendation);
    } finally {
      setIsLoading(false);
    }
  }

  function handleContinue() {
    if (!canContinue) {
      return;
    }

    if (stepIndex === QUIZ_QUESTIONS.length - 1) {
      void completeQuiz();
      return;
    }

    setStepIndex((current) => current + 1);
  }

  function resetQuiz() {
    setStepIndex(0);
    setAnswers({});
    setRecommendation(null);
  }

  if (recommendation) {
    const styleResultWhatsappUrl = getStyleResultWhatsappUrl(
      recommendation,
      answers
    );

    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-luxury-muted bg-white p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)] sm:p-8"
      >
        <div className="flex items-center gap-3 text-luxury-gold">
          <Sparkles className="size-5" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em]">
            AI Style Result
          </p>
        </div>
        <h2 className="mt-5 font-heading text-4xl font-medium sm:text-5xl">
          {recommendation.styleName}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-foreground/68">
          {recommendation.summary}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/50">
              Palette
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {recommendation.palette.map((color) => (
                <span
                  key={color}
                  className="rounded-full border border-luxury-muted px-3 py-1 text-sm text-foreground/70"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/50">
              Priorities
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/68">
              {recommendation.priorities.map((priority) => (
                <li key={priority} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-luxury-gold" />
                  {priority}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-luxury-muted pt-6">
          <p className="text-sm leading-7 text-foreground/58">
            Moodboard prompt: {recommendation.prompt}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-full px-6">
              <a
                href={styleResultWhatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-4" />
                Send Result on WhatsApp
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 rounded-full px-6"
              onClick={resetQuiz}
            >
              <RotateCcw className="size-4" />
              Retake Quiz
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="border border-luxury-muted bg-white p-5 shadow-[0_24px_80px_rgba(17,17,17,0.08)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-luxury-gold">
          Step {stepIndex + 1} of {QUIZ_QUESTIONS.length}
        </p>
        <p className="text-sm text-foreground/52">{Math.round(progress)}%</p>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-luxury-muted/55">
        <div
          className="h-full rounded-full bg-luxury-gold transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8"
      >
        <h2 className="font-heading text-3xl font-medium leading-tight sm:text-4xl">
          {currentQuestion.question}
        </h2>
        <div className="mt-7 grid gap-3">
          {currentQuestion.options.map((option) => {
            const isSelected = answers[currentQuestion.id] === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => selectOption(option.id)}
                className={cn(
                  "flex min-h-16 items-center justify-between gap-4 border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-luxury-gold",
                  isSelected
                    ? "border-foreground bg-foreground text-white"
                    : "border-luxury-muted bg-background/60 text-foreground hover:border-luxury-gold"
                )}
              >
                <span className="font-medium">{option.label}</span>
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-full border",
                    isSelected ? "border-white" : "border-luxury-muted"
                  )}
                >
                  {isSelected ? <Check className="size-3.5" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          className="rounded-full px-4"
          onClick={() => setStepIndex((current) => Math.max(current - 1, 0))}
          disabled={stepIndex === 0 || isLoading}
        >
          Back
        </Button>
        <Button
          type="button"
          className="h-12 rounded-full px-6"
          onClick={handleContinue}
          disabled={!canContinue || isLoading}
        >
          {isLoading ? "Creating Result" : "Continue"}
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
