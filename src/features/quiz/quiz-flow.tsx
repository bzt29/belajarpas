"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { QUIZ_QUESTIONS } from "./data";
import { useQuiz } from "./provider";
import { isLearningStyle, isQuizComplete } from "./scoring";
import { QUESTION_IDS } from "./types";

export function QuizFlow() {
  const { state, answerQuestion, setQuestionIndex } = useQuiz();
  const router = useRouter();
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const question = QUIZ_QUESTIONS[state.currentQuestionIndex];
  const selectedStyle = state.answers[question.id];
  const questionNumber = state.currentQuestionIndex + 1;
  const questionCount = QUIZ_QUESTIONS.length;
  const isLastQuestion = questionNumber === questionCount;
  const completed = isQuizComplete(state.answers);
  const answeredCount = QUESTION_IDS.filter((id) =>
    isLearningStyle(state.answers[id]),
  ).length;

  useEffect(() => {
    questionHeading.current?.focus();
  }, [question.id]);

  function handleNext() {
    if (!isLearningStyle(selectedStyle)) return;

    if (isLastQuestion) {
      if (completed) router.push("/data-diri");
      return;
    }

    setQuestionIndex(state.currentQuestionIndex + 1);
  }

  return (
    <section aria-labelledby="judul-kuis" className="mx-auto max-w-[720px]">
      <h1 id="judul-kuis" className="text-3xl font-bold tracking-tight">
        Kuis Gaya Belajar
      </h1>
      <p className="mt-3 leading-relaxed text-slate-600">
        Pilih jawaban yang paling dekat dengan kebiasaanmu. Tidak ada jawaban
        benar atau salah.
      </p>

      <div className="mt-6">
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <p className="font-semibold text-indigo-600">
            Pertanyaan {questionNumber} dari {questionCount}
          </p>
          <p className="text-slate-600">
            {answeredCount} dari {questionCount} terjawab
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="Posisi pertanyaan"
          aria-valuemin={1}
          aria-valuemax={questionCount}
          aria-valuenow={questionNumber}
          aria-valuetext={`Pertanyaan ${questionNumber} dari ${questionCount}`}
          className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: `${(questionNumber / questionCount) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-6">
        <Card padding="lg" radius="3xl">
          <fieldset key={question.id}>
            <legend className="w-full">
              <h2
                ref={questionHeading}
                tabIndex={-1}
                className="rounded-lg text-xl font-semibold leading-relaxed sm:text-2xl"
              >
                {question.prompt}
              </h2>
            </legend>
            <div className="mt-6 space-y-3">
              {question.options.map((option) => {
                const selected = selectedStyle === option.style;

                return (
                  <label
                    key={option.style}
                    className={`flex min-h-16 cursor-pointer items-start gap-3 rounded-2xl border-2 p-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-600 sm:p-4 ${
                      selected
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={option.style}
                      checked={selected}
                      onChange={() => answerQuestion(question.id, option.style)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600"
                    />
                    <span className="min-w-0 flex-1 leading-relaxed">
                      {option.label}
                    </span>
                    {selected && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
                      >
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
            {state.currentQuestionIndex > 0 && (
              <Button
                variant="secondary"
                onClick={() => setQuestionIndex(state.currentQuestionIndex - 1)}
              >
                Sebelumnya
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!selectedStyle || (isLastQuestion && !completed)}
              className="sm:ml-auto"
            >
              {isLastQuestion ? "Lanjut ke Data Diri" : "Lanjut"}
            </Button>
          </div>
        </Card>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-600">
        Progres hanya berlaku selama halaman ini belum dimuat ulang.
      </p>
    </section>
  );
}
