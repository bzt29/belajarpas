"use client";

import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { LearningStyleMotif } from "@/components/learning-style-motif";
import { STYLE_DETAILS } from "./data";
import { useQuiz } from "./provider";
import { calculateResult, isQuizComplete } from "./scoring";
import { StartQuizLink } from "./start-quiz-link";
import { LEARNING_STYLES } from "./types";

export function QuizResult() {
  const { state } = useQuiz();
  if (!state.participant || !isQuizComplete(state.answers)) return null;

  const result = calculateResult(state.answers);
  const detail = STYLE_DETAILS[result.primaryStyle];

  return (
    <section aria-labelledby="judul-hasil" className="mx-auto max-w-[720px]">
      <h1 id="judul-hasil" className="text-3xl font-bold tracking-tight">
        Hasil Kuis
      </h1>
      <p className="mt-3 break-words text-lg leading-relaxed text-slate-600">
        Hai, <span className="font-semibold text-slate-900">{state.participant.name}</span>!
      </p>

      <div className="mt-6 space-y-6">
        <Card padding="lg" radius="3xl">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <LearningStyleMotif style={result.primaryStyle} className="h-8 w-8" />
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-indigo-600">
              {detail.label}
            </h2>
          </div>
          <p className="mt-5 leading-relaxed text-slate-700">
            Dari pilihanmu, kamu cenderung menyukai cara belajar {result.primaryStyle}.
          </p>
          <p className="mt-2 leading-relaxed text-slate-600">{detail.description}</p>
          {result.tiedStyles.length > 1 && (
            <p role="note" className="mt-5 rounded-2xl border border-yellow-300 bg-yellow-50 p-4 leading-relaxed text-slate-800">
              Pilihanmu cukup seimbang antara {result.tiedStyles.map((style) => STYLE_DETAILS[style].label).join(" dan ")}.
              {" "}Kategori utama dipilih berdasarkan jawaban paling akhir di antara kategori tersebut.
            </p>
          )}
        </Card>

        <Card padding="lg" radius="3xl">
          <section aria-labelledby="judul-tips">
            <h2 id="judul-tips" className="text-xl font-bold">Tips yang bisa kamu coba</h2>
            <ul aria-label="Tips belajar" className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-slate-700 marker:text-indigo-600">
              {detail.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </section>
        </Card>

        <Card padding="lg" radius="3xl">
          <section aria-labelledby="judul-distribusi">
            <h2 id="judul-distribusi" className="text-xl font-bold">Distribusi pilihanmu</h2>
            <ul className="mt-5 space-y-5">
              {LEARNING_STYLES.map((style) => {
                const label = STYLE_DETAILS[style].label;
                const score = result.scores[style];
                return (
                  <li key={style}>
                    <div className="flex flex-wrap justify-between gap-2 text-sm">
                      <span className="font-semibold">{label}</span>
                      <span className="text-slate-600">{score} dari 8</span>
                    </div>
                    <div
                      role="meter"
                      aria-label={`Jumlah pilihan ${label}`}
                      aria-valuemin={0}
                      aria-valuemax={8}
                      aria-valuenow={score}
                      aria-valuetext={`${score} dari 8 jawaban`}
                      className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
                    >
                      <div className="h-full rounded-full bg-indigo-600" style={{ width: `${(score / 8) * 100}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              Distribusi ini menunjukkan jumlah pilihan, bukan tingkat kemampuan.
            </p>
          </section>
        </Card>
      </div>

      <p className="mt-6 leading-relaxed text-slate-600">
        Hasil ini adalah refleksi preferensi saat ini. Kamu tetap bisa mencoba berbagai cara belajar.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <StartQuizLink>Ulangi Kuis</StartQuizLink>
        <ButtonLink href="/" variant="secondary">Kembali ke Beranda</ButtonLink>
      </div>
    </section>
  );
}
