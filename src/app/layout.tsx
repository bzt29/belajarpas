import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { QuizProvider } from "@/features/quiz/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BelajarPas: Kuis Gaya Belajar",
    template: "%s | BelajarPas",
  },
  description:
    "Kuis singkat untuk merefleksikan preferensi belajar visual, auditori, atau kinestetik, beserta tips yang bisa kamu coba.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] antialiased">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:border focus:border-slate-500 focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-900"
        >
          Lewati ke konten utama
        </a>
        <QuizProvider>
          <SiteHeader />
          <main
            id="konten-utama"
            tabIndex={-1}
            className="mx-auto w-full max-w-[1120px] flex-1 px-4 py-6 sm:px-6 sm:py-12"
          >
            {children}
          </main>
          <SiteFooter />
        </QuizProvider>
      </body>
    </html>
  );
}
