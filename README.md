# BelajarPas — Kuis Gaya Belajar

Rencana aplikasi mini berbahasa Indonesia untuk siswa SMA dan mahasiswa: jawab 8 pertanyaan, isi nama dan email dummy, lalu lihat preferensi belajar visual, auditori, atau kinestetik beserta tips singkat.

## Status

Tahap 0 selesai: repository public dan issue perencanaan telah dibuat serta diverifikasi. Aplikasi, pengujian, screenshot, dan demo belum dibuat. Pembuatan repository dan issue tidak berarti implementasi aplikasi sudah selesai.

## Rencana implementasi

- [Rencana lengkap dan checklist implementasi](docs/PLAN.md)
- [Issue utama: rencana lengkap dan checklist pengerjaan](https://github.com/bzt29/belajarpas/issues/1)

Rencana mencakup spesifikasi landing page, empat route, isi 8 pertanyaan, penilaian dan skor seri, formulir dummy, struktur kode, pengujian, deployment, serta prompt untuk AI pelaksana.

## Stack yang direncanakan

- Next.js 16.5.3 App Router dan TypeScript strict.
- Tailwind CSS dengan desain modern ceria.
- React Context dan reducer; data hanya dalam memori selama sesi halaman.
- Vitest dan Playwright.
- Static export dan GitHub Pages.
- Node.js 22 dan npm.

Tidak memerlukan login, database, backend, penyimpanan browser, atau pengiriman email. Hasil kuis ditampilkan sebagai refleksi preferensi, bukan diagnosis.

## Menjalankan proyek

Belum ada kode aplikasi atau perintah instalasi yang dapat dijalankan. Ikuti tahap implementasi dalam rencana; instruksi menjalankan aplikasi akan ditambahkan setelah implementasi tersedia.

## Proses dan tools

Perencanaan disusun dengan bantuan Codex. Tools yang dipakai pada tahap dokumentasi: pemeriksaan filesystem dan Git, GitHub CLI, serta dokumentasi resmi Next.js dan GitHub. Prompt implementasi yang direncanakan tersedia dalam dokumen rencana; prompt tersebut belum dijalankan untuk membangun aplikasi.

BelajarPas adalah produk fiktif untuk demonstrasi.
