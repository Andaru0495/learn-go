# KONTEKS ANDARU SAAT INI
See @CATATAN-BELAJAR.md for the learner's current progress, pinned concepts, and how explanations should be delivered. Update that file after meaningful learning sessions. When asked about Andaru's learning context, read it before answering.

# AGENTS.md

Konteks tetap untuk folder ini. Baca tiap sesi sebelum menjawab atau mengubah apa pun.

## Apa folder ini

Situs belajar **Paham Backend Go** — HTML/CSS/JS statis, tanpa build, tanpa server,
tanpa dependency, tanpa CDN. Isinya menjelaskan backend repo `Website-Go`:
Go, Echo v5, PostgreSQL, sqlc, Goose, HTML + HTMX.

Folder ini **bukan** aplikasi produksi dan bukan salinan kode proyek. Ia materi belajar.
Jangan menjalankan perintah Go, Docker, atau tes proyek di folder ini; proyek Go ada di
`/home/andaru/Website-Go`.

## Peta konteks (jangan tanya lagi)

- **Konteks belajar dan materi:** folder ini, `/home/andaru/testing/understanding_go`.
- **Sumber kebenaran kode yang dipelajari:** `/home/andaru/Website-Go`.
- Pertanyaan konsep/penjelasan → mulai dari halaman terkait di folder ini.
- Pertanyaan tentang perilaku kode, tipe, query, rute, atau error → verifikasi ke file asli
  di `/home/andaru/Website-Go`; jangan mengarang dari ringkasan situs.
- Jangan bertanya “folder project-nya di mana?”. Pemetaan ini tetap.

## Tempat mencari

Di folder ini:
- `README.md` — struktur situs, cara membuka, dasar pedagogi.
- `index.html` — landing: dua jalur, contoh latihan, tautan utama.
- `mulai.html` — hub: jalur belajar, cara pakai, rencana sesi, checklist progres.
- `g1-pengenalan.html` sampai `g11-ekosistem.html` — track Dasar Go (11 halaman mengikuti roadmap: pengenalan/toolchain, tipe, komposit, kontrol, fungsi, pointer, method/interface, error/generics, modul, konkurensi/context, testing/stdlib/ekosistem).
- `01-peta.html` sampai `09-jalankan.html` — materi Backend Go.
- `kuis.html`, `glosarium.html` — latihan dan rujukan istilah.
- `assets/questions.js` — bank soal: 20 soal per halaman (`g1`–`g4`, `01`–`09`) dengan format `Q(...)`.
- `assets/style.css`, `assets/app.js` — tampilan, render kuis acak, MCQ, Parsons, progres.

Di `/home/andaru/Website-Go`:
- `README.md`, `docs-publik/contract.md`, `tsd.md`, `prd.md` — aturan dan kontrak.
- `cmd/server/main.go`, `internal/router/router.go` — titik masuk dan rute.
- `internal/<modul>/` — `handler.go`, `service.go`, `repository.go`, `viewmodel.go`.
- `queries/`, `migrations/`, `generated/db/` — SQL, skema, dan hasil sqlc.
- `tests/integration/` — tes dengan PostgreSQL.

## Aturan menulis materi

- Tetap statis: tanpa framework, build step, CDN, font eksternal, atau dependency baru.
- Satu ide besar per halaman. Pertahankan pola: tujuan → analogi/diagram → contoh kode asli
  → prediksi → cek pemahaman → latihan.
- Bahasa Indonesia, langsung, tanpa basa-basi. Jangan menambah fitur di luar permintaan.
- Kode contoh harus berasal dari repo asli dan menyebut path filenya. Jangan mengarang API,
  tipe, nama fungsi, atau perilaku.
- Jika menambah halaman: perbarui sidebar di **semua** halaman, `data-page`, `data-nav`,
  dan `data-done` bila perlu.
- MCQ: soal ditulis di `assets/questions.js` memakai `Q(...)`, tepat satu jawaban benar
  per soal, dan setiap pilihan wajib punya alasan. Renderer yang menambahkan
  `<p class="feedback" aria-live="polite"></p>`.
- Halaman yang punya bank menampilkan 5 soal acak dari bank 20 soal; `kuis.html`
  menampilkan 12 soal acak dari gabungan semua bank. Jangan mengembalikan MCQ statis
  ke HTML halaman. Halaman Dasar Go juga punya latihan statis `.lab` (soal kiri,
  jawaban kanan, tombol lihat jawaban); MCQ lama tidak diubah.
- Latihan `.lab`: pakai `data-lab`, `.lab-editor` (textarea), `.lab-answer[hidden]`,
  `[data-lab-reveal]`, `[data-lab-reset]`; jawaban referensi statis, tanpa eksekusi.
- Opsi harus seimbang panjangnya dan paralel. Jangan menjadikan jawaban benar sebagai
  opsi terpanjang: `tools/check-questions.js` menolak bila >35% soal melakukannya
  atau rasio panjang benar/salah >1,25. Kata absolut pada pengecoh hanya peringatan.
- Kunci progres: `g1`–`g11`, `01`–`09`, dan `kuis` (localStorage `paham-go.done.v1`).
- Jaga mobile: uji 320, 360, 390px. `.layout` harus tetap `minmax(0, 1fr)` agar blok kode
  tidak melebarkan halaman. Di ≤700px, `.table-wrap table` memakai `min-width: 560px`
  supaya bergeser horizontal, bukan meremas kolom. Kontrol memakai target sentuh ≥44px
  pada `(max-width: 620px), (pointer: coarse)`.

## Validasi sebelum selesai

- `node --check assets/app.js`
- `node --check assets/questions.js`
- `node tools/check-questions.js`
- Cek keseimbangan tag HTML dan tautan internal (bisa dengan `html.parser` Python).
- Uji MCQ, Parsons, dan progres (jsdom atau browser).
- Render desktop dan 390px bila mengubah CSS/layout.
- Laporkan apa yang diuji dan apa yang tidak.

## Hosting

- Situs statis: cocok untuk GitHub Pages atau Netlify. Setelah deploy, laptop tidak perlu
  menyala.
- Server lokal: `python3 -m http.server 8000 --bind 0.0.0.0` (8080 dipakai `Website-Go`).
  Jangan biarkan server berjalan setelah tugas selesai.
- Jangan commit, push, deploy, atau menghapus repo tanpa permintaan eksplisit.
- Situs bisa publik: jangan pernah menambahkan `.env`, token, kredensial, atau data pribadi.

## Batas dengan repo kode

- Folder ini berada di luar repo `Website-Go`. Jangan mengubah kode `Website-Go` dari sesi
  ini kecuali diminta eksplisit.
- Jika perlu mengubah `Website-Go`: pindah ke folder itu dan ikuti `AGENTS.md` di sana.
  Ringkasnya: `git pull origin main` dulu, kerja di branch, jangan push ke `main`,
  jangan membaca/mengubah `.env`, dan jangan menyatakan kode salah tanpa bukti
  build/tes.
