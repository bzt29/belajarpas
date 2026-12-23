# BelajarPas — Rencana Pengembangan dan GitHub Issue

**Status akhir:** seluruh Tahap 0–7 selesai. [Demo publik](https://bzt29.github.io/belajarpas/) sudah diuji; [bahan pengumpulan](SUBMISSION.md) berisi tiga screenshot, langkah kerja, prompt, tools, dan hasil pemeriksaan.

## 1. Tujuan, keputusan, dan hasil yang diserahkan

Membuat **BelajarPas — Kuis Gaya Belajar**, aplikasi web berbahasa Indonesia untuk siswa SMA dan mahasiswa. Pengguna mengerjakan 8 pertanyaan, mengisi nama dan email dummy, lalu memperoleh hasil visual, auditori, atau kinestetik beserta tips singkat.

**Permintaan awal perencanaan:** menyiapkan repository GitHub baru dan memasukkan rencana lengkap ini ke satu issue. Implementasi aplikasi kemudian dikerjakan bertahap berdasarkan instruksi lanjutan pengguna.

**Kondisi saat perencanaan:** folder proyek kosong; akun GitHub aktif adalah `bzt29`; nama repository `belajarpas` belum terpakai. Checklist di bawah menjadi sumber status pengerjaan setelah rencana dipublikasikan.

Keputusan yang sudah ditetapkan:

| Aspek | Keputusan |
|---|---|
| Repository | `bzt29/belajarpas`, public |
| Framework | Next.js 16.5.3, App Router |
| Bahasa | TypeScript dengan mode strict |
| Styling | Tailwind CSS, desain modern ceria |
| State | React Context dan reducer, hanya dalam memori |
| Penyimpanan | Tanpa database, cookies, localStorage, atau sessionStorage |
| Backend | Tidak diperlukan; tanpa API aplikasi dan Server Actions |
| Package manager | npm; commit `package-lock.json` |
| Runtime | Node.js 22 |
| Pengujian | Vitest untuk logika; Playwright untuk alur pengguna |
| Hosting demo | GitHub Pages, melalui static export |
| Bahasa antarmuka | Bahasa Indonesia |

Next.js mendukung ekspor statis melalui `output: "export"` dan menghasilkan folder `out`. Ini sesuai untuk aplikasi tanpa backend. [Dokumentasi Next.js](https://nextjs.org/docs/app/guides/static-exports)

GitHub Pages tersedia untuk repository public pada GitHub Free. [Dokumentasi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

**Batas produk:** tidak mencakup login, dashboard admin, pengiriman email, pembayaran, riwayat hasil, analitik, atau integrasi AI di dalam aplikasi. AI digunakan untuk membantu pengerjaan.

### Checklist tahapan

- [x] Tahap 0 — Repository public, dokumen rencana, dan issue diterbitkan serta diverifikasi.
- [x] Tahap 1 — Fondasi Next.js dan empat route tersedia; build statis berhasil.
- [x] Tahap 2 — Konten, validasi, dan logika penilaian beserta unit test selesai.
- [x] Tahap 3 — Landing page dan komponen bersama selesai.
- [x] Tahap 4 — Alur kuis dan state selesai.
- [x] Tahap 5 — Formulir, hasil, dan guard selesai.
- [x] Tahap 6 — Pengujian alur, aksesibilitas, dan tampilan selesai.
- [x] Tahap 7 — Demo, screenshot, dan dokumentasi pengumpulan tersedia.

## 2. Spesifikasi produk dan desain

### 2.1 Halaman dan alur pengguna

Alur utama:

```text
Landing page
    ↓ Mulai Kuis
8 pertanyaan
    ↓ Jawaban lengkap
Formulir nama dan email
    ↓ Formulir valid
Halaman hasil dan tips
    ↓ Ulangi Kuis
Kembali ke pertanyaan pertama dengan state kosong
```

Gunakan empat route berikut. Path pada tabel bersifat relatif terhadap `basePath` aplikasi.

| Route | Isi | Aturan akses |
|---|---|---|
| `/` | Landing page | Selalu bisa dibuka |
| `/kuis` | Pertanyaan satu per satu | Selalu bisa dibuka |
| `/data-diri` | Formulir nama dan email | Harus sudah menjawab 8 pertanyaan |
| `/hasil` | Hasil, distribusi jawaban, dan tips | Jawaban lengkap dan formulir valid |

Akses langsung ke `/data-diri` atau `/hasil` tanpa jawaban lengkap diarahkan ke `/kuis`. Jika jawaban lengkap tetapi formulir belum valid, akses `/hasil` diarahkan ke `/data-diri`.

### 2.2 Landing page

Susunan konten:

1. **Header:** logo teks BelajarPas, tautan “Cara Kerja”, dan tombol “Mulai Kuis”.
2. **Hero:**
   - Judul: “Kenali cara belajar yang terasa pas buatmu.”
   - Deskripsi: “Jawab 8 pertanyaan singkat dan temukan ide belajar yang bisa kamu coba.”
   - CTA utama: “Mulai Kuis”.
   - CTA sekunder: “Lihat Cara Kerja”, menuju bagian penjelasan pada halaman yang sama.
   - Ilustrasi sederhana berupa susunan kartu buku, headphone, dan aktivitas belajar.
3. **Masalah:** “Sudah belajar, tapi bingung memilih cara yang cocok?” Jelaskan kebingungan memilih catatan, penjelasan lisan, atau praktik, serta kebutuhan akan titik awal untuk mencoba strategi belajar.
4. **Manfaat:** mengenali preferensi dari delapan jawaban, memperoleh tiga tips praktis, dan memulai tanpa akun dengan data contoh. Jangan menjanjikan peningkatan nilai atau menganggap kategori sebagai kemampuan tetap.
5. **Cara kerja:** jawab pertanyaan → isi nama dan email dummy → lihat hasil dan tips.
6. **Tiga kategori:** pengantar singkat visual, auditori, dan kinestetik. Jangan menampilkan pemetaan pilihan jawaban kuis.
7. **FAQ:** perlu akun, penggunaan data dummy, dan cara memahami hasil.
8. **CTA penutup** menuju kuis.
9. **Footer:** “BelajarPas adalah produk fiktif untuk demonstrasi.”

Jangan membuat testimoni, jumlah pengguna, logo mitra, atau klaim keberhasilan yang tidak memiliki dasar.

**Alur pengunjung (syarat 3B):** buka landing page → lihat judul dan CTA awal → kenali masalah → pahami manfaat → baca cara kerja/FAQ → tekan “Mulai Kuis” → masuk pertanyaan pertama. CTA ditempatkan di header, pengantar, dan penutup, semuanya menuju kuis.

**Catatan HP (syarat 3B):** tata letak satu kolom, pengantar dan CTA sebelum ilustrasi, teks isi 14 px, judul utama 24 px, teks tombol sekitar 13 px, dan area sentuh tombol minimal 44 px. Field isian tetap 16 px. Padding kartu serta jarak antarbagian dirapatkan, tanpa scroll horizontal pada lebar 360 px. Kerangka siap dikumpulkan tersedia pada bagian 3B dalam `docs/SUBMISSION.md`.

### 2.3 Halaman kuis

- Tampilkan satu pertanyaan per layar.
- Setiap pertanyaan mempunyai tiga pilihan dengan satu jawaban yang dapat dipilih.
- Gunakan radio input yang tampil sebagai kartu.
- Tampilkan “Pertanyaan 1 dari 8” dan indikator posisi.
- Pemilihan jawaban tidak langsung memindahkan pengguna ke pertanyaan berikutnya.
- Tombol “Lanjut” aktif setelah pertanyaan saat ini dijawab.
- Tombol “Sebelumnya” tersedia mulai pertanyaan kedua.
- Pilihan tersimpan ketika pengguna kembali ke pertanyaan sebelumnya.
- Pada pertanyaan kedelapan, tombol berubah menjadi “Lanjut ke Data Diri”.
- Jangan menampilkan skor atau kategori hasil sebelum formulir berhasil diisi.
- Jika jawaban diubah setelah formulir pernah diisi, kosongkan data peserta sehingga formulir harus dikirim ulang.

### 2.4 Formulir

Judul: **“Satu langkah lagi untuk melihat hasilmu.”**

Field:

| Field | Validasi |
|---|---|
| Nama | Wajib, trim spasi, panjang 2–80 karakter |
| Email | Wajib, trim spasi, maksimal 254 karakter, format email sederhana |

Gunakan validasi email sederhana dengan pola `^[^\s@]+@[^\s@]+\.[^\s@]+$`. Tidak diperlukan verifikasi kepemilikan email.

Ketentuan:

- Placeholder: `Nama kamu` dan `siswa@example.com`.
- Teks bantuan: “Ini demo. Gunakan nama dan email contoh; isian tidak dikirim atau disimpan oleh aplikasi.”
- Error ditampilkan di bawah field terkait.
- Pada submit tidak valid, fokus berpindah ke field pertama yang bermasalah.
- Tombol utama: “Lihat Hasilku”.
- Tombol kembali: “Kembali ke Kuis”, menuju pertanyaan kedelapan.
- Tidak ada checkbox berlangganan atau pengiriman email.
- Data tidak ditempatkan dalam URL maupun log.

### 2.5 Halaman hasil

Tampilkan:

- Sapaan menggunakan nama yang telah di-trim.
- Satu kategori utama: visual, auditori, atau kinestetik.
- Deskripsi singkat kategori.
- Tiga tips yang sesuai.
- Distribusi jumlah jawaban untuk ketiga kategori, misalnya `Visual: 4 dari 8`.
- Bar horizontal dengan panjang `jumlah jawaban / 8 × 100%`.
- Keterangan tambahan jika terdapat skor seri.
- Tombol “Ulangi Kuis” dan tautan “Kembali ke Beranda”.

Gunakan kalimat hasil: **“Dari pilihanmu, kamu cenderung menyukai cara belajar visual.”** Sesuaikan nama kategorinya.

Tambahkan keterangan singkat: **“Hasil ini adalah refleksi preferensi saat ini. Kamu tetap bisa mencoba berbagai cara belajar.”**

Email tidak perlu ditampilkan pada halaman hasil.

### 2.6 Aturan visual dan aksesibilitas

| Elemen | Ketetapan |
|---|---|
| Warna utama | Indigo `#4F46E5` |
| Aksen | Kuning `#FACC15`, dengan teks gelap |
| Latar | `#F8FAFC` |
| Kartu | Putih, border tipis, radius 16–24 px |
| Teks utama | `#0F172A` |
| Teks sekunder | `#475569` |
| Font | System sans-serif, tanpa unduhan font eksternal |
| Lebar konten | Maksimal 1120 px |
| Lebar kuis/formulir | Maksimal 720 px |
| Tombol | Tinggi minimum 44 px |
| Animasi | Transisi ringan untuk hover, fokus, dan pilihan |

Ketentuan tambahan:

- Mobile menggunakan satu kolom; hero desktop menggunakan dua kolom.
- Tidak ada scroll horizontal pada lebar 360 px.
- Semua input memiliki label.
- Pilihan kuis menggunakan `fieldset`, `legend`, dan radio input native.
- Fokus keyboard terlihat jelas.
- Status pilihan ditandai dengan border dan ikon, bukan warna saja.
- Gunakan `aria-describedby` untuk error formulir.
- Saat pertanyaan berubah, pindahkan fokus ke judul pertanyaan.
- Hormati preferensi `prefers-reduced-motion`.
- Buat dekorasi memakai CSS atau SVG inline; tidak perlu layanan gambar eksternal.

## 3. Konten, penilaian, dan arsitektur

### 3.1 Delapan pertanyaan yang digunakan

Kolom kategori berikut hanya untuk implementasi. Pengguna melihat pertanyaan dan teks pilihan tanpa label kategorinya.

| No. | Pertanyaan | Pilihan visual | Pilihan auditori | Pilihan kinestetik |
|---|---|---|---|---|
| 1 | Saat mempelajari materi baru, kamu paling suka memulai dengan… | Melihat diagram atau contoh bergambar. | Mendengarkan penjelasan seseorang. | Langsung mencoba latihan atau praktik. |
| 2 | Ketika mengingat isi pelajaran, yang paling membantumu adalah… | Membayangkan catatan atau gambar yang pernah dilihat. | Mengingat penjelasan yang pernah didengar. | Mengingat kegiatan yang pernah dilakukan. |
| 3 | Saat bersiap menghadapi ujian, kamu lebih memilih… | Membuat rangkuman berwarna atau peta konsep. | Membahas materi dengan teman atau menjelaskannya keras-keras. | Mengerjakan soal latihan atau simulasi. |
| 4 | Kalau mendapat petunjuk menggunakan alat baru, kamu lebih nyaman… | Membaca petunjuk bergambar. | Mendengarkan orang menjelaskan langkahnya. | Memegang alat dan mencoba langkahnya. |
| 5 | Dalam tugas kelompok, kegiatan yang paling kamu nikmati adalah… | Menyusun slide, diagram, atau tampilan presentasi. | Berdiskusi dan mempresentasikan ide. | Membuat model, percobaan, atau demonstrasi. |
| 6 | Saat memahami konsep yang terasa sulit, kamu ingin… | Melihat contoh dalam bagan atau ilustrasi. | Mendengar penjelasan dengan kata-kata lain. | Mencoba contoh nyata secara langsung. |
| 7 | Setelah mengikuti pelajaran, kamu biasanya lebih terbantu dengan… | Membaca kembali catatan yang tersusun rapi. | Menceritakan kembali materi kepada orang lain. | Menggunakan materi untuk menyelesaikan suatu tugas. |
| 8 | Jika bebas memilih kegiatan belajar, kamu akan memilih… | Mengamati infografik dan membuat peta konsep. | Mendengarkan penjelasan lalu berdiskusi. | Mengikuti praktik, permainan, atau simulasi. |

Gunakan urutan pertanyaan tetap. Tidak ada pengacakan pertanyaan atau pilihan pada versi pertama.

### 3.2 Aturan penilaian

1. Setiap pilihan menambah satu poin pada kategori terkait.
2. Setiap pertanyaan hanya menyumbang satu poin.
3. Hasil dihitung setelah seluruh delapan pertanyaan dijawab.
4. Total poin harus tepat delapan.
5. Kategori dengan poin tertinggi menjadi hasil utama.
6. Jika terdapat skor tertinggi yang sama, telusuri jawaban dari pertanyaan kedelapan ke pertama. Kategori seri yang pertama ditemukan menjadi hasil utama.
7. Pada skor seri, tampilkan kategori yang seimbang dan jelaskan bahwa hasil utama dipilih berdasarkan jawaban paling akhir di antara kategori tersebut.

Contoh:

| Skor | Kondisi tambahan | Hasil |
|---|---|---|
| Visual 5, auditori 2, kinestetik 1 | Tidak seri | Visual |
| Visual 4, auditori 4, kinestetik 0 | Jawaban kedelapan auditori | Auditori |
| Visual 3, auditori 3, kinestetik 2 | Jawaban terakhir di antara kategori seri adalah visual | Visual |

Distribusi menunjukkan **jumlah pilihan**, bukan tingkat kemampuan atau kepastian hasil.

### 3.3 Deskripsi dan tips

| Kategori | Deskripsi | Tiga tips |
|---|---|---|
| Visual | Kamu cenderung menyukai informasi yang bisa dilihat dan disusun secara visual. | Buat peta konsep untuk menghubungkan ide; gunakan warna untuk membedakan bagian penting; ubah materi menjadi diagram atau ringkasan satu halaman. |
| Auditori | Kamu cenderung menyukai penjelasan lisan dan percakapan untuk memahami materi. | Jelaskan kembali materi dengan suara sendiri; diskusikan pertanyaan dengan teman; coba dengarkan rekaman rangkuman singkat. |
| Kinestetik | Kamu cenderung menyukai keterlibatan langsung saat mempelajari sesuatu. | Coba latihan atau eksperimen sederhana; hubungkan konsep dengan aktivitas nyata; bagi sesi belajar menjadi bagian singkat dengan jeda bergerak. |

### 3.4 Struktur kode

Gunakan pembagian tanggung jawab berikut:

| Area | Isi |
|---|---|
| `src/app` | Empat route, root layout, metadata, dan CSS global |
| `src/components` | Header, footer, tombol, kartu pilihan, indikator langkah, formulir, dan tampilan hasil |
| `src/features/quiz` | Tipe, data pertanyaan, data tips, perhitungan skor, validasi, provider, dan reducer |
| Pengujian | Unit test berdampingan dengan logika; pengujian browser dalam direktori `e2e` |

Ketentuan implementasi:

- Landing page tetap sebagai Server Component.
- Interaksi kuis, formulir, dan hasil menggunakan Client Components.
- Letakkan provider pada root layout agar state bertahan saat navigasi antarrute.
- Gunakan `next/link` dan router Next.js untuk navigasi internal.
- Jangan menempatkan `'use client'` pada seluruh aplikasi tanpa kebutuhan.
- Pisahkan fungsi penilaian dari komponen React.
- Jangan menambah Redux, Zustand, React Hook Form, Zod, atau library chart untuk kebutuhan sekecil ini.

Kontrak data minimum:

```ts
type LearningStyle = "visual" | "auditori" | "kinestetik";

type QuestionId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

type QuizOption = {
  label: string;
  style: LearningStyle;
};

type QuizQuestion = {
  id: QuestionId;
  prompt: string;
  options: readonly [QuizOption, QuizOption, QuizOption];
};

type Answers = Partial<Record<QuestionId, LearningStyle>>;

type Participant = {
  name: string;
  email: string;
};

type QuizResult = {
  scores: Record<LearningStyle, number>;
  primaryStyle: LearningStyle;
  tiedStyles: LearningStyle[];
};

type QuizState = {
  answers: Answers;
  currentQuestionIndex: number;
  participant: Participant | null;
};
```

Antarmuka logika:

- `isQuizComplete(answers)` memeriksa jawaban valid untuk seluruh ID 1–8.
- `calculateResult(answers)` menghasilkan skor dan kategori; menolak jawaban tidak lengkap.
- `validateParticipant(input)` menghasilkan data yang sudah di-trim atau error per field.
- Provider menyediakan operasi menjawab, mengganti indeks pertanyaan, menyimpan peserta valid, dan mengulang kuis.

Hasil selalu diturunkan dari jawaban terkini; jangan menyimpan salinan hasil terpisah di state. `tiedStyles` berisi seluruh kategori yang memiliki skor tertinggi, termasuk satu kategori ketika tidak seri.

Tidak ada public API atau endpoint HTTP baru.

### 3.5 State dan kondisi khusus

- Jawaban disimpan berdasarkan ID pertanyaan; mengganti pilihan mengganti nilai lama.
- Navigasi sebelumnya/berikutnya tidak menghapus jawaban.
- Tombol “Mulai Kuis” pada landing page dan “Ulangi Kuis” selalu mengosongkan state dan membuka pertanyaan pertama.
- Kembali ke beranda tidak langsung menghapus state; memulai kuis baru yang menghapusnya.
- Browser Back selama navigasi aplikasi mempertahankan state.
- Refresh, tab baru, atau menutup tab memulai sesi kosong.
- Tampilkan catatan pada kuis: “Progres hanya berlaku selama halaman ini belum dimuat ulang.”
- Ketika guard route gagal, jangan sempat merender hasil; arahkan menggunakan `router.replace`.
- Guard berlangsung di browser karena seluruh aplikasi diekspor statis.
- Input pengguna dirender sebagai teks React biasa.
- Tidak ada permintaan jaringan untuk mengirim jawaban, nama, atau email.

## 4. Tahapan pengerjaan dan instruksi untuk AI

### Tahap 0 — Membuat repository dan issue

Tahap ini merupakan eksekusi langsung dari permintaan pengguna. Implementasi aplikasi pada tahap 1–7 merupakan pekerjaan lanjutan.

1. Periksa ulang akun GitHub aktif dan ketersediaan nama repository.
2. Jika repository dengan nama tersebut sudah ada, periksa isinya terlebih dahulu; jangan menimpa repository lain.
3. Siapkan dua dokumen:
   - `README.md`: tujuan, status “perencanaan”, dan stack.
   - `docs/PLAN.md`: isi lengkap rencana ini.
4. Inisialisasi Git dengan branch `main` dan commit kedua dokumen.
5. Buat repository public:

   ```bash
   gh repo create bzt29/belajarpas --public --source . --remote origin --push
   ```

6. Buat satu issue utama berjudul:

   ```text
   [Plan] BelajarPas — Landing Page dan Kuis Gaya Belajar dengan Next.js
   ```

7. Gunakan isi lengkap dokumen sebagai body issue:

   ```bash
   gh issue create \
     --repo bzt29/belajarpas \
     --title "[Plan] BelajarPas — Landing Page dan Kuis Gaya Belajar dengan Next.js" \
     --body-file docs/PLAN.md
   ```

8. Pastikan checklist tahap 1–7 tersedia dalam dokumen dan issue.
9. Tambahkan URL issue sebenarnya ke README, commit, lalu push.
10. Verifikasi repository dapat diakses dan issue berisi rencana lengkap, bukan hanya tautan ke dokumen.
11. Tandai tahap 0 selesai pada dokumen, sinkronkan body issue dengan dokumen, lalu verifikasi kembali.
12. Kembalikan tautan repository dan issue kepada pengguna.

**Selesai ketika:** repository public berisi dokumen, issue tersedia, dan kedua tautan sudah diverifikasi. Tahap ini belum membuat atau memublikasikan aplikasi.

### Tahap 1 — Fondasi Next.js

- Scaffold menggunakan `create-next-app@16.5.3`.
- Pilih TypeScript, App Router, direktori `src`, Tailwind, ESLint, dan alias `@/*`.
- Nonaktifkan React Compiler dan Cache Components untuk versi pertama.
- Karena repository sudah berisi dokumen, scaffold di direktori sementara lalu pindahkan berkas aplikasi ke root. Pertahankan `.git`, README, dan dokumen rencana.
- Gunakan versi React yang kompatibel dari scaffold dan simpan lockfile.
- Buat empat route dengan konten sementara dan layout bersama.
- Konfigurasikan static export sejak awal.
- Siapkan script `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, dan `test:e2e`.
- `lint` memakai ESLint CLI; jangan memakai `next lint`.
- `typecheck` menjalankan `next typegen` lalu `tsc --noEmit`.
- `preview` menyajikan folder `out` menggunakan paket dev `serve`.

Next.js memisahkan pemeriksaan lint dari build, sehingga keduanya harus dijalankan secara eksplisit. [Panduan instalasi Next.js](https://nextjs.org/docs/app/getting-started/installation)

**Selesai ketika:** empat route bisa dibuka dan build statis berhasil.

**Status implementasi:** selesai. Empat route masih berupa halaman sementara; fitur kuis, formulir, hasil, dan guard belum dibuat.

Hasil verifikasi Tahap 1:

- Instalasi ulang menggunakan `npm ci` berhasil; `package-lock.json` disertakan.
- `npm run lint` dan `npm run typecheck` lulus.
- Build statis lokal dan build dengan `GITHUB_PAGES=true` berhasil.
- Empat route lokal merespons HTTP 200.
- Pada prefix `/belajarpas`, empat route, seluruh tautan internal, dan sembilan aset CSS/JavaScript/ikon berhasil diperiksa melalui static server sementara.
- Lima smoke test Playwright Chromium lulus, mencakup akses langsung ke empat route dan navigasi antarrute.
- Konfigurasi Vitest siap; belum ada unit test. Flag sementara `--passWithNoTests` digunakan secara eksplisit dan tidak dihitung sebagai pengujian logika kuis.
- React Compiler dan Cache Components nonaktif. Font menggunakan font sistem dan preview menyajikan folder `out`.

Petunjuk menjalankan aplikasi, pengujian, dan batas implementasi tersedia pada README. Tahap 2–7 belum dikerjakan.

### Tahap 2 — Data dan logika penilaian

- Implementasikan tipe, delapan pertanyaan, deskripsi, dan tips sesuai bagian 3.
- Implementasikan validasi kelengkapan, penilaian, penanganan seri, dan validasi formulir.
- Tambahkan unit test untuk perhitungan dan aturan seri sebelum menghubungkannya ke UI.
- Setelah unit test sesungguhnya tersedia, hapus flag sementara `--passWithNoTests` dari script `test`.
- Pastikan mengganti jawaban tidak menambah total poin menjadi sembilan.

**Selesai ketika:** seluruh skenario logika lulus tanpa memerlukan browser.

**Status implementasi:** selesai. Tipe, data 8 pertanyaan, deskripsi dan tips kategori, validasi kelengkapan, perhitungan skor dengan penentuan seri, validasi formulir, dan unit test tersedia di `src/features/quiz`. Flag sementara `--passWithNoTests` sudah dihapus dari script `test`. Komponen UI, provider, reducer, formulir, halaman hasil, dan guard route belum dikerjakan (Tahap 3 hingga Tahap 5).

Hasil verifikasi Tahap 2:

- `npm test` lulus: 3 file test, 22 skenario unit test tanpa `--passWithNoTests`.
- `npm run lint`, `npm run typecheck`, dan `npm run build` lulus.

### Tahap 3 — Landing page dan komponen bersama

- Terapkan warna, ukuran, layout, dan copy yang sudah ditentukan.
- Bangun seluruh bagian landing page.
- Buat tombol, kartu, field, header, dan footer yang dapat digunakan ulang.
- Hubungkan semua CTA ke tindakan yang sesuai.
- Periksa tampilan mobile sebelum melanjutkan.

**Selesai ketika:** landing page lengkap, responsif, dan tidak memiliki tombol tanpa fungsi.

**Status implementasi:** selesai. Komponen bersama tersedia di `src/components` (`SiteHeader`, `SiteFooter`, `Button`/`ButtonLink`, `Card`, `TextField`, `LearningStyleMotif`, `HeroStudyIllustration`). Landing page `/` memuat header, hero dua kolom dengan ilustrasi susunan kartu, cara kerja, tiga kategori tanpa pemetaan jawaban kuis, FAQ tiga pertanyaan, CTA penutup, dan footer, tetap sebagai Server Component. Route `/kuis`, `/data-diri`, dan `/hasil` masih berupa halaman sementara (Tahap 4 dan Tahap 5).

Hasil verifikasi Tahap 3:

- `npm run lint`, `npm run typecheck`, `npm test` (22 test lulus), dan `npm run build` lulus.
- Delapan pengujian Playwright Chromium lulus: akses langsung empat route, anchor `Cara Kerja`, pembukaan FAQ, semua tombol `Mulai Kuis`, tautan logo `BelajarPas`, tinggi tap target minimal 44 px, dan nol scroll horizontal pada 360x800, 768x1024, dan 1440x900.
- Tangkapan layar penuh 360x800 dan 1440x900 diperiksa langsung tanpa console error atau pageerror.

### Tahap 4 — Alur kuis

- Implementasikan provider dan reducer.
- Bangun pertanyaan, pilihan radio, navigasi, dan indikator posisi.
- Hubungkan jawaban dengan state berdasarkan ID pertanyaan.
- Terapkan aturan perubahan jawaban dan pengosongan data peserta.
- Arahkan ke formulir hanya setelah delapan jawaban lengkap.

**Selesai ketika:** pengguna dapat menjawab, mundur, mengubah jawaban, dan melanjutkan tanpa kehilangan pilihan.

**Status implementasi:** selesai. `QuizProvider` dipasang pada root layout dan menyimpan jawaban, indeks pertanyaan, serta peserta dalam memori melalui reducer. `QuizFlow` menampilkan satu dari delapan pertanyaan, radio native dengan satu pilihan, posisi pertanyaan, jumlah jawaban, dan navigasi. Pilihan tidak memindahkan pertanyaan secara otomatis. Tombol lanjut aktif setelah jawaban dipilih; tombol terakhir menuju `/data-diri` hanya ketika delapan jawaban valid sudah lengkap.

Seluruh CTA `Mulai Kuis` memakai `StartQuizLink` untuk mengosongkan sesi, termasuk ketika CTA diklik pada route kuis yang sama. Navigasi biasa dan Browser Back mempertahankan jawaban serta posisi, sedangkan refresh memulai sesi kosong. Mengganti jawaban mengosongkan peserta; memilih jawaban yang sama tidak menghapusnya.

Antarmuka untuk Tahap 5: `useQuiz()` menyediakan `state`, `answerQuestion`, `setQuestionIndex`, `submitParticipant`, dan `restart`. Reducer menerima peserta yang valid dan sudah di-trim hanya setelah delapan jawaban lengkap. Formulir, hasil, dan guard akses langsung tetap belum dibuat; route `/data-diri` dan `/hasil` masih sementara.

Hasil verifikasi Tahap 4:

- `npm test` lulus: 4 file, 37 unit test, termasuk 15 pengujian reducer baru.
- `npm run lint`, `npm run typecheck`, dan build statis lokal lulus.
- `npm run test:e2e` lulus: 16 pengujian Chromium, termasuk 8 pengujian baru untuk kuis, pilihan tunggal, navigasi, ketiga CTA, reset pada route yang sama, refresh, dan keyboard pada lebar 360 px.
- Build dengan `GITHUB_PAGES=true` lulus. Alur delapan jawaban hingga `/belajarpas/data-diri/`, Browser Back, dan reset sesi diperiksa langsung di Chromium pada prefix `/belajarpas`, tanpa console error atau pageerror.
- Tangkapan layar kuis 360x800 dan 1440x900 diperiksa langsung. Fokus berpindah ke judul pertanyaan saat pertanyaan berubah, dan layar mobile tidak mengalami scroll horizontal.

Tahap 5–7 belum dikerjakan. Perubahan tahap sebelumnya di folder kerja dipertahankan.

### Tahap 5 — Formulir, hasil, dan guard

- Implementasikan field, validasi, error, dan pengaturan fokus.
- Hubungkan submit valid ke halaman hasil.
- Tampilkan hasil, tips, distribusi, dan keterangan seri.
- Implementasikan guard pada formulir dan hasil.
- Hubungkan tombol mengulang kuis.
- Verifikasi perilaku refresh sesuai ketetapan state sementara.

**Selesai ketika:** alur landing → kuis → formulir → hasil berjalan penuh.

**Status implementasi:** selesai. `ParticipantForm` memakai `TextField` dan validasi terpusat untuk nama serta email dummy. Error tampil pada field terkait dengan `aria-invalid`/`aria-describedby`, fokus berpindah ke field invalid pertama, dan data yang valid di-trim sebelum masuk ke Context. Tombol kembali membuka pertanyaan kedelapan tanpa menghapus pilihan.

`QuizResult` menghitung hasil langsung dari jawaban terkini: sapaan, kategori utama, deskripsi, tiga tips, distribusi jumlah pilihan dan bar yang memiliki label aksesibel, keterangan seri, serta pengingat refleksi preferensi. Email tidak ditampilkan. `Ulangi Kuis` menghapus jawaban dan peserta; kembali ke beranda mempertahankan sesi.

`QuizGuard` tidak merender isi halaman yang syaratnya belum terpenuhi dan menggunakan `router.replace`: jawaban belum lengkap menuju `/kuis`; hasil tanpa peserta valid menuju `/data-diri`. Refresh mengosongkan memori sehingga halaman terlindungi kembali ke kuis. Browser Back/Forward tetap memeriksa state terkini, termasuk ketika jawaban berubah dan peserta harus diisi ulang.

Hasil verifikasi Tahap 5:

- Lint, TypeScript, 37 unit test, dan build statis lulus.
- Seluruh 21 pengujian Chromium lulus. Lima skenario baru memeriksa validasi/fokus/trim, hasil visual dan tiga tips/distribusi, pengulangan yang menghapus peserta, refresh hasil, kewajiban formulir ulang saat jawaban berubah, serta tombol kembali ke kuis.
- Pengujian route disesuaikan dengan guard; akses langsung ke formulir dan hasil tanpa sesi mengarah ke kuis.
- Tidak ada endpoint, database, pengiriman email, atau penyimpanan browser yang ditambahkan.

Tahap 6 dan Tahap 7 belum dikerjakan pada commit ini.

### Tahap 6 — Pengujian dan perbaikan

- Jalankan pemeriksaan pada bagian 5.
- Perbaiki kegagalan sebelum menambah dekorasi.
- Periksa keyboard, mobile, error formulir, refresh, dan akses route langsung.
- Pastikan tidak ada console error atau hydration warning.

**Selesai ketika:** seluruh kriteria penerimaan terpenuhi.

**Status implementasi:** selesai untuk kriteria fungsional dan pemeriksaan lokal. Suite browser diperluas dengan 12 skenario penerimaan dan fixture audit runtime otomatis pada seluruh test. Pemeriksaan error field dibatasi pada konten utama agar pengumuman navigasi bawaan Next.js tidak ikut dihitung sebagai error formulir.

Hasil verifikasi Tahap 6:

- Lint, TypeScript, dan 37 unit test lulus. Suite final Playwright Chromium lulus: 33 test.
- Ketiga kategori, tiga tips sesuai kategori, distribusi skor, serta seri 4–4–0 dan 3–3–2 diperiksa melalui alur browser penuh.
- Alur kuis, formulir, hasil, dan pengulangan berhasil diselesaikan menggunakan keyboard. Fokus pertanyaan dan field invalid diperiksa.
- Landing page, formulir dengan error, serta hasil diperiksa pada 360x800, 768x1024, dan 1440x900. Nama 80 karakter tetap membungkus tanpa scroll horizontal; kontrol formulir memiliki tinggi minimal 44 px. Tangkapan layar diperiksa langsung.
- Seluruh test mengaudit console error, pageerror, dan hydration warning browser; tidak ditemukan pada suite yang lulus.
- Skenario data dummy memeriksa bahwa nama dirender sebagai teks, email tidak muncul pada hasil/URL, isian tidak terkirim melalui request halaman, serta cookies/localStorage/sessionStorage tetap kosong.
- Refresh formulir/hasil, perubahan jawaban, pengulangan sesi, Browser Back setelah mengulang, dan jawaban yang tidak berubah diperiksa.
- Build statis lokal dan build dengan `GITHUB_PAGES=true` lulus. Pada prefix `/belajarpas`, tiga kategori dan dua pola seri diuji langsung di Chromium, termasuk validasi, guard, tips/distribusi, restart/history, dan refresh hasil tanpa console error atau pageerror.

Tahap 7 tetap belum dikerjakan: belum ada deployment atau tautan demo aktif, dan paket screenshot/dokumentasi pengumpulan belum diterbitkan. Commit Tahap 5 dan Tahap 6 dibuat terpisah secara lokal tanpa push.

### Tahap 7 — Demo dan dokumentasi pengumpulan

**Status implementasi:** selesai. Workflow GitHub Actions menjalankan pemeriksaan sebelum publikasi ke GitHub Pages. Tiga screenshot tersimpan di `docs/screenshots`; script pengambilan ulang dan `docs/SUBMISSION.md` tersedia. Screenshot diambil ulang langsung dari situs publik menggunakan data contoh.

Hasil verifikasi Tahap 7:

- [Workflow publikasi pertama](https://github.com/bzt29/belajarpas/actions/runs/51247073250) selesai sukses: job verifikasi dan deployment lulus.
- Demo publik merespons HTTP 200 dan konten landing page sesuai.
- Alur browser pada URL publik diperiksa langsung: landing → 8 pertanyaan → validasi formulir → hasil/tips/distribusi. Guard, refresh, aset, serta tampilan mobile berjalan tanpa console error atau pageerror.
- Tiga screenshot, langkah menjalankan aplikasi, ringkasan proses, instruksi AI, tools, serta batasan disusun dalam dokumen pengumpulan.
- Verifikasi publik selesai sekitar 11.30 WIB pada 23 Desember 2026, sebelum tenggat 12.00 WIB. Seluruh kebutuhan dalam cakupan brief selesai.

Konfigurasi Next.js:

```ts
{
  output: "export",
  trailingSlash: true,
  basePath:
    process.env.GITHUB_PAGES === "true"
      ? "/belajarpas"
      : ""
}
```

- Pada lokal, `basePath` kosong.
- Build GitHub Pages menggunakan `GITHUB_PAGES=true`.
- Gunakan navigasi Next.js agar prefix route ditangani dengan benar.
- Dekorasi memakai CSS atau SVG inline sehingga tidak bergantung pada path aset eksternal.
- Jangan menggunakan fitur server yang tidak tersedia pada static export.
- Preview hasil ekspor menggunakan static server, bukan `next start`.

Workflow GitHub Actions:

1. Pada pull request dan push ke `main`: install dengan `npm ci`, lint, typecheck, unit test, build lokal, lalu Playwright Chromium.
2. Pada push `main` atau pemicu manual, setelah pemeriksaan berhasil: build ulang dengan konfigurasi GitHub Pages.
3. Unggah folder `out` dan deploy menggunakan actions resmi GitHub Pages.
4. Berikan izin `pages: write` dan `id-token: write` hanya pada job deployment.
5. Setelah deploy, periksa landing page, navigasi, aset, dan refresh route pada URL sebenarnya.

Demo aktif: [https://bzt29.github.io/belajarpas/](https://bzt29.github.io/belajarpas/), sudah diverifikasi setelah deployment berhasil.

Dokumentasi pengumpulan harus berisi:

- URL demo yang benar-benar dapat dibuka.
- Tiga screenshot: landing page, pertanyaan kuis, dan hasil.
- Langkah instalasi dan menjalankan aplikasi.
- Ringkasan proses pengerjaan.
- Prompt utama dan instruksi per tahap yang benar-benar digunakan.
- Tools yang benar-benar digunakan.
- Hasil pemeriksaan dan keterbatasan.
- Bagian yang belum selesai beserta alasan, apabila ada.

Gunakan nama dan email contoh untuk pengujian serta screenshot.

### Prompt utama untuk AI pelaksana

```text
Anda mengimplementasikan BelajarPas berdasarkan issue rencana di repository ini.

Baca README, dokumen rencana, dan instruksi AGENTS.md yang berlaku.
Ikuti keputusan produk dan teknis dalam rencana; jangan mengganti stack,
aturan penilaian, isi pertanyaan, route, atau perilaku state.

Kerjakan hanya satu tahap yang diminta dalam satu giliran.
Sebelum mengedit, periksa berkas yang sudah ada.
Pertahankan hasil tahap sebelumnya dan jangan menulis ulang seluruh proyek.

Gunakan Next.js App Router, TypeScript strict, Tailwind CSS, dan npm.
Pisahkan konten, logika penilaian, state, dan komponen tampilan.
Jangan menambah database, login, API, penyimpanan browser, atau layanan email.
Semua nama dan email bersifat dummy dan hanya berada dalam memori.

Setelah mengerjakan tahap:
1. Jalankan pemeriksaan yang relevan.
2. Laporkan perubahan dan hasil pemeriksaan sebenarnya.
3. Sebutkan bagian yang belum selesai.
4. Jangan menyatakan tahap selesai jika kriteria penerimaannya belum terpenuhi.

Jangan mengarang hasil test, URL demo aktif, screenshot, atau tools yang digunakan.
```

Instruksi per tahap:

```text
Kerjakan Tahap [nomor] pada rencana BelajarPas.
Gunakan spesifikasi produk, kontrak data, dan kriteria selesai pada issue.
Selesaikan tahap ini saja, periksa hasilnya, lalu laporkan statusnya.
```

Jika ditemukan kegagalan:

```text
Perbaiki kegagalan berikut tanpa memperluas fitur:
[tempelkan pesan error atau langkah reproduksi]

Periksa penyebabnya dari kode yang ada.
Lakukan perubahan seperlunya dan jalankan kembali pemeriksaan yang relevan.
```

## 5. Pengujian dan kriteria penerimaan

### 5.1 Pengujian logika

| Skenario | Hasil yang diharapkan |
|---|---|
| Semua jawaban visual | Visual 8, kategori lain 0 |
| Semua jawaban auditori | Auditori 8, kategori lain 0 |
| Semua jawaban kinestetik | Kinestetik 8, kategori lain 0 |
| Distribusi 5–2–1 | Kategori dengan 5 poin menjadi utama |
| Seri 4–4–0 | Jawaban terakhir di antara dua kategori seri menentukan hasil |
| Seri 3–3–2 dengan jawaban terakhir kategori 2 poin | Penelusuran melewati jawaban tersebut dan memilih kategori seri yang terakhir muncul |
| Jawaban belum lengkap | Tidak dapat menghasilkan hasil |
| Jawaban kategori tidak valid | Tidak dianggap lengkap |
| Mengganti pilihan pertanyaan | Total tetap 8 setelah seluruh pertanyaan dijawab |
| Nama hanya spasi atau terlalu pendek | Ditolak |
| Email kosong atau salah format | Ditolak |
| Nama dan email memiliki spasi di tepi | Disimpan dalam state setelah di-trim |

### 5.2 Pengujian browser

Playwright wajib mencakup:

- Alur lengkap untuk hasil visual, auditori, dan kinestetik.
- Satu alur dengan skor seri.
- Tombol lanjut tidak aktif sebelum memilih.
- Kembali ke pertanyaan sebelumnya mempertahankan jawaban.
- Mengubah jawaban memperbarui hasil.
- Formulir invalid tidak membuka halaman hasil.
- Akses langsung ke route formulir dan hasil mengikuti aturan guard.
- Refresh halaman hasil mengosongkan sesi dan mengarahkan ke kuis.
- Mengulang kuis menghapus jawaban dan data peserta.
- Mengubah jawaban setelah pernah mengirim formulir mewajibkan submit formulir lagi.

Lakukan pemeriksaan tampilan pada ukuran **360 × 800**, **768 × 1024**, dan **1440 × 900**. Periksa pula navigasi keyboard dan fokus yang terlihat.

### 5.3 Definition of Done

**Untuk permintaan repository dan issue:**

- [x] Repository public `bzt29/belajarpas` telah dibuat.
- [x] README dan dokumen rencana telah di-commit.
- [x] Satu issue memuat seluruh rencana dan checklist pengerjaan.
- [x] README menautkan issue sebenarnya.
- [x] Tautan repository dan issue telah diverifikasi dan diserahkan.

**Untuk aplikasi pada implementasi lanjutan:**

- [x] Landing page sesuai desain dan seluruh CTA berfungsi.
- [x] Terdapat tepat 8 pertanyaan dengan pilihan tunggal.
- [x] Pengguna dapat kembali dan mengubah jawaban.
- [x] Formulir wajib diisi sebelum hasil tampil.
- [x] Ketiga kategori, aturan seri, dan tips berfungsi sesuai rencana.
- [x] Tidak ada backend atau penyimpanan data peserta.
- [x] Lint, typecheck, unit test, pengujian browser, dan build lulus.
- [x] Tampilan mobile dan navigasi keyboard diperiksa.
- [x] Demo GitHub Pages dapat dicoba.
- [x] Tiga screenshot dan dokumentasi proses tersedia.
- [x] Status penyelesaian dilaporkan sesuai kondisi sebenarnya.
