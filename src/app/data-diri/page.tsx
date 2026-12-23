import type { Metadata } from "next";

export const metadata: Metadata = { title: "Data Diri" };

export default function ParticipantPage() {
  return (
    <section className="mx-auto max-w-[720px] rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
      <h1 className="text-3xl font-bold tracking-tight">Data Diri</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Formulir nama dan email contoh sedang disiapkan. Belum ada isian atau
        pengiriman data pada halaman ini.
      </p>
    </section>
  );
}
