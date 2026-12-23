"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/button";
import { useQuiz } from "./provider";

type StartQuizLinkProps = Omit<
  ComponentProps<typeof ButtonLink>,
  "href" | "onNavigate"
>;

export function StartQuizLink(props: StartQuizLinkProps) {
  const { restart } = useQuiz();

  return <ButtonLink {...props} href="/kuis" onNavigate={restart} />;
}
