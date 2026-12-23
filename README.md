# BelajarPas — Kuis Gaya Belajar

Aplikasi mini berbahasa Indonesia untuk siswa SMA dan mahasiswa: jawab 8 pertanyaan, isi nama dan email dummy, lalu lihat preferensi belajar visual, auditori, atau kinestetik beserta tips singkat.

**[Coba demo BelajarPas](https://bzt29.github.io/belajarpas/)** · **[Bahan pengumpulan lengkap](docs/SUBMISSION.md)**

## Status

Tahap 0 sampai Tahap 7 selesai. Landing page `/` dan komponen bersama sudah tersedia di `src/components`. Empat route (`/`, `/kuis`, `/data-diri`, `/hasil`) memakai layout bersama dan diekspor menjadi HTML statis. Data pertanyaan, penilaian, state, formulir, hasil, guard, dan unit test tersedia di `src/features/quiz`.

Halaman `/kuis` sudah interaktif: satu pertanyaan per layar, pilihan tunggal, indikator posisi, serta tombol maju dan mundur yang mempertahankan jawaban. Setelah delapan jawaban lengkap, tombol terakhir membuka `/data-diri`. Ketiga CTA “Mulai Kuis” selalu memulai sesi kosong. Navigasi biasa mempertahankan sesi, sedangkan refresh menghapus progres.

Formulir `/data-diri` memvalidasi nama dan email dummy sebelum menampilkan hasil. Halaman `/hasil` menyapa peserta dan menampilkan kategori utama, tiga tips, distribusi jawaban, serta penjelasan jika skor seri. Guard mengarahkan sesi tanpa jawaban lengkap ke kuis dan hasil tanpa peserta valid ke formulir. Mengubah jawaban mewajibkan formulir diisi ulang; “Ulangi Kuis” menghapus seluruh sesi.

Pengujian fungsional dan tampilan selesai: 37 unit test dan 33 pengujian browser lulus. Demo GitHub Pages aktif dan sudah diuji langsung. Tiga screenshot, langkah kerja, prompt, tools, dan hasil validasi tersedia dalam dokumen pengumpulan.

## Rencana implementasi

- [Paket pengumpulan: demo, 3 screenshot, langkah kerja, prompt, dan tools](docs/SUBMISSION.md)
- [Bagian 3B: kerangka landing page, alur pengunjung, dan catatan HP](docs/SUBMISSION.md#3b-rencana-landing-page)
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
| `npm run screenshots` | Mengambil tiga screenshot dari preview yang sudah berjalan |

Unit test logika kuis berada di `src/features/quiz/*.test.ts`. Vitest hanya mencari unit test dalam `src`, sehingga tidak menjalankan test Playwright.

Sebelum menjalankan pengujian browser untuk pertama kali:

```bash
npx playwright install chromium --only-shell
npm run test:e2e
```

Playwright menjalankan dan menghentikan preview secara otomatis; pastikan port 4173 tidak sedang digunakan preview lain.

### Build GitHub Pages

Workflow `.github/workflows/pages.yml` menjalankan lint, TypeScript, unit test, build lokal, dan pengujian browser pada pull request serta push ke `main`. Setelah verifikasi pada `main` lulus, workflow mengekspor build dengan prefix `/belajarpas` dan memublikasikannya melalui GitHub Pages. [Publikasi pertama](https://github.com/bzt29/belajarpas/actions/runs/51247073250) selesai sukses.

```bash
GITHUB_PAGES=true npm run build
```

Konfigurasi ini menambahkan prefix `/belajarpas` pada route dan aset. Build lokal biasa memakai prefix kosong. Jalankan kembali `npm run build` tanpa variabel tersebut sebelum memakai preview lokal biasa. Deployment otomatis sudah aktif sejak Tahap 7.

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

API state tersedia melalui `useQuiz()`: `state`, `answerQuestion`, `setQuestionIndex`, `submitParticipant`, dan `restart`. Mengubah jawaban menghapus peserta yang pernah dikirim; mengulang pilihan yang sama mempertahankan peserta. `submitParticipant` memeriksa kelengkapan jawaban dan validasi data sebelum menyimpannya dalam memori. UI formulir dan hasil menggunakan API ini sejak Tahap 5.

### Pemeriksaan Tahap 5

- Lint, TypeScript, 37 unit test, dan build statis lulus.
- Seluruh 21 pengujian Playwright Chromium lulus, termasuk error formulir, fokus invalid pertama, pemangkasan spasi, hasil/tips/distribusi, pengulangan, refresh hasil, perubahan jawaban yang mewajibkan formulir ulang, dan tombol kembali ke pertanyaan kedelapan.
- Akses langsung ke formulir atau hasil tanpa sesi diarahkan ke kuis; halaman hasil tidak dirender sebelum syaratnya terpenuhi.
- Nama dirender sebagai teks React; email tidak ditampilkan pada hasil atau disertakan dalam URL. Tidak ada endpoint atau penyimpanan data baru.

### Pemeriksaan Tahap 6

- Lint, TypeScript, dan 37 unit test lulus. Suite final Playwright Chromium lulus dengan 33 test; seluruh test mengaudit console error, pageerror, dan hydration warning browser.
- Kategori visual, auditori, dan kinestetik diperiksa beserta tips serta distribusinya. Dua pola seri (4–4–0 dan 3–3–2) mengikuti jawaban terakhir di antara kategori seri.
- Alur kuis, formulir, hasil, dan pengulangan dapat diselesaikan dengan keyboard. Guard, refresh, perubahan jawaban, dan Browser Back setelah reset diperiksa.
- Tampilan landing page, formulir error, dan hasil diperiksa pada 360x800, 768x1024, dan 1440x900. Nama 80 karakter tidak menyebabkan scroll horizontal, dan kontrol formulir memiliki tinggi minimal 44 px. Screenshot verifikasi ada di folder `test-results` yang diabaikan Git.
- Skenario data dummy memastikan nama tetap berupa teks, email tidak muncul pada hasil/URL, tidak ada isian yang terkirim melalui request halaman, dan cookies/localStorage/sessionStorage kosong.
- Build lokal dan GitHub Pages lulus. Tiga kategori dan dua pola seri, validasi, guard, pengulangan/history, serta refresh hasil juga diperiksa pada prefix `/belajarpas` melalui static server lokal.

Pada akhir Tahap 6, commit Tahap 5 dan Tahap 6 disimpan terpisah secara lokal. Publikasi dilakukan pada Tahap 7.

### Pengumpulan Tahap 7

- Demo aktif: [bzt29.github.io/belajarpas](https://bzt29.github.io/belajarpas/).
- [Bahan pengumpulan](docs/SUBMISSION.md) memuat 3 screenshot, langkah kerja, instruksi AI, tools, dan hasil pemeriksaan.
- Screenshot berada di `docs/screenshots` dan diambil langsung dari demo publik. Script `npm run screenshots` dapat digunakan untuk mengambil ulang dari preview; gunakan `SCREENSHOT_BASE_URL=https://bzt29.github.io/belajarpas/ npm run screenshots` untuk mengambil dari demo.
- Situs publik diverifikasi sekitar 11.30 WIB pada 23 Desember 2026: alur lengkap hingga hasil, guard, refresh, aset, dan mobile berjalan tanpa error browser.

## Proses dan tools

Perencanaan dan fondasi aplikasi dikerjakan dengan bantuan Codex. Tools yang digunakan: Git, GitHub CLI, Node.js, npm, create-next-app 16.5.3, TypeScript, ESLint, Vitest, serta Playwright. Dokumentasi resmi Next.js dan panduan yang disertakan dalam package Next.js digunakan untuk memeriksa konfigurasi.

Scaffold dibuat dalam direktori sementara, lalu dipindahkan tanpa menimpa README, dokumen rencana, atau riwayat Git. Pilihan scaffold: TypeScript, Tailwind CSS, ESLint, App Router, `src`, alias `@/*`, npm, tanpa React Compiler, Cache Components, dan agent feedback.

Instruksi awal pengguna untuk Tahap 1:

> /home/bezethade/Documents/project/belajarpas/docs/PLAN.md — oke lanjutkan tahap 1 nya duluu

Instruksi pengguna untuk Tahap 4:

> okee lanjut tahap 4 sekarang /home/bezethade/Documents/project/belajarpas/docs/PLAN.md

Instruksi pengguna untuk Tahap 5 dan 6:

> selanjutnya kerjakan tahap 5 dan 6 kemudian commit per tahap

Instruksi pengguna untuk Tahap 7:

> lanjut tahap 7 kerjakan dengan cepat deadline tugas sampai 12.00

Implementasi mengikuti [dokumen rencana](docs/PLAN.md#prompt-utama-untuk-ai-pelaksana). Seluruh tahap selesai. Commit implementasi dibuat per tahap; Tahap 7 memublikasikan aplikasi dan bahan pengumpulan ke GitHub.

BelajarPas adalah produk fiktif untuk demonstrasi.
