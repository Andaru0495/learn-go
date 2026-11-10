# Paham Backend Go

Situs belajar statis untuk memahami backend repo `Website-Go`
(Go + Echo v5 + PostgreSQL + sqlc + Goose, HTML + HTMX).

Dibuat untuk dibaca bersama teman, tanpa build, tanpa server, tanpa internet.

## Cara membuka

Buka `index.html` langsung di browser:

```bash
xdg-open index.html     # Linux
# atau klik dua kali index.html
```

Semua tautan relatif. Tidak ada dependency, font eksternal, atau CDN.
Progres belajar disimpan di `localStorage` browser (jika diizinkan); kalau tidak,
halaman tetap berfungsi.

## Struktur

```
index.html            mulai di sini: tujuan, cara pakai, jalur belajar
01-peta.html          model mental + alur request
02-handler.html       handler, Echo v5, status HTTP
03-service.html       aturan bisnis, validasi, error domain
04-repository.html    sqlc, repository, pemetaan error
05-database.html      migrasi Goose, constraint, transaksi
06-auth.html          cookie sesi HMAC, middleware, CSRF
07-template-htmx.html halaman penuh vs fragment, flash
08-testing.html       unit, handler, dan integration test
09-jalankan.html      Docker, perintah harian, alur menambah fitur
kuis.html             12 soal + latihan bonus
glosarium.html        istilah, sebagai kartu ulang-ingat
assets/style.css      seluruh tampilan
assets/app.js         progres, MCQ, dan latihan urutan
```

## Dasar penyusunan

Materi teknis diambil dari repo `Website-Go` (README, `docs-publik/contract.md`,
`tsd.md`, `prd.md`, dan kode di `internal/`). Contoh kode disederhanakan untuk
pembelajaran; file asli tetap sumber kebenaran.

Pendekatan belajarnya mengikuti:

- [Teaching Tech Together](https://teachtogether.tech/) — model mental, asesmen
  formatif dengan pengecoh diagnostik, contoh utuh, *faded examples*,
  *Parsons problems*, dan beban kognitif.
- [PRIMM](https://teachcomputing.org/blog/using-primm-to-structure-programming-lessons)
  — Predict, Run, Investigate, Modify, Make.
- [The Learning Scientists](https://www.learningscientists.org/) — *spaced
  practice*, *retrieval practice*, *interleaving*, *elaboration*, *concrete
  examples*, *dual coding*.

## Menambah atau memperbarui materi

1. Salin kerangka halaman yang sudah ada (topbar, sidebar, footer, `app.js`).
2. Isi satu ide besar per halaman. Tambahkan satu diagram, satu contoh kode asli,
   satu “Cek pemahaman”, dan satu latihan.
3. Perbarui daftar navigasi di **semua** halaman bila menambah halaman baru.
4. Untuk soal pilihan ganda, isi `data-correct` dan `data-why` pada setiap
   pilihan. Penjelasan pada pilihan salah adalah bagian dari pembelajaran.
5. Buka halaman di browser, jawab soal, dan pastikan progres serta skor berubah.

## Catatan

Situs ini berada di luar repo `Website-Go` dan tidak mengubah kode proyek.
Tidak ada data pengguna yang dikirim ke mana pun.
