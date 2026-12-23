import type { Metadata } from "next";
import { QuizGuard } from "@/features/quiz/quiz-guard";
import { QuizResult } from "@/features/quiz/quiz-result";

export const metadata: Metadata = { title: "Hasil" };

export default function ResultPage() {
  return (
    <QuizGuard requireParticipant>
      <QuizResult />
    </QuizGuard>
  );
}
