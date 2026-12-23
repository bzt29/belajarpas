# BelajarPas — Kuis Gaya Belajar

Aplikasi mini berbahasa Indonesia untuk siswa SMA dan mahasiswa yang sedang dikembangkan. Alur yang direncanakan: jawab 8 pertanyaan, isi nama dan email dummy, lalu lihat preferensi belajar visual, auditori, atau kinestetik beserta tips singkat.

## Status

Tahap 0 sampai Tahap 4 selesai. Landing page `/` dan komponen bersama sudah tersedia di `src/components`. Empat route (`/`, `/kuis`, `/data-diri`, `/hasil`) memakai layout bersama dan dapat diekspor menjadi HTML statis. Data pertanyaan, deskripsi/tips kategori, logika penilaian, validasi formulir, state kuis, dan unit test tersedia di `src/features/quiz`.

Halaman `/kuis` sudah interaktif: satu pertanyaan per layar, pilihan tunggal, indikator posisi, serta tombol maju dan mundur yang mempertahankan jawaban. Setelah delapan jawaban lengkap, tombol terakhir membuka `/data-diri`. Ketiga CTA “Mulai Kuis” selalu memulai sesi kosong. Navigasi biasa mempertahankan sesi, sedangkan refresh menghapus progres.

Formulir, halaman hasil sebenarnya, guard route, deployment, serta screenshot pengumpulan mengikuti tahap berikutnya. Halaman `/data-diri` dan `/hasil` masih sementara; guard akses langsung baru dikerjakan pada Tahap 5.

## Rencana implementasi

- [Rencana lengkap dan checklist implementasi](docs/PLAN.md)
- [Issue utama: rencana lengkap dan checklist pengerjaan](https://github.com/bzt29/belajarpas/issues/1)

Rencana mencakup spesifikasi landing page, empat route, isi 8 pertanyaan, penilaian dan skor seri, formulir dummy, struktur kode, pengujian, deployment, serta prompt untuk AI pelaksana.

## Stack

- Next.js 16.5.3 App Router dan TypeScript strict.
- Tailwind CSS dengan desain modern ceria.
- React 19.3.1 dengan Context dan reducer; jawaban serta peserta hanya berada dalam memori.
- Vitest untuk unit test dan Playwright Chromium untuk smoke test route.
- Static export dan GitHub Pages.
- Node.js 22 dan npm.

Tidak memerlukan login, database, backend, penyimpanan browser, atau pengiriman email. Hasil kuis ditampilkan sebagai refleksi preferensi, bukan diagnosis.

## Menjalankan proyek

Gunakan Node.js 22; `.nvmrc` tersedia jika memakai nvm.

```bash
nvm use
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Jika tidak memakai nvm, cukup pastikan `node --version` menunjukkan versi 22 sebelum menjalankan npm.

Untuk memeriksa hasil ekspor produksi:

```bash
npm run build
npm run preview
```

Buka [localhost:4173](http://localhost:4173). Preview menyajikan folder `out`; `npm start` juga menjalankan preview statis.

### Perintah proyek

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build produksi dan static export ke `out` |
| `npm run preview` | Menyajikan hasil build pada port 4173 |
| `npm start` | Alias untuk preview statis |
| `npm run lint` | Memeriksa kode dengan ESLint CLI |
| `npm run typecheck` | Menyiapkan tipe route Next.js dan memeriksa TypeScript |
| `npm test` | Menjalankan unit test di dalam `src` |
| `npm run test:e2e` | Membuat build baru lalu memeriksa route, landing page, dan alur kuis di Chromium |

Unit test logika kuis berada di `src/features/quiz/*.test.ts`. Vitest hanya mencari unit test dalam `src`, sehingga tidak menjalankan test Playwright.

Sebelum menjalankan pengujian browser untuk pertama kali:

```bash
npx playwright install chromium --only-shell
npm run test:e2e
```

Playwright menjalankan dan menghentikan preview secara otomatis; pastikan port 4173 tidak sedang digunakan preview lain.

### Build GitHub Pages

```bash
GITHUB_PAGES=true npm run build
```

Konfigurasi ini menambahkan prefix `/belajarpas` pada route dan aset. Build lokal biasa memakai prefix kosong. Jalankan kembali `npm run build` tanpa variabel tersebut sebelum memakai preview lokal biasa. Deployment otomatis baru dikerjakan pada Tahap 7; belum ada URL demo aktif yang diklaim.

### Pemeriksaan Tahap 1

- `npm ci`, lint, TypeScript, dan build statis lokal berhasil dijalankan.
- Empat route hasil ekspor lokal merespons HTTP 200.
- Build GitHub Pages berhasil; empat route, tautan internal, dan sembilan aset CSS/JavaScript/ikon berhasil diperiksa pada prefix `/belajarpas` melalui static server sementara.
- Vitest berhasil memuat konfigurasi; belum ada unit test dan tidak dihitung sebagai test logika yang lulus.
- Kelima smoke test Playwright Chromium lulus: empat route dapat dibuka langsung dan navigasi antarrute bekerja tanpa error JavaScript yang tidak tertangani.

Pada npm 9, beberapa plugin bawaan ESLint Next.js menampilkan peringatan rentang peer dependency untuk ESLint 10. Instalasi `npm ci` tetap berhasil dan pemeriksaan lint lulus menggunakan versi dari lockfile.

### Pemeriksaan Tahap 4

- Lint, TypeScript, dan build statis lokal lulus.
- Seluruh 37 unit test lulus, termasuk penggantian jawaban, pengosongan peserta, navigasi, validasi peserta, dan reset sesi pada reducer.
- Seluruh 16 pengujian Playwright Chromium lulus. Pengujian baru mencakup penyelesaian delapan pertanyaan, penyimpanan pilihan saat mundur, reset ketiga CTA, reset pada route yang sama, refresh, dan penggunaan keyboard pada lebar 360 px.
- Build dengan prefix GitHub Pages `/belajarpas` dan alur lengkap kuis menuju halaman data diri berhasil diperiksa di Chromium, tanpa console error atau pageerror.
- Tampilan kuis mobile 360x800 dan desktop 1440x900 diperiksa langsung. Fokus mengikuti perubahan pertanyaan dan tidak ada scroll horizontal pada pemeriksaan mobile.

API state untuk kelanjutan Tahap 5 tersedia melalui `useQuiz()`: `state`, `answerQuestion`, `setQuestionIndex`, `submitParticipant`, dan `restart`. Mengubah jawaban menghapus peserta yang pernah dikirim; mengulang pilihan yang sama mempertahankan peserta. `submitParticipant` memeriksa kelengkapan jawaban dan validasi data sebelum menyimpannya dalam memori. UI formulir dan hasil belum tersedia.

## Proses dan tools

Perencanaan dan fondasi aplikasi dikerjakan dengan bantuan Codex. Tools yang digunakan: Git, GitHub CLI, Node.js, npm, create-next-app 16.5.3, TypeScript, ESLint, Vitest, serta Playwright. Dokumentasi resmi Next.js dan panduan yang disertakan dalam package Next.js digunakan untuk memeriksa konfigurasi.

Scaffold dibuat dalam direktori sementara, lalu dipindahkan tanpa menimpa README, dokumen rencana, atau riwayat Git. Pilihan scaffold: TypeScript, Tailwind CSS, ESLint, App Router, `src`, alias `@/*`, npm, tanpa React Compiler, Cache Components, dan agent feedback.

Instruksi awal pengguna untuk Tahap 1:

> /home/bezethade/Documents/project/belajarpas/docs/PLAN.md — oke lanjutkan tahap 1 nya duluu

Instruksi pengguna untuk Tahap 4:

> okee lanjut tahap 4 sekarang /home/bezethade/Documents/project/belajarpas/docs/PLAN.md

Implementasi mengikuti prompt utama dan instruksi satu tahap dalam [dokumen rencana](docs/PLAN.md#prompt-utama-untuk-ai-pelaksana). Tahap berikutnya adalah formulir, hasil, dan guard; belum dikerjakan pada perubahan ini.

BelajarPas adalah produk fiktif untuk demonstrasi.
