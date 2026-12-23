import Link from "next/link";

export default function HomePage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
      <p className="mb-4 text-sm font-semibold text-indigo-600">Pratinjau awal</p>
      <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
        Kenali cara belajar yang terasa pas buatmu.
      </h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-slate-600">
        BelajarPas sedang disiapkan untuk membantumu merefleksikan preferensi
        belajar melalui 8 pertanyaan singkat dan tips yang bisa dicoba.
      </p>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
        Untuk saat ini, kamu bisa melihat halaman awalnya. Pertanyaan, formulir,
        dan hasil belum tersedia.
      </p>
      <Link
        href="/kuis"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
      >
        Lihat halaman kuis
      </Link>
    </section>
  );
}
