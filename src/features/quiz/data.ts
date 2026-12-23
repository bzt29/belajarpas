import type {
  LearningStyle,
  LearningStyleDetail,
  QuizQuestion,
} from "./types";

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 1,
    prompt: "Saat mempelajari materi baru, kamu paling suka memulai dengan…",
    options: [
      { label: "Melihat diagram atau contoh bergambar.", style: "visual" },
      { label: "Mendengarkan penjelasan seseorang.", style: "auditori" },
      { label: "Langsung mencoba latihan atau praktik.", style: "kinestetik" },
    ],
  },
  {
    id: 2,
    prompt: "Ketika mengingat isi pelajaran, yang paling membantumu adalah…",
    options: [
      {
        label: "Membayangkan catatan atau gambar yang pernah dilihat.",
        style: "visual",
      },
      { label: "Mengingat penjelasan yang pernah didengar.", style: "auditori" },
      { label: "Mengingat kegiatan yang pernah dilakukan.", style: "kinestetik" },
    ],
  },
  {
    id: 3,
    prompt: "Saat bersiap menghadapi ujian, kamu lebih memilih…",
    options: [
      {
        label: "Membuat rangkuman berwarna atau peta konsep.",
        style: "visual",
      },
      {
        label: "Membahas materi dengan teman atau menjelaskannya keras-keras.",
        style: "auditori",
      },
      { label: "Mengerjakan soal latihan atau simulasi.", style: "kinestetik" },
    ],
  },
  {
    id: 4,
    prompt: "Kalau mendapat petunjuk menggunakan alat baru, kamu lebih nyaman…",
    options: [
      { label: "Membaca petunjuk bergambar.", style: "visual" },
      { label: "Mendengarkan orang menjelaskan langkahnya.", style: "auditori" },
      { label: "Memegang alat dan mencoba langkahnya.", style: "kinestetik" },
    ],
  },
  {
    id: 5,
    prompt: "Dalam tugas kelompok, kegiatan yang paling kamu nikmati adalah…",
    options: [
      {
        label: "Menyusun slide, diagram, atau tampilan presentasi.",
        style: "visual",
      },
      { label: "Berdiskusi dan mempresentasikan ide.", style: "auditori" },
      {
        label: "Membuat model, percobaan, atau demonstrasi.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 6,
    prompt: "Saat memahami konsep yang terasa sulit, kamu ingin…",
    options: [
      { label: "Melihat contoh dalam bagan atau ilustrasi.", style: "visual" },
      { label: "Mendengar penjelasan dengan kata-kata lain.", style: "auditori" },
      { label: "Mencoba contoh nyata secara langsung.", style: "kinestetik" },
    ],
  },
  {
    id: 7,
    prompt:
      "Setelah mengikuti pelajaran, kamu biasanya lebih terbantu dengan…",
    options: [
      {
        label: "Membaca kembali catatan yang tersusun rapi.",
        style: "visual",
      },
      {
        label: "Menceritakan kembali materi kepada orang lain.",
        style: "auditori",
      },
      {
        label: "Menggunakan materi untuk menyelesaikan suatu tugas.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 8,
    prompt: "Jika bebas memilih kegiatan belajar, kamu akan memilih…",
    options: [
      {
        label: "Mengamati infografik dan membuat peta konsep.",
        style: "visual",
      },
      { label: "Mendengarkan penjelasan lalu berdiskusi.", style: "auditori" },
      {
        label: "Mengikuti praktik, permainan, atau simulasi.",
        style: "kinestetik",
      },
    ],
  },
];

export const STYLE_DETAILS: Record<LearningStyle, LearningStyleDetail> = {
  visual: {
    label: "Visual",
    description:
      "Kamu cenderung menyukai informasi yang bisa dilihat dan disusun secara visual.",
    tips: [
      "Buat peta konsep untuk menghubungkan ide.",
      "Gunakan warna untuk membedakan bagian penting.",
      "Ubah materi menjadi diagram atau ringkasan satu halaman.",
    ],
  },
  auditori: {
    label: "Auditori",
    description:
      "Kamu cenderung menyukai penjelasan lisan dan percakapan untuk memahami materi.",
    tips: [
      "Jelaskan kembali materi dengan suara sendiri.",
      "Diskusikan pertanyaan dengan teman.",
      "Coba dengarkan rekaman rangkuman singkat.",
    ],
  },
  kinestetik: {
    label: "Kinestetik",
    description:
      "Kamu cenderung menyukai keterlibatan langsung saat mempelajari sesuatu.",
    tips: [
      "Coba latihan atau eksperimen sederhana.",
      "Hubungkan konsep dengan aktivitas nyata.",
      "Bagi sesi belajar menjadi bagian singkat dengan jeda bergerak.",
    ],
  },
};
