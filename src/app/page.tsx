import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { HeroStudyIllustration } from "@/components/hero-study-illustration";
import { LearningStyleMotif } from "@/components/learning-style-motif";
import { STYLE_DETAILS } from "@/features/quiz/data";
import { LEARNING_STYLES, type LearningStyle } from "@/features/quiz/types";
import { StartQuizLink } from "@/features/quiz/start-quiz-link";

const BENEFITS = [
  {
    title: "Kenali preferensimu",
    description:
      "Refleksikan kebiasaanmu melalui 8 pertanyaan dan lihat ringkasan preferensi visual, auditori, atau kinestetik.",
  },
  {
    title: "Bawa pulang tiga tips",
    description:
      "Dapatkan tiga ide praktis yang bisa langsung kamu coba pada sesi belajar berikutnya.",
  },
  {
    title: "Mulai tanpa ribet",
    description:
      "Tidak perlu membuat akun. Gunakan nama dan email contoh, lalu lihat hasil dalam satu sesi.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Jawab 8 pertanyaan",
    description:
      "Pilih satu kebiasaan belajar yang paling terasa dekat dengan caramu sehari-hari.",
  },
  {
    number: "02",
    title: "Isi nama dan email dummy",
    description:
      "Gunakan data contoh. Isian hanya berada di memori halaman dan tidak dikirim atau disimpan.",
  },
  {
    number: "03",
    title: "Lihat hasil dan tips",
    description:
      "Dapatkan kategori utama, distribusi dari delapan pilihanmu, serta tiga tips belajar.",
  },
] as const;

const CATEGORY_NOTES: Record<LearningStyle, string> = {
  visual: "Gambar, diagram, dan catatan terstruktur.",
  auditori: "Penjelasan lisan, diskusi, dan suara.",
  kinestetik: "Latihan langsung, simulasi, dan praktik.",
};

const FAQ_ITEMS = [
  {
    question: "Apakah saya perlu membuat akun?",
    answer:
      "Tidak perlu. Kamu bisa langsung mengerjakan kuis tanpa login, kata sandi, atau pendaftaran.",
  },
  {
    question: "Apakah nama dan email harus asli?",
    answer:
      "Tidak. Ini adalah aplikasi demo. Gunakan nama dan email contoh seperti siswa@example.com. Data tidak dikirim ke server, tidak disimpan di cookies atau penyimpanan browser, dan akan hilang saat halaman dimuat ulang.",
  },
  {
    question: "Bagaimana cara memahami hasil kuis ini?",
    answer:
      "Hasil menunjukkan refleksi preferensi dari delapan pilihanmu saat ini, bukan ukuran kemampuan atau kepastian tunggal. Kamu tetap bisa mencoba kombinasi berbagai cara belajar.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="space-y-10 sm:space-y-24">
      <section className="grid grid-cols-1 items-center gap-10 pt-2 lg:grid-cols-12 lg:gap-12 lg:pt-6">
        <div className="lg:col-span-7">
          <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Kenali cara belajar yang terasa pas buatmu.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            Jawab 8 pertanyaan singkat dan temukan ide belajar yang bisa kamu
            coba.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <StartQuizLink>Mulai Kuis</StartQuizLink>
            <ButtonLink href="#cara-kerja" variant="secondary">
              Lihat Cara Kerja
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-5">
          <HeroStudyIllustration />
        </div>
      </section>

      <section
        id="masalah"
        aria-labelledby="judul-masalah"
        className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
      >
        <h2
          id="judul-masalah"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:col-span-5"
        >
          Sudah belajar, tapi bingung memilih cara yang cocok?
        </h2>
        <div className="space-y-3 leading-relaxed text-slate-600 lg:col-span-7">
          <p>
            Kamu sudah punya materi, tapi bingung harus membaca catatan,
            mendengar penjelasan, atau langsung berlatih. Meniru cara teman
            belum tentu terasa nyaman untukmu.
          </p>
          <p>
            BelajarPas memberi titik awal untuk merefleksikan kebiasaanmu dan
            menemukan ide cara belajar yang bisa kamu coba.
          </p>
        </div>
      </section>

      <section
        id="manfaat"
        aria-labelledby="judul-manfaat"
        className="border-t border-slate-200 pt-12 lg:pt-16"
      >
        <h2
          id="judul-manfaat"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Apa yang kamu dapatkan dari BelajarPas?
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <Card key={benefit.title} as="article">
              <h3 className="text-xl font-bold text-indigo-600">
                {benefit.title}
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="cara-kerja"
        aria-labelledby="judul-cara-kerja"
        className="grid scroll-mt-8 grid-cols-1 gap-8 border-t border-slate-200 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
      >
        <div className="lg:col-span-4">
          <h2
            id="judul-cara-kerja"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Cara Kerja
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Tiga langkah singkat dari pertanyaan pertama hingga ringkasan tips
            belajar.
          </p>
        </div>
        <ol className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-8 lg:border-t-0">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-[auto_1fr] gap-4 py-6 first:pt-6 lg:first:pt-0 sm:gap-6"
            >
              <span
                aria-hidden="true"
                className="font-semibold tabular-nums text-indigo-600 text-xl sm:text-2xl"
              >
                {step.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="judul-kategori"
        className="border-t border-slate-200 pt-12 lg:pt-16"
      >
        <div className="max-w-xl">
          <h2
            id="judul-kategori"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Tiga kategori gaya belajar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Setelah kuis selesai, pilihanmu dirangkum ke salah satu dari tiga
            kecenderungan berikut.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LEARNING_STYLES.map((style) => {
            const detail = STYLE_DETAILS[style];
            const motifSurface =
              style === "visual"
                ? "bg-indigo-50 text-indigo-600"
                : style === "auditori"
                  ? "bg-indigo-600 text-white"
                  : "bg-[#FACC15] text-slate-900";

            return (
              <Card key={style} as="article" className="flex flex-col">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${motifSurface}`}
                >
                  <LearningStyleMotif style={style} className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {detail.label}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">
                  {detail.description}
                </p>
                <p className="mt-auto pt-4 text-sm font-medium text-slate-700">
                  {CATEGORY_NOTES[style]}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="judul-faq"
        className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
      >
        <div className="lg:col-span-4">
          <h2
            id="judul-faq"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Pertanyaan yang sering muncul
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Ringkasan singkat seputar akun, data contoh, dan arti hasil kuis.
          </p>
        </div>
        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-slate-900 hover:bg-slate-50 sm:px-6 [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="faq-chevron h-5 w-5 shrink-0 text-slate-600 transition-transform duration-150"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 7.5 10 12.5 15 7.5" />
                </svg>
              </summary>
              <div className="px-5 pb-5 text-base leading-relaxed text-slate-600 sm:px-6">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="judul-cta"
        className="rounded-3xl bg-indigo-600 px-6 py-10 text-white sm:px-10 sm:py-12"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="judul-cta"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Siap mencoba 8 pertanyaan singkat?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-indigo-100">
              Kerjakan dalam satu sesi tanpa perlu membuat akun.
            </p>
          </div>
          <StartQuizLink variant="accent" className="self-start sm:self-center">
            Mulai Kuis
          </StartQuizLink>
        </div>
      </section>
    </div>
  );
}
