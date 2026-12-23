"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQuiz } from "./provider";
import { isQuizComplete } from "./scoring";
import { validateParticipant } from "./validation";

export function QuizGuard({
  requireParticipant = false,
  children,
}: {
  requireParticipant?: boolean;
  children: ReactNode;
}) {
  const { state } = useQuiz();
  const router = useRouter();
  const participantValid =
    state.participant !== null && validateParticipant(state.participant).valid;
  const redirectTo = !isQuizComplete(state.answers)
    ? "/kuis"
    : requireParticipant && !participantValid
      ? "/data-diri"
      : null;

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  return redirectTo ? null : children;
}
