# Pengumpulan BelajarPas — Kuis Gaya Belajar

- Demo aktif: [BelajarPas](https://bzt29.github.io/belajarpas/).
- Kode: [repository public](https://github.com/bzt29/belajarpas).
- Perencanaan: [GitHub issue](https://github.com/bzt29/belajarpas/issues/1) dan [PLAN.md](PLAN.md).

## Aplikasi

BelajarPas adalah produk fiktif untuk siswa SMA dan mahasiswa. Pengguna menjawab 8 pertanyaan, mengisi nama dan email dummy, lalu mendapat kategori visual, auditori, atau kinestetik dengan tiga tips dan distribusi jawabannya. Tidak perlu akun atau database. Hasil merupakan refleksi preferensi saat ini, bukan diagnosis.

## Tiga tangkapan layar

1. [Landing page](screenshots/01-landing.png) — desktop 1440 px.
2. [Kuis](screenshots/02-kuis.png) — mobile 360 px.
3. [Hasil dan tips](screenshots/03-hasil.png) — desktop 1440 px, memakai data contoh.

![Landing page](screenshots/01-landing.png)

![Kuis pada layar mobile](screenshots/02-kuis.png)

![Halaman hasil dan tips](screenshots/03-hasil.png)

## Langkah kerja

1. Memastikan target pengguna, alur, dan batas produk; menyusun rencana rinci dan aturan penilaian di GitHub issue.
2. Menyiapkan Next.js App Router, TypeScript, Tailwind CSS, dan static export.
3. Menulis 8 pertanyaan, validasi, penilaian, dan penentuan hasil seri; memeriksa logikanya dengan unit test.
4. Membuat landing page, kuis bertahap, formulir dummy, halaman hasil, serta guard. State menggunakan React Context dan reducer dalam memori.
5. Memeriksa alur lengkap, tiga kategori, skor seri, keyboard, tiga ukuran layar, perubahan jawaban, reset, dan refresh menggunakan Playwright.
6. Menyiapkan GitHub Actions untuk pemeriksaan kode dan publikasi ke GitHub Pages, lalu memeriksa demo publik.

## Prompt dan instruksi AI

Ringkasan brief: buat aplikasi mini BelajarPas dengan 8 pertanyaan, hasil visual/auditori/kinestetik dan tips, formulir nama/email dummy sebelum hasil, serta landing page untuk siswa SMA dan mahasiswa. Stack yang dipilih adalah Next.js. Tidak perlu login, database, atau layanan berbayar.

Potongan instruksi utama dari rencana yang digunakan selama implementasi:

```text
Gunakan Next.js App Router, TypeScript strict, Tailwind CSS, dan npm.
Pisahkan konten, logika penilaian, state, dan komponen tampilan.
Jangan menambah database, login, API, penyimpanan browser, atau layanan email.
Semua nama dan email bersifat dummy dan hanya berada dalam memori.

Kerjakan hanya satu tahap yang diminta dalam satu giliran.
Sebelum mengedit, periksa berkas yang sudah ada.
Pertahankan hasil tahap sebelumnya dan jangan menulis ulang seluruh proyek.
```

Instruksi pengguna diberikan bertahap: lanjut Tahap 1, Tahap 4, lalu “kerjakan tahap 5 dan 6 kemudian commit per tahap”. Instruksi terakhir meminta Tahap 7 selesai sebelum pukul 12.00. Rencana lengkap dan prompt lanjutan tersedia di [PLAN.md](PLAN.md#prompt-utama-untuk-ai-pelaksana).

## Tools

- OpenAI Codex sebagai asisten perencanaan, implementasi, debugging, dan dokumentasi.
- Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS, Node.js 22, dan npm.
- Vitest, Playwright Chromium, dan ESLint untuk pemeriksaan.
- Git dan GitHub CLI untuk commit serta pengelolaan repository.
- GitHub Actions dan GitHub Pages untuk build serta hosting gratis.
- Playwright untuk mengambil screenshot langsung dari aplikasi.

## Validasi dan batasan

- 37 unit test dan 33 pengujian browser lulus pada verifikasi lokal Tahap 6.
- Lint, TypeScript, serta build lokal dan build prefix `/belajarpas` lulus.
- Tampilan diperiksa pada 360x800, 768x1024, dan 1440x900; alur keyboard juga diuji.
- Tidak ditemukan console error, pageerror, atau hydration warning pada suite browser yang lulus.
- Nama/email tidak dikirim ke backend atau disimpan dalam browser. Refresh menghapus sesi, sesuai rancangan.
- [Workflow publikasi pertama](https://github.com/bzt29/belajarpas/actions/runs/51247073250) selesai sukses, termasuk verifikasi dan deployment.
- Demo publik diverifikasi pada 23 Desember 2026 sekitar 11.30 WIB: HTTP 200, landing page, 8 pertanyaan, validasi formulir, hasil/tips/distribusi, guard, reset saat refresh, aset, dan tampilan mobile berjalan tanpa error browser.
- Ketiga screenshot di atas diambil ulang langsung dari demo publik menggunakan Playwright dengan nama/email contoh.

Seluruh fitur dan bahan wajib pengumpulan selesai. Tidak ada bagian dalam cakupan brief yang masih tertunda.

## Menjalankan dan mengambil ulang screenshot

```bash
npm ci
npm run dev
```

Untuk preview produksi, jalankan `npm run build` lalu `npm run preview`. Pada terminal lain, jalankan `npm run screenshots`. Untuk mengambil dari demo publik, gunakan `SCREENSHOT_BASE_URL=https://bzt29.github.io/belajarpas/ npm run screenshots`.
