import type { Metadata } from "next";
import { ParticipantForm } from "@/features/quiz/participant-form";
import { QuizGuard } from "@/features/quiz/quiz-guard";

export const metadata: Metadata = { title: "Data Diri" };

export default function ParticipantPage() {
  return (
    <QuizGuard>
      <ParticipantForm />
    </QuizGuard>
  );
}
