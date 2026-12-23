# BelajarPas — Kuis Gaya Belajar

Aplikasi mini berbahasa Indonesia untuk siswa SMA dan mahasiswa yang sedang dikembangkan. Alur yang direncanakan: jawab 8 pertanyaan, isi nama dan email dummy, lalu lihat preferensi belajar visual, auditori, atau kinestetik beserta tips singkat.

## Status

Tahap 0 dan Tahap 1 selesai. Fondasi Next.js dan empat route sementara sudah tersedia: `/`, `/kuis`, `/data-diri`, dan `/hasil`. Semua memakai layout bersama dan dapat diekspor menjadi HTML statis.

Kuis, formulir, penilaian, hasil sebenarnya, dan guard route belum diimplementasikan. Landing page lengkap, deployment, serta screenshot pengumpulan mengikuti tahap berikutnya. Halaman sementara menyatakan keterbatasan ini secara langsung.

## Rencana implementasi

- [Rencana lengkap dan checklist implementasi](docs/PLAN.md)
- [Issue utama: rencana lengkap dan checklist pengerjaan](https://github.com/bzt29/belajarpas/issues/1)

Rencana mencakup spesifikasi landing page, empat route, isi 8 pertanyaan, penilaian dan skor seri, formulir dummy, struktur kode, pengujian, deployment, serta prompt untuk AI pelaksana.

## Stack

- Next.js 16.5.3 App Router dan TypeScript strict.
- Tailwind CSS dengan desain modern ceria.
- React 19.3.1; state kuis dengan Context dan reducer direncanakan untuk Tahap 4.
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
| `npm run test:e2e` | Membuat build baru lalu memeriksa route dan navigasi di Chromium |

Pada Tahap 1 belum ada unit test logika kuis. Script Vitest memakai `--passWithNoTests` sehingga runner dapat disiapkan tanpa menambahkan test kosong. Hapus flag ini saat unit test sesungguhnya ditambahkan pada Tahap 2. Vitest hanya mencari unit test dalam `src`, sehingga tidak menjalankan test Playwright.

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

## Proses dan tools

Perencanaan dan fondasi aplikasi dikerjakan dengan bantuan Codex. Tools yang digunakan: Git, GitHub CLI, Node.js, npm, create-next-app 16.5.3, TypeScript, ESLint, Vitest, serta Playwright. Dokumentasi resmi Next.js dan panduan yang disertakan dalam package Next.js digunakan untuk memeriksa konfigurasi.

Scaffold dibuat dalam direktori sementara, lalu dipindahkan tanpa menimpa README, dokumen rencana, atau riwayat Git. Pilihan scaffold: TypeScript, Tailwind CSS, ESLint, App Router, `src`, alias `@/*`, npm, tanpa React Compiler, Cache Components, dan agent feedback.

Instruksi utama pengguna untuk tahap ini:

> /home/bezethade/Documents/project/belajarpas/docs/PLAN.md — oke lanjutkan tahap 1 nya duluu

Implementasi mengikuti prompt utama dan instruksi satu tahap dalam [dokumen rencana](docs/PLAN.md#prompt-utama-untuk-ai-pelaksana). Tahap berikutnya adalah data pertanyaan, validasi, dan penilaian; belum dikerjakan pada perubahan ini.

BelajarPas adalah produk fiktif untuk demonstrasi.
