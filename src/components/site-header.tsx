import Link from "next/link";
import { StartQuizLink } from "@/features/quiz/start-quiz-link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg text-xl font-bold tracking-tight text-indigo-600 sm:text-2xl"
        >
          BelajarPas
        </Link>
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-2 sm:gap-4"
        >
          <Link
            href="/#cara-kerja"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:text-indigo-600 motion-reduce:transition-none sm:px-3 sm:text-base"
          >
            Cara Kerja
          </Link>
          <StartQuizLink size="sm" className="whitespace-nowrap">
            Mulai Kuis
          </StartQuizLink>
        </nav>
      </div>
    </header>
  );
}
