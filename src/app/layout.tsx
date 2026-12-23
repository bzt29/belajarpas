import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BelajarPas — Kuis Gaya Belajar",
    template: "%s | BelajarPas",
  },
  description:
    "Kuis singkat untuk merefleksikan preferensi belajar visual, auditori, atau kinestetik, beserta tips yang bisa kamu coba.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-white focus:p-4"
        >
          Lewati ke konten utama
        </a>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight text-indigo-600"
            >
              BelajarPas
            </Link>
            <nav aria-label="Navigasi utama" className="flex flex-wrap gap-x-4">
              {[
                { href: "/", label: "Beranda" },
                { href: "/kuis", label: "Kuis" },
                { href: "/data-diri", label: "Data Diri" },
                { href: "/hasil", label: "Hasil" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-slate-600 hover:text-indigo-600"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main
          id="konten-utama"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1120px] flex-1 px-4 py-10 sm:px-6"
        >
          {children}
        </main>
        <footer className="border-t border-slate-200">
          <p className="mx-auto max-w-[1120px] px-4 py-6 text-sm text-slate-600 sm:px-6">
            BelajarPas adalah produk fiktif untuk demonstrasi.
          </p>
        </footer>
      </body>
    </html>
  );
}
