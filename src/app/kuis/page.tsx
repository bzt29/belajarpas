import type { Metadata } from "next";

export const metadata: Metadata = { title: "Kuis" };

export default function QuizPage() {
  return (
    <section className="mx-auto max-w-[720px] rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
      <h1 className="text-3xl font-bold tracking-tight">Kuis Gaya Belajar</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Halaman kuis sedang disiapkan. Delapan pertanyaan dan pilihan jawaban
        akan tersedia pada pembaruan berikutnya.
      </p>
    </section>
  );
}
