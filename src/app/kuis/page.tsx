import type { Metadata } from "next";
import { QuizFlow } from "@/features/quiz/quiz-flow";

export const metadata: Metadata = { title: "Kuis" };

export default function QuizPage() {
  return <QuizFlow />;
}
