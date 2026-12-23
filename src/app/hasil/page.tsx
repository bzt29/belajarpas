import type { Metadata } from "next";

export const metadata: Metadata = { title: "Hasil" };

export default function ResultPage() {
  return (
    <section className="mx-auto max-w-[720px] rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
      <h1 className="text-3xl font-bold tracking-tight">Hasil Kuis</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Halaman hasil sedang disiapkan. Preferensi belajar dan tips akan tersedia
        setelah kuis serta formulir selesai dikembangkan.
      </p>
    </section>
  );
}
