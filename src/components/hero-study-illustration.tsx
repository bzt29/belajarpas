import { LearningStyleMotif } from "./learning-style-motif";

export function HeroStudyIllustration() {
  return (
    <div
      role="img"
      aria-label="Ilustrasi susunan kartu belajar: buku catatan dengan diagram, headphone, dan aktivitas praktik."
      className="relative mx-auto w-full max-w-[440px] rounded-3xl border border-slate-200 bg-slate-100 p-4 sm:p-6"
    >
      <div className="relative flex flex-col gap-3 sm:gap-4">
        <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <LearningStyleMotif style="visual" className="h-8 w-8" />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-sm font-semibold text-slate-900">
              Buku dan catatan
            </p>
            <div className="mt-2.5 flex flex-col gap-2" aria-hidden="true">
              <div className="flex gap-2">
                <span className="h-2.5 w-16 rounded bg-indigo-600" />
                <span className="h-2.5 w-10 rounded bg-slate-200" />
              </div>
              <span className="h-2 w-full max-w-[200px] rounded bg-slate-200" />
            </div>
          </div>
          <span
            aria-hidden="true"
            className="h-6 w-2 shrink-0 rounded-sm bg-[#FACC15]"
          />
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:ml-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <LearningStyleMotif style="auditori" className="h-8 w-8" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">
              Headphone dan diskusi
            </p>
            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-1 rounded-full bg-indigo-600" />
              <span className="h-5 w-1 rounded-full bg-indigo-600" />
              <span className="h-4 w-1 rounded-full bg-slate-300" />
              <span className="h-6 w-1 rounded-full bg-indigo-600" />
              <span className="h-3 w-1 rounded-full bg-slate-300" />
              <span className="h-5 w-1 rounded-full bg-indigo-600" />
              <span className="h-2.5 w-1 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:mr-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FACC15] text-slate-900">
              <LearningStyleMotif style="kinestetik" className="h-8 w-8" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm font-semibold text-slate-900">
                Aktivitas praktik
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2" aria-hidden="true">
                <span className="h-3 rounded bg-slate-900" />
                <span className="h-3 rounded bg-slate-300" />
                <span className="h-3 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
