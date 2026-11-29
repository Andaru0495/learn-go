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
AGENTS.md             konteks tetap untuk agen: peta folder & aturan
index.html            landing: dua jalur belajar dan contoh latihan
mulai.html            hub: tujuan, cara pakai, jalur belajar, checklist progres
g1-pengenalan.html    pengenalan Go, setup, perintah go, linter, cross-compile
g2-tipe.html          tipe angka, string, rune, nilai nol, const/iota, konversi
g3-komposit.html      array, slice, map, struct, tag JSON, embedding
g4-kontrol.html       if/switch, for, range, break/continue
g5-fungsi.html        multiple return, variadik, closure, named return, call by value
g6-pointer.html       pointer, struct/map/slice, GC, escape analysis
g7-interface.html     method, receiver, interface implisit, assertion, type switch
g8-error-generics.html error, wrapping, panic/recover, generics
g9-modul.html         go mod, import rules, vendor, publikasi modul
g10-konkurensi.html   goroutine, channel, select, sync, race, context
g11-ekosistem.html    testing, benchmark, stdlib, ekosistem, topik lanjutan
01-peta.html          model mental, alur request, notasi & OOP Go
02-handler.html       handler, Echo v5, status HTTP
03-service.html       aturan bisnis, validasi, error domain
04-repository.html    sqlc, repository, pemetaan error
05-database.html      migrasi Goose, constraint, transaksi
06-auth.html          cookie sesi HMAC, middleware, CSRF
07-template-htmx.html halaman penuh vs fragment, flash
08-testing.html       unit, handler, dan integration test
09-jalankan.html      Docker, perintah harian, alur menambah fitur
kuis.html             12 soal acak dari bank + latihan bonus
glosarium.html        istilah, notasi kode, dan OOP Go, sebagai kartu ulang-ingat
assets/questions.js   bank soal: 20 per halaman (13 bank, 260 soal), 5 diacak tiap dibuka
assets/style.css      seluruh tampilan
assets/app.js         progres, render kuis acak, MCQ, dan latihan urutan
tools/check-questions.js  pemeriksa struktur dan bias panjang opsi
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
4. Untuk soal, tambahkan ke bank halaman terkait di `assets/questions.js`
   (20 soal per halaman). Tiap soal memakai `Q(pertanyaan, jawabanBenar, alasan,
   daftarSalah)`; setiap pilihan wajib punya alasan, termasuk yang salah.
5. Jalankan `node tools/check-questions.js`. Skrip menolak bank dengan jawaban benar
   terlalu sering menjadi opsi terpanjang (ambang 35%) atau rasio panjang benar/salah
   >1,25, sehingga panjang teks tidak membocorkan jawaban. Kata absolut pada pengecoh
   dan opsi yang jauh lebih pendek dilaporkan sebagai peringatan.
6. Buka halaman di browser, pastikan 5 soal tampil acak, jawab soal, dan cek
   progres serta skor.

## Catatan

Situs ini berada di luar repo `Website-Go` dan tidak mengubah kode proyek.
Tidak ada data pengguna yang dikirim ke mana pun.
