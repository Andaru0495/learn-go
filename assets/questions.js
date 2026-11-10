/* Paham Backend Go — bank soal. Setiap halaman punya 20 soal; 5 dipilih acak. */
(function () {
  "use strict";

  function Q(q, ok, whyOk, wrong) {
    var options = [{ text: ok, correct: true, why: whyOk }];
    wrong.forEach(function (item) {
      options.push({ text: item[0], correct: false, why: item[1] });
    });
    return { q: q, options: options };
  }

  var banks = {};

  banks["01"] = [
    Q(
      `Satu request dari browser melewati lapisan apa saja, berurutan?`,
      `Echo + middleware → handler → service → repository → PostgreSQL`,
      `Request masuk lewat middleware, lalu handler, service, repository, dan berakhir di database.`,
      [
        [`PostgreSQL → repository → service → handler → browser`, `Itu arah kembali saat respons disusun, bukan arah masuknya request.`],
        [`Handler → PostgreSQL → service → repository`, `Handler tidak boleh melompat langsung ke database; service dan repository dilewati.`],
        [`Service → handler → repository → Echo`, `Service dipanggil handler, bukan sebaliknya. Urutan ini terbalik.`]
      ]
    ),
    Q(
      `Lapisan mana satu-satunya yang boleh menyentuh <code>generated/db</code>?`,
      `Repository`,
      `Repository membungkus kode sqlc dan memetakan hasilnya ke tipe modul. Lapisan lain tidak boleh tahu detail database.`,
      [
        [`Handler`, `Handler berbicara dengan service, bukan query atau tipe hasil generate.`],
        [`Service`, `Service memakai interface repository; ia tidak mengimpor paket database.`],
        [`Template`, `Template hanya merender data yang sudah disiapkan handler.`]
      ]
    ),
    Q(
      `Siapa yang memilih status HTTP pada respons?`,
      `Handler`,
      `Hanya handler yang tahu HTTP. Ia memetakan error domain lewat <code>web.StatusFromError</code>.`,
      [
        [`Service`, `Service mengembalikan error domain, bukan status HTTP.`],
        [`Repository`, `Repository memetakan error driver ke error domain, bukan ke status.`],
        [`Database`, `Database tidak tahu apa-apa tentang HTTP.`]
      ]
    ),
    Q(
      `Di mana aturan bisnis seperti kuota dan course prasyarat diputuskan?`,
      `Service`,
      `Service menjawab boleh atau tidak. Database hanya menjadi benteng terakhir, dan handler hanya membaca request.`,
      [
        [`Handler`, `Handler hanya membaca input dan memilih respons.`],
        [`Repository`, `Repository mengeksekusi query; ia tidak memutuskan aturan.`],
        [`Template`, `Template menampilkan hasil, bukan menilai aturan.`]
      ]
    ),
    Q(
      `Mengapa handler tidak boleh menulis SQL sendiri?`,
      `Agar pemetaan data dan error tetap terpusat di repository`,
      `Kalau SQL tersebar di handler, tipe database dan error driver bocor ke lapisan HTTP dan sulit diuji.`,
      [
        [`Karena Go melarang SQL di luar repository`, `Tidak ada larangan bahasa seperti itu; ini keputusan desain.`],
        [`Karena handler tidak bisa mengimpor driver`, `Secara teknis bisa; yang dicegah adalah ketergantungan yang tidak perlu.`],
        [`Karena query hanya boleh dijalankan di database`, `Query memang dijalankan database, tetapi ditulis dan dibungkus di repository.`]
      ]
    ),
    Q(
      `Urutan middleware yang disebut materi untuk satu request adalah?`,
      `RequestID → Recover → Logger → Secure → HTMX → CSRF`,
      `Urutan ini memastikan request punya ID, panic ditangkap, request dicatat, header keamanan dipasang, lalu HTMX dan CSRF ditangani.`,
      [
        [`CSRF → Auth → Logger → Recover`, `CSRF bukan middleware pertama, dan daftar ini melewatkan beberapa lapisan.`],
        [`Logger → CSRF → Auth → Recover`, `Recover justru dipasang lebih awal agar panic di middleware berikutnya tertangkap.`],
        [`Auth → CSRF → RequestID → Secure`, `RequestID dipasang paling awal supaya semua log punya ID yang sama.`]
      ]
    ),
    Q(
      `Apa tugas <code>internal/router/router.go</code>?`,
      `Menyusun rute dan memasang middleware, tanpa logika bisnis`,
      `Router hanya merakit: grup rute, middleware, dan modul yang mendaftarkan rutenya sendiri.`,
      [
        [`Menjalankan query yang dibutuhkan rute`, `Query ada di repository, bukan router.`],
        [`Merender template halaman`, `Render dilakukan handler lewat mesin template.`],
        [`Menyimpan konfigurasi database`, `Konfigurasi dibaca di cmd/server, bukan router.`]
      ]
    ),
    Q(
      `Di mana HTML respons sebenarnya dibentuk?`,
      `Di mesin template, dipanggil handler`,
      `Handler memilih template dan data; engine di <code>internal/render</code> mengeksekusinya.`,
      [
        [`Di service`, `Service tidak tahu template dan tidak boleh menghasilkan HTML.`],
        [`Di repository`, `Repository hanya berurusan dengan data.`],
        [`Di PostgreSQL`, `Database mengembalikan baris, bukan HTML.`]
      ]
    ),
    Q(
      `Kamu ingin melacak fitur course. File pertama yang paling masuk akal dibuka?`,
      `internal/course/handler.go`,
      `Dari handler kamu melihat rute, service yang dipanggil, dan template yang dipakai sebelum masuk lebih dalam.`,
      [
        [`migrations/`, `Migrasi menjelaskan skema, tetapi bukan titik masuk alur request.`],
        [`generated/db/`, `Itu hasil generate dan bukan tempat membaca alur fitur.`],
        [`templates/layouts/base.html`, `Layout dipakai banyak halaman dan tidak menunjukkan alur fitur.`]
      ]
    ),
    Q(
      `Apa yang kembali ke browser setelah request selesai?`,
      `HTML penuh atau fragment, hasil render template`,
      `Backend ini menyajikan HTML. JSON hanya dipakai untuk hal khusus seperti health check dan webhook.`,
      [
        [`Selalu JSON`, `Hanya rute tertentu yang mengembalikan JSON, misalnya health check.`],
        [`Data mentah dari PostgreSQL`, `Baris database dipetakan dan dirender lebih dulu.`],
        [`Kode Go hasil sqlc`, `Kode generated tidak dikirim ke browser.`]
      ]
    ),
    Q(
      `Bolehkah service mengimpor paket <code>echo</code>?`,
      `Tidak, service harus bisa dipakai tanpa HTTP`,
      `Kalau service tahu Echo, ia tidak bisa diuji atau dipanggil dari CLI tanpa membawa konteks HTTP.`,
      [
        [`Boleh, agar bisa membaca form langsung`, `Membaca form adalah tugas handler; service menerima tipe Input.`],
        [`Boleh, asal tidak memanggil database`, `Larangan utamanya justru ketergantungan pada HTTP, bukan database.`],
        [`Hanya boleh saat testing`, `Tes justru lebih mudah kalau service tidak mengimpor Echo.`]
      ]
    ),
    Q(
      `Handler mengembalikan <code>error</code>. Siapa yang mengubahnya menjadi halaman atau fragment error?`,
      `Error handler pusat di <code>internal/web</code>`,
      `Satu tempat memilih bentuk respons, mencatat detail ke log, dan tidak membocorkan pesan internal.`,
      [
        [`Service`, `Service hanya mengembalikan error domain.`],
        [`Template`, `Template menampilkan data yang diberikan, bukan memilih jenis error.`],
        [`Middleware CSRF`, `CSRF tidak menangani error bisnis.`]
      ]
    ),
    Q(
      `Selain memanggil query, apa tugas penting repository?`,
      `Memetakan tipe baris dan error driver ke tipe serta error domain`,
      `Dengan begitu service dan handler tidak perlu mengimpor pgx atau mengenal SQLSTATE.`,
      [
        [`Menentukan status HTTP`, `Status HTTP ditentukan handler.`],
        [`Menyusun pesan validasi per field`, `Pesan validasi disusun service.`],
        [`Memilih layout template`, `Layout dipilih mesin render berdasarkan path template.`]
      ]
    ),
    Q(
      `Mengapa database tetap punya constraint padahal service sudah memvalidasi?`,
      `Karena ada jalur tulis lain dan dua request bisa lolos bersamaan`,
      `Seed, CLI, perbaikan manual, atau race condition bisa menulis data yang tidak lewat service.`,
      [
        [`Karena validasi service sering dimatikan`, `Validasi service tetap dijalankan; constraint adalah lapisan tambahan.`],
        [`Karena constraint lebih mudah dibaca pengguna`, `Pesan constraint justru tidak ramah pengguna.`],
        [`Karena PostgreSQL tidak mendukung validasi di aplikasi`, `Service tetap memvalidasi; keduanya punya peran berbeda.`]
      ]
    ),
    Q(
      `Mengapa service tidak boleh merender template?`,
      `Karena service tidak boleh bergantung pada bentuk respons HTTP`,
      `Service harus tetap bisa dipakai dari tes, CLI, atau pekerjaan lain tanpa template.`,
      [
        [`Karena template hanya bisa dipanggil handler`, `Secara teknis bisa, tetapi itu melanggar pemisahan lapisan.`],
        [`Karena render terlalu lambat untuk service`, `Kecepatan bukan alasan utamanya; ketergantungan lapisan yang jadi masalah.`],
        [`Karena template butuh database`, `Template tidak mengakses database sama sekali.`]
      ]
    ),
    Q(
      `Di folder mana kode hasil generate sqlc disimpan?`,
      `generated/db/`,
      `Isinya fungsi dan struct hasil generate; file di sini tidak diedit tangan.`,
      [
        [`queries/`, `Itu sumber SQL yang dibaca sqlc, bukan hasilnya.`],
        [`migrations/`, `Itu skema versi Goose.`],
        [`internal/database/`, `Itu pembungkus transaksi dan pool, bukan hasil sqlc.`]
      ]
    ),
    Q(
      `Di folder mana SQL sumber untuk sqlc ditulis?`,
      `queries/`,
      `sqlc membaca query bernama di sini bersama skema migrasi.`,
      [
        [`generated/db/`, `Itu hasil generate, bukan sumber.`],
        [`tests/integration/`, `Itu tes, bukan query aplikasi.`],
        [`templates/`, `Itu file HTML.`]
      ]
    ),
    Q(
      `Di folder mana skema database berversi disimpan?`,
      `migrations/`,
      `Setiap perubahan skema ditulis sebagai file Goose dengan blok Up dan Down.`,
      [
        [`queries/`, `Query memakai skema, tetapi bukan tempat mendefinisikannya.`],
        [`generated/db/`, `Hasil generate mengikuti skema, bukan sebaliknya.`],
        [`cmd/seed/`, `Seed mengisi data, bukan mengubah skema.`]
      ]
    ),
    Q(
      `Di folder mana tes yang benar-benar memakai PostgreSQL berada?`,
      `tests/integration/`,
      `Tes ini membuktikan SQL, constraint, dan transaksi dengan database sungguhan.`,
      [
        [`internal/<modul>/`, `Di sana ada unit dan handler test yang tidak butuh database.`],
        [`queries/`, `Itu kumpulan SQL, bukan tes.`],
        [`cmd/server/`, `Itu titik masuk aplikasi.`]
      ]
    ),
    Q(
      `Dalam analogi restoran, repository berperan sebagai apa?`,
      `Gudang bahan`,
      `Hanya gudang yang mengambil bahan mentah; pelayan dan koki tidak masuk ke rak gudang.`,
      [
        [`Pelayan`, `Pelayan adalah handler: menerima pesanan dan membawa hasil.`],
        [`Koki`, `Koki adalah service: tahu resep dan aturan.`],
        [`Meja tamu`, `Meja adalah browser yang menerima hasil.`]
      ]
    )
  ];

  banks["02"] = [
    Q(
      `Bagaimana tanda tangan handler di Echo v5?`,
      `func (h *Handler) Index(c *echo.Context) error`,
      `Echo v5 memakai pointer ke Context dan handler mengembalikan error agar ditangani terpusat.`,
      [
        [`func (h *Handler) Index(c echo.Context) error`, `Itu bentuk Echo v4. Di v5 Context dioper sebagai pointer.`],
        [`func (h *Handler) Index(w http.ResponseWriter, r *http.Request)`, `Handler Echo tidak menerima keduanya langsung; aksesnya lewat Context.`],
        [`func (h *Handler) Index(c *echo.Context)`, `Tanpa nilai balik, error tidak bisa diteruskan ke error handler pusat.`]
      ]
    ),
    Q(
      `Mengapa parameter handler berupa <code>*echo.Context</code>, bukan nilai biasa?`,
      `Karena echo.HandlerFunc di v5 memakai pointer`,
      `Kalau kamu menulis nilai biasa, method tidak cocok dengan tipe handler yang didaftarkan Echo.`,
      [
        [`Agar Context bisa disalin ke goroutine lain`, `Context tidak dirancang untuk disalin sembarangan; alasannya adalah kecocokan tipe.`],
        [`Agar ukuran memori lebih kecil`, `Pointer bukan soal ukuran di sini, melainkan kontrak tipe.`],
        [`Agar Context bisa diubah menjadi JSON`, `Context bukan payload JSON.`]
      ]
    ),
    Q(
      `Apa isi field <code>svc</code> pada struct <code>Handler</code>?`,
      `Pointer ke <code>Service</code> modul tersebut`,
      `Handler menyimpan dependensi yang dibutuhkannya, lalu memanggilnya lewat <code>h.svc</code>.`,
      [
        [`Koneksi database langsung`, `Koneksi dipegang repository, bukan handler.`],
        [`Daftar rute Echo`, `Rute didaftarkan di method Register, bukan disimpan di field svc.`],
        [`Konfigurasi template`, `Template dipilih lewat nama dan dirender oleh engine.`]
      ]
    ),
    Q(
      `Fungsi <code>inputFrom(c)</code> sebaiknya berada di lapisan mana?`,
      `Handler`,
      `Ia membaca <code>c.FormValue</code> yang hanya dikenal handler, lalu menghasilkan tipe Input bersih untuk service.`,
      [
        [`Service`, `Service tidak boleh membaca form HTTP.`],
        [`Repository`, `Repository tidak berurusan dengan parsing form.`],
        [`Template`, `Template tidak membaca request.`]
      ]
    ),
    Q(
      `<code>apperr.ErrNotFound</code> dipetakan menjadi status apa?`,
      `404`,
      `Data yang diminta tidak ada.`,
      [
        [`409`, `409 untuk konflik, bukan data yang hilang.`],
        [`422`, `422 untuk input yang tidak valid.`],
        [`500`, `500 untuk error tak terduga.`]
      ]
    ),
    Q(
      `<code>apperr.ErrConflict</code> dan <code>ErrQuotaFull</code> dipetakan menjadi status apa?`,
      `409`,
      `Permintaan sah, tetapi bertabrakan dengan keadaan data saat ini.`,
      [
        [`404`, `404 untuk data yang tidak ditemukan.`],
        [`422`, `422 untuk validasi input.`],
        [`500`, `500 bukan untuk error domain yang sudah dikenal.`]
      ]
    ),
    Q(
      `<code>apperr.ErrValidation</code> dipetakan menjadi status apa?`,
      `422`,
      `Input tidak memenuhi aturan; handler merender ulang form dengan pesan per field.`,
      [
        [`400`, `Repo memakai 422 untuk validasi agar HTMX tetap menukar form.`],
        [`409`, `409 untuk konflik data.`],
        [`500`, `Validasi bukan kesalahan server.`]
      ]
    ),
    Q(
      `Error yang tidak dikenal dipetakan menjadi status apa?`,
      `500`,
      `Detailnya hanya masuk log; pengguna tidak boleh melihat pesan internal.`,
      [
        [`404`, `404 hanya untuk data yang tidak ditemukan.`],
        [`422`, `422 khusus error validasi.`],
        [`503`, `Repo tidak memakai 503 untuk error handler umum.`]
      ]
    ),
    Q(
      `Error login yang bukan <code>ErrAuthFailed</code> sebaiknya diapakan handler?`,
      `Dikembalikan ke error handler pusat`,
      `Hanya kegagalan autentikasi yang diubah menjadi pesan form; error lain tidak boleh disamarkan.`,
      [
        [`Ditampilkan sebagai “password salah”`, `Itu menyesatkan dan menyembunyikan masalah sebenarnya.`],
        [`Diabaikan dan tetap redirect`, `Pengguna akan mengira login berhasil padahal tidak.`],
        [`Ditulis langsung ke response`, `Handler mengembalikan error agar penanganannya konsisten.`]
      ]
    ),
    Q(
      `Mengapa pesan gagal login dibuat sama untuk username salah dan password salah?`,
      `Agar tidak membocorkan username yang terdaftar`,
      `Pesan berbeda memungkinkan penyerang mempersempit tebakan ke akun yang benar-benar ada.`,
      [
        [`Karena hash password tidak bisa dibandingkan`, `Hash tetap bisa dibandingkan; masalahnya informasi yang bocor.`],
        [`Supaya login lebih cepat`, `Kecepatan bukan alasan; pesan seragam soal keamanan informasi.`],
        [`Karena template hanya punya satu slot error`, `Template bisa menampilkan pesan berbeda; keputusannya ada di handler dan service.`]
      ]
    ),
    Q(
      `<code>web.RedirectOrHX</code> memberi respons apa untuk request biasa?`,
      `303 + header <code>Location</code>`,
      `Browser mengikuti redirect dan memuat halaman tujuan sebagai navigasi penuh.`,
      [
        [`200 + <code>HX-Redirect</code>`, `Itu respons untuk request HTMX.`],
        [`204 tanpa header`, `204 tidak memindahkan browser ke halaman tujuan.`],
        [`401`, `401 untuk sesi tidak valid, bukan redirect sukses.`]
      ]
    ),
    Q(
      `<code>web.RedirectOrHX</code> memberi respons apa untuk request HTMX?`,
      `200 + <code>HX-Redirect</code>`,
      `HTMX memindahkan seluruh browser ke URL tujuan, bukan menukar target dengan halaman penuh.`,
      [
        [`303 + <code>Location</code>`, `HTMX akan mengikuti redirect dan menukar target, bukan memindahkan browser.`],
        [`200 berisi halaman penuh`, `Itu akan menyisipkan layout ke dalam target yang salah.`],
        [`204 tanpa header`, `Tanpa HX-Redirect, browser tidak berpindah.`]
      ]
    ),
    Q(
      `Setelah <code>Delete</code> sukses, respons apa yang disebut materi?`,
      `200 tanpa body + <code>HX-Trigger</code> berisi toast`,
      `HTMX menghapus baris di sisi klien, lalu menampilkan notifikasi dari header.`,
      [
        [`303 ke halaman daftar`, `Materi menyebut respons tanpa body dan toast untuk aksi hapus.`],
        [`200 berisi halaman penuh`, `Itu menukar baris dengan seluruh halaman.`],
        [`204 tanpa header apa pun`, `Tanpa HX-Trigger, toast tidak muncul.`]
      ]
    ),
    Q(
      `Handler mana yang tidak memanggil service sama sekali?`,
      `<code>New</code>`,
      `Ia hanya menyiapkan form kosong untuk ditampilkan.`,
      [
        [`<code>Index</code>`, `Index memanggil <code>h.svc.List</code>.`],
        [`<code>Create</code>`, `Create memanggil <code>h.svc.Create</code>.`],
        [`<code>Delete</code>`, `Delete memanggil service untuk menghapus.`]
      ]
    ),
    Q(
      `Apa fungsi <code>web.AdminID(c)</code>?`,
      `Mengambil ID dari URL dan memastikan bentuknya valid`,
      `ID yang bukan angka atau tidak ada dipetakan ke 404 sebelum service dipanggil.`,
      [
        [`Membuat ID baru untuk data`, `ID dibuat database, bukan helper ini.`],
        [`Menyimpan ID ke cookie sesi`, `Sesi menyimpan username dan waktu kedaluwarsa.`],
        [`Mengubah ID menjadi nama course`, `Itu tugas service dan repository.`]
      ]
    ),
    Q(
      `Apa yang ditambahkan <code>web.BuildPage</code> ke data halaman?`,
      `Token CSRF, admin yang login, dan flash`,
      `Tiga hal ini selalu dibutuhkan layout, jadi dikumpulkan di satu helper.`,
      [
        [`Koneksi database dan pool`, `Pool dipegang aplikasi, bukan data halaman.`],
        [`Daftar rute yang terdaftar`, `Rute disusun router, bukan data template.`],
        [`Hasil query yang belum dipetakan`, `Handler menyerahkan data yang sudah menjadi tipe modul.`]
      ]
    ),
    Q(
      `Mengapa handler mudah diuji tanpa server sungguhan?`,
      `Karena dependensinya bisa diganti: service palsu dan renderer perekam`,
      `Tes memakai <code>httptest</code> dan renderer yang mencatat nama template serta data.`,
      [
        [`Karena handler tidak memakai HTTP`, `Handler justru satu-satunya lapisan yang tahu HTTP.`],
        [`Karena handler tidak pernah gagal`, `Handler tetap bisa gagal; yang mudah adalah mengisolasi dependensinya.`],
        [`Karena handler tidak butuh data`, `Handler butuh data dari service, tetapi service bisa dipalsukan.`]
      ]
    ),
    Q(
      `Apa yang dihasilkan <code>web.FormFromValidation</code>?`,
      `Form dengan <code>Errors</code> per field dari <code>ValidationError</code>`,
      `Pesan muncul di bawah input yang salah, bukan sebagai satu pesan umum.` ,
      [
        [`Status HTTP untuk error`, `Status dipilih <code>web.StatusFromError</code>.`],
        [`Halaman error penuh`, `FormFromValidation menyiapkan data form, bukan halaman error.`],
        [`Query untuk membaca ulang data`, `Repository yang menjalankan query.`]
      ]
    ),
    Q(
      `Apa yang dilakukan <code>h.gagal</code> pada contoh <code>Create</code>?`,
      `Merender fragment form dengan status dari error`,
      `Status diambil lewat <code>web.StatusFromError</code>, lalu form dirender sebagai fragment agar bisa ditukar HTMX.`,
      [
        [`Mengulang pemanggilan service`, `Mengulang tidak menyelesaikan validasi.`],
        [`Menulis pesan error ke log saja`, `Log bukan respons ke pengguna.`],
        [`Mengarahkan browser ke halaman login`, `Itu perilaku middleware auth, bukan kegagalan validasi.`]
      ]
    ),
    Q(
      `Lapisan mana yang boleh mengetahui header dan status HTTP?`,
      `Handler, dibantu middleware`,
      `Service, repository, dan template tetap bebas dari detail protokol HTTP.`,
      [
        [`Service`, `Service mengembalikan error domain tanpa status.`],
        [`Repository`, `Repository hanya mengenal driver dan tipe data.`],
        [`Database`, `Database tidak tahu HTTP sama sekali.`]
      ]
    )
  ];

  banks["03"] = [
    Q(
      `Paket apa yang diimpor service course?`,
      `context, errors, slices, strings, dan apperr`,
      `Tidak ada <code>echo</code> di daftar impor. Itu yang menjaga service tetap bebas HTTP.`,
      [
        [`echo, net/http, dan template`, `Itu impor handler, bukan service.`],
        [`pgx dan generated/db`, `Itu impor repository.`],
        [`html/template dan io`, `Itu impor mesin render.`]
      ]
    ),
    Q(
      `Service bergantung pada apa untuk mengakses data?`,
      `Interface <code>Repository</code>`,
      `Dengan interface, tes bisa memasang repository palsu tanpa mengubah kode produksi.`,
      [
        [`Struct <code>*PostgresRepository</code> secara langsung`, `Itu membuat service tidak bisa diuji tanpa database.`],
        [`Koneksi <code>*pgxpool.Pool</code>`, `Pool dipegang main dan repository, bukan service.`],
        [`Paket <code>generated/db</code>`, `Service tidak boleh menyentuh hasil generate secara langsung.`]
      ]
    ),
    Q(
      `Urutan yang selalu sama di <code>Create</code> adalah?`,
      `normalize → validate → simpan lewat repository`,
      `Normalisasi merapikan input, validasi menilai hasilnya, lalu data disimpan.`,
      [
        [`validate → normalize → simpan`, `Validasi sebelum normalisasi bisa memberi error palsu.`],
        [`simpan → validate → normalize`, `Menyimpan sebelum validasi melanggar aturan.`],
        [`normalize → simpan → validate`, `Validasi harus lolos sebelum data disimpan.`]
      ]
    ),
    Q(
      `Mengapa normalisasi dijalankan sebelum validasi?`,
      `Agar validasi menilai nilai final yang benar-benar akan disimpan`,
      `Contohnya spasi dipangkas lebih dulu, sehingga judul berisi spasi saja terdeteksi kosong.`,
      [
        [`Agar validasi berjalan lebih cepat`, `Kecepatan bukan alasan utamanya; urutan ini soal kebenaran.`],
        [`Agar pesan error lebih singkat`, `Pesan error tidak bergantung pada urutan ini.`],
        [`Agar repository tidak perlu memangkas spasi`, `Repository tetap tidak memangkas; normalisasi adalah aturan service.`]
      ]
    ),
    Q(
      `Apa yang dilakukan <code>normalize</code> pada <code>exam_body</code> saat tipe course <code>regular</code>?`,
      `Mengosongkannya`,
      `Kelas regular tidak boleh punya exam_body, jadi nilainya dibersihkan sebelum validasi.`,
      [
        [`Mengisinya dengan goethe`, `Itu nilai untuk kelas persiapan ujian, bukan regular.`],
        [`Membiarkannya apa adanya`, `Justru itu yang ingin dicegah untuk tipe regular.`],
        [`Mengubahnya menjadi NULL di database`, `Normalisasi bekerja di memori; database menerima nilai yang sudah bersih.`]
      ]
    ),
    Q(
      `Bagaimana <code>validate</code> menangani banyak kesalahan sekaligus?`,
      `Mengumpulkan semuanya ke map, lalu mengembalikan satu ValidationError`,
      `Pengguna melihat semua kesalahan form dalam satu kali kirim, bukan satu per satu.`,
      [
        [`Berhenti pada kesalahan pertama`, `Itu justru membuat pengguna mengirim form berulang kali.`],
        [`Mengembalikan satu error per field secara terpisah`, `Service mengembalikan satu ValidationError berisi map field.`],
        [`Mencatat kesalahan ke log dan melanjutkan`, `Kesalahan validasi harus menghentikan penyimpanan.`]
      ]
    ),
    Q(
      `Kunci map <code>Fields</code> harus cocok dengan apa?`,
      `Atribut <code>name</code> pada field form`,
      `Dengan begitu handler dan template bisa menempelkan pesan tepat di bawah input yang salah.`,
      [
        [`Nama kolom database`, `Kolom database bisa berbeda dari nama field form.`],
        [`Nama method repository`, `Itu tidak berhubungan dengan tampilan error.`],
        [`Nama template`, `Template dipilih terpisah dari validasi.`]
      ]
    ),
    Q(
      `Apa fungsi <code>Unwrap()</code> pada <code>ValidationError</code>?`,
      `Mengembalikan <code>ErrValidation</code> agar <code>errors.Is</code> bernilai benar`,
      `Tanpa Unwrap, ValidationError bukan variabel yang sama dengan ErrValidation.`,
      [
        [`Mengubah error menjadi teks pesan`, `Itu tugas method <code>Error()</code>.`],
        [`Menghapus detail field`, `Field tetap tersedia dan bisa diambil lewat <code>errors.As</code>.`],
        [`Mencatat error ke log`, `Logging dilakukan handler error pusat.`]
      ]
    ),
    Q(
      `Apa perbedaan <code>errors.Is</code> dan <code>errors.As</code>?`,
      `Is menanyakan jenis error; As mengambil detail bertipe`,
      `Is untuk kategori seperti ErrValidation, As untuk mengambil *ValidationError beserta Fields.`,
      [
        [`Is mengambil detail, As menanyakan jenis`, `Itu kebalikannya.`],
        [`Keduanya sama saja`, `Keduanya punya tujuan berbeda dan sering dipakai berpasangan.`],
        [`Is hanya untuk error database, As untuk error HTTP`, `Keduanya generik dan tidak terikat driver.`]
      ]
    ),
    Q(
      `Siapa yang memutuskan bahwa course prasyarat harus ada?`,
      `Service, dengan bertanya ke repository`,
      `Service memutuskan aturan, tetapi membutuhkan data; repository yang menjalankan query.`,
      [
        [`Handler, sebelum memanggil service`, `Handler tidak tahu apakah ID prasyarat valid.`],
        [`Repository, karena ia yang tahu SQL`, `Repository boleh memetakan error, tetapi tidak boleh memutuskan aturan.`],
        [`Hanya foreign key di database`, `Foreign key menjaga integritas, tetapi tidak bisa memberi pesan per field.`]
      ]
    ),
    Q(
      `Jika pengecekan course prasyarat mengembalikan “tidak ditemukan”, apa yang terjadi?`,
      `Pesan masuk ke <code>Fields["prerequisite_course_id"]</code>`,
      `Itu kesalahan input yang bisa diperbaiki pengguna, jadi disajikan sebagai pesan field.`,
      [
        [`Service mengembalikan 404`, `Service tidak tahu status HTTP.`],
        [`Data tetap disimpan`, `Prasyarat yang tidak ada melanggar aturan.`],
        [`Seluruh request dianggap error 500`, `Not found adalah kasus yang sudah diperkirakan.`]
      ]
    ),
    Q(
      `Jika pengecekan prasyarat gagal karena database mati, apa yang dilakukan service?`,
      `Mengembalikan error apa adanya`,
      `Itu bukan kesalahan input; menyamarkannya sebagai pesan validasi akan menyesatkan.`,
      [
        [`Mengubahnya menjadi pesan “prasyarat tidak ditemukan”`, `Itu memberi informasi yang salah kepada pengguna.`],
        [`Mengabaikan error dan melanjutkan`, `Data bisa tersimpan tanpa pengecekan.`],
        [`Mengulang query tanpa batas`, `Pengulangan tanpa batas bukan solusi dan bisa memperparah masalah.`]
      ]
    ),
    Q(
      `Mengapa semua error tidak boleh diubah menjadi pesan validasi?`,
      `Karena masalah asli tersembunyi dan pengguna mendapat informasi menyesatkan`,
      `Hanya error yang memang soal input yang layak menjadi pesan field.`,
      [
        [`Karena pesan validasi terlalu panjang`, `Panjang pesan bukan masalah utamanya.`],
        [`Karena database tidak mengizinkannya`, `Database tidak terlibat dalam keputusan ini.`],
        [`Karena handler tidak bisa merender pesan`, `Handler bisa; yang salah adalah maknanya.`]
      ]
    ),
    Q(
      `Bagaimana service diuji tanpa PostgreSQL?`,
      `Dengan memasang fake repository yang berjalan di memori`,
      `Tes mengganti interface Repository dengan struct palsu, sehingga cepat dan deterministik.`,
      [
        [`Dengan menjalankan service di dalam Docker`, `Itu tetap butuh container dan database.`],
        [`Dengan mematikan validasi`, `Mematikan validasi justru menghilangkan yang ingin diuji.`],
        [`Dengan menguji handler saja`, `Itu tidak membuktikan aturan bisnis di service.`]
      ]
    ),
    Q(
      `Apa yang dikembalikan service saat <code>Create</code> berhasil?`,
      `Course hasil simpan dan <code>nil</code> untuk error`,
      `Repository mengembalikan data yang sudah dibuat, lalu service meneruskannya ke handler.`,
      [
        [`Hanya <code>nil</code> error`, `Service juga mengembalikan data course.`],
        [`Status HTTP 201`, `Service tidak mengenal status HTTP.`],
        [`Template yang siap dirender`, `Render adalah tugas handler.`]
      ]
    ),
    Q(
      `Apa yang dikembalikan service saat validasi gagal?`,
      `<code>*apperr.ValidationError</code> berisi <code>Fields</code>`,
      `Handler mengubahnya menjadi error per field di form.`,
      [
        [`Error string biasa`, `Pesan per field butuh struktur, bukan string.`],
        [`<code>apperr.ErrNotFound</code>`, `Itu untuk data yang tidak ada, bukan input salah.`],
        [`<code>nil</code> dan data kosong`, `Validasi gagal harus dilaporkan sebagai error.`]
      ]
    ),
    Q(
      `Aturan untuk course bertipe <code>exam_prep</code> adalah?`,
      `<code>exam_body</code> wajib diisi dan harus goethe atau telc`,
      `Kelas persiapan ujian harus menyebut badan ujian yang dituju.`,
      [
        [`<code>exam_body</code> harus kosong`, `Itu aturan untuk tipe regular.`],
        [`<code>exam_body</code> bebas teks apa saja`, `Nilainya dibatasi goethe atau telc.`],
        [`<code>exam_body</code> hanya boleh diisi saat update`, `Aturan berlaku saat create maupun update.`]
      ]
    ),
    Q(
      `Aturan untuk course bertipe <code>regular</code> adalah?`,
      `<code>exam_body</code> harus kosong`,
      `Kelas regular tidak terikat badan ujian, jadi nilainya dibersihkan saat normalisasi.`,
      [
        [`<code>exam_body</code> wajib goethe`, `Itu untuk exam_prep.`],
        [`<code>exam_body</code> boleh apa saja`, `Justru tidak boleh diisi untuk regular.`],
        [`<code>exam_body</code> diabaikan database`, `Database punya CHECK yang menolaknya.`]
      ]
    ),
    Q(
      `Nilai <code>default_quota</code> yang valid adalah?`,
      `Lebih dari 0`,
      `Kuota nol atau negatif ditolak service dan juga oleh constraint database.`,
      [
        [`0 atau lebih`, `Nol tidak masuk akal untuk kuota kelas.`],
        [`Minimal 1 dan maksimal 100`, `Materi tidak menyebut batas atas seperti itu.`],
        [`Bebas selama berupa angka`, `Constraint database tetap mensyaratkan lebih dari 0.`]
      ]
    ),
    Q(
      `Mengapa service tidak boleh tahu template?`,
      `Agar aturan bisnis tidak terikat pada bentuk respons`,
      `Service yang bersih bisa dipakai dari tes, CLI, atau antarmuka lain tanpa membawa HTML.`,
      [
        [`Karena template tidak bisa diuji`, `Template bisa diuji; masalahnya adalah ketergantungan lapisan.`],
        [`Karena template butuh Echo`, `Mesin template justru tidak tahu Echo.`],
        [`Karena service berjalan di database`, `Service berjalan di aplikasi, bukan di database.`]
      ]
    )
  ];

  banks["04"] = [
    Q(
      `Apa yang dibaca sqlc untuk menghasilkan kode bertipe?`,
      `Query di <code>queries/</code> dan skema di <code>migrations/</code>`,
      `Query menentukan bentuk fungsi; skema menentukan tipe kolom dan nullable.`,
      [
        [`Cukup <code>queries/</code>`, `Tanpa skema, sqlc tidak tahu tipe kolom.`],
        [`Cukup <code>migrations/</code>`, `Tanpa query, tidak ada fungsi yang dihasilkan.`],
        [`Kode yang sudah ada di <code>generated/db/</code>`, `Itu hasil generate, bukan masukan.`]
      ]
    ),
    Q(
      `Apa arti penanda <code>:one</code>?`,
      `Query mengembalikan tepat satu baris`,
      `sqlc menghasilkan method yang memindai satu baris dan bisa mengembalikan <code>pgx.ErrNoRows</code>.`,
      [
        [`Query mengembalikan banyak baris`, `Itu <code>:many</code>.`],
        [`Query tidak mengembalikan baris`, `Itu <code>:exec</code>.`],
        [`Query hanya boleh dijalankan sekali`, `Penanda ini soal bentuk hasil, bukan frekuensi.`]
      ]
    ),
    Q(
      `Apa arti penanda <code>:many</code>?`,
      `Query mengembalikan banyak baris`,
      `Hasilnya berupa slice yang dipindai baris demi baris.`,
      [
        [`Query mengembalikan satu baris`, `Itu <code>:one</code>.`],
        [`Query tidak mengembalikan baris`, `Itu <code>:exec</code>.`],
        [`Query mengembalikan JSON`, `sqlc menghasilkan tipe Go, bukan JSON.`]
      ]
    ),
    Q(
      `Apa arti penanda <code>:exec</code>?`,
      `Query tidak mengembalikan baris hasil`,
      `Karena tidak ada baris, tidak ada <code>pgx.ErrNoRows</code> saat data tidak ditemukan.`,
      [
        [`Query mengembalikan satu baris`, `Itu <code>:one</code>.`],
        [`Query mengembalikan banyak baris`, `Itu <code>:many</code>.`],
        [`Query dijalankan di transaksi`, `Penanda ini soal hasil, bukan transaksi.`]
      ]
    ),
    Q(
      `Bolehkah mengedit file di <code>generated/db/</code>?`,
      `Tidak, file itu akan tertimpa saat generate berikutnya`,
      `Perubahan harus dilakukan di query atau migrasi, lalu di-generate ulang.`,
      [
        [`Boleh, asal diberi komentar`, `Komentar tidak mencegah file tertimpa.`],
        [`Boleh, kalau hanya mengubah nama fungsi`, `Nama dan tanda tangan berasal dari SQL, bukan diedit manual.`],
        [`Boleh, selama tidak di-commit`, `File generated tetap bagian repo dan akan tertimpa.`]
      ]
    ),
    Q(
      `Siapa satu-satunya lapisan yang memakai <code>generated/db</code>?`,
      `Repository`,
      `Repository membungkus fungsi sqlc dan memetakan hasilnya ke tipe modul.`,
      [
        [`Handler`, `Handler memanggil service, bukan query.`],
        [`Service`, `Service bergantung pada interface repository.`],
        [`Template`, `Template hanya menerima data yang sudah dipetakan.`]
      ]
    ),
    Q(
      `<code>pgx.ErrNoRows</code> dari query <code>:one</code> dipetakan menjadi?`,
      `<code>apperr.ErrNotFound</code>`,
      `Lapisan atas tidak perlu tahu detail driver; handler cukup memetakan ErrNotFound ke 404.`,
      [
        [`<code>apperr.ErrConflict</code>`, `Konflik berarti bertabrakan dengan data lain, bukan tidak ada.`],
        [`<code>apperr.ErrValidation</code>`, `Itu untuk input yang tidak valid.`],
        [`<code>nil</code>`, `Data yang tidak ditemukan bukan hasil sukses.`]
      ]
    ),
    Q(
      `SQLSTATE <code>23503</code> (foreign key) dipetakan menjadi?`,
      `<code>apperr.ErrConflict</code>`,
      `Data masih dirujuk baris lain, sehingga penghapusan ditolak.`,
      [
        [`<code>apperr.ErrNotFound</code>`, `Barisnya ada, hanya tidak boleh dihapus.`],
        [`<code>apperr.ErrValidation</code>`, `Ini konflik data, bukan kesalahan input form.`],
        [`<code>nil</code>`, `Penghapusan gagal dan harus dilaporkan.`]
      ]
    ),
    Q(
      `SQLSTATE <code>23505</code> (unique) dipetakan menjadi?`,
      `<code>apperr.ErrConflict</code>`,
      `Duplikat bertabrakan dengan data yang sudah ada, jadi operasi tidak dilanjutkan.`,
      [
        [`<code>apperr.ErrNotFound</code>`, `Datanya justru sudah ada.`],
        [`<code>apperr.ErrValidation</code>`, `Constraint database berbeda dari validasi form.`],
        [`<code>nil</code>`, `Duplikat bukan keberhasilan.`]
      ]
    ),
    Q(
      `Apa yang dikembalikan <code>DeleteCourse :exec</code> jika ID tidak ada?`,
      `<code>nil</code>, seolah-olah berhasil`,
      `Tidak ada baris yang dipindai, jadi tidak ada <code>ErrNoRows</code>.`,
      [
        [`<code>pgx.ErrNoRows</code>`, `Itu muncul pada query yang memindai baris seperti <code>:one</code>.`],
        [`Error foreign key`, `Tidak ada baris yang dihapus, jadi tidak ada pelanggaran FK.`],
        [`Error SQLSTATE 02000`, `PostgreSQL menganggap DELETE tanpa baris sebagai sukses.`]
      ]
    ),
    Q(
      `Mengapa service memanggil <code>GetCourse</code> sebelum menghapus?`,
      `Karena <code>:exec</code> tidak membedakan “tidak ada” dan “sukses”`,
      `Pengecekan lebih dulu membuat service bisa mengembalikan ErrNotFound dengan benar.`,
      [
        [`Agar query hapus lebih cepat`, `Pengecekan menambah satu query; tujuannya kebenaran, bukan kecepatan.`],
        [`Agar foreign key tidak aktif`, `Foreign key tetap aktif; pengecekan hanya membedakan kasus.`],
        [`Agar data di-cache`, `Repo tidak menyebut cache untuk alur ini.`]
      ]
    ),
    Q(
      `Mengapa repository tidak mengembalikan <code>db.Course</code> langsung ke service?`,
      `Agar tipe database tidak bocor ke lapisan atas`,
      `Service dan template memakai tipe modul dengan <code>string</code> dan <code>*int64</code> biasa.`,
      [
        [`Karena <code>db.Course</code> tidak bisa dibaca`, `Struct itu bisa dibaca, tetapi membawa detail PostgreSQL.`],
        [`Karena service tidak boleh menerima struct`, `Service boleh menerima struct; yang dihindari adalah tipe database.`],
        [`Karena template menolak pointer`, `Template bisa menerima pointer; masalahnya ketergantungan tipe.`]
      ]
    ),
    Q(
      `Apa arti <code>pgtype.Text{Valid: false}</code>?`,
      `Kolom bernilai <code>NULL</code>`,
      `Repository memilih memetakannya menjadi string kosong atau <code>nil</code> sesuai makna field.`,
      [
        [`Kolom berisi string kosong`, `String kosong tetap punya <code>Valid: true</code>.`],
        [`Kolom tidak ada di tabel`, `Struct tetap punya field; nilainya yang NULL.`],
        [`Query gagal dijalankan`, `Ini soal nilai kolom, bukan error query.`]
      ]
    ),
    Q(
      `Field <code>PrerequisiteCourseID</code> dipetakan menjadi apa?`,
      `<code>*int64</code>, dan <code>nil</code> bila NULL`,
      `Keberadaan ID bermakna: ada prasyarat atau tidak. Pointer membedakan keduanya.`,
      [
        [`<code>string</code> kosong`, `Itu pola untuk field teks opsional, bukan ID.`],
        [`<code>int64</code> bernilai 0`, `0 bisa tertukar dengan ID yang tidak valid.`],
        [`<code>pgtype.Int8</code> langsung`, `Itu justru tipe database yang ingin dihindari di lapisan atas.`]
      ]
    ),
    Q(
      `Kapan <code>sqlc generate</code> dijalankan?`,
      `Saat pengembangan, atau lewat docker compose sebelum aplikasi start`,
      `Hasilnya di-commit, jadi build tidak bergantung pada sqlc saat runtime.`,
      [
        [`Setiap kali ada request masuk`, `Itu akan sangat lambat dan tidak perlu.`],
        [`Saat aplikasi pertama kali di-deploy`, `Hasil generate sudah ada di repo.`],
        [`Saat migrasi Goose gagal`, `sqlc dan Goose punya tugas berbeda.`]
      ]
    ),
    Q(
      `Apa yang harus di-commit bersama perubahan query?`,
      `Hasil generate di <code>generated/db/</code>`,
      `Supaya build dan CI memakai kode yang sinkron dengan query dan skema.`,
      [
        [`Hanya file query`, `Tanpa hasil generate, build memakai kode lama.`],
        [`Hanya file migrasi`, `Query tidak ikut berubah.`],
        [`Database development`, `Isi database bukan bagian repo.`]
      ]
    ),
    Q(
      `Apa isi struct <code>PostgresRepository</code>?`,
      `Field <code>q *db.Queries</code>`,
      `Itu pegangan ke method hasil sqlc yang dipakai repository.`,
      [
        [`Field <code>pool *pgxpool.Pool</code>`, `Pool dipegang di lapisan aplikasi, bukan struct ini.`],
        [`Field <code>svc *Service</code>`, `Itu isi Handler, bukan repository.`],
        [`Field <code>tmpl *template.Template</code>`, `Template bukan urusan repository.`]
      ]
    ),
    Q(
      `Apa isi interface <code>Repository</code> pada modul course?`,
      `Method domain seperti <code>CreateCourse</code>, <code>ListCourses</code>, <code>GetCourse</code>`,
      `Service hanya melihat perilaku yang dibutuhkannya, bukan implementasi SQL.`,
      [
        [`Method SQL mentah seperti <code>QueryRow</code>`, `Itu detail driver yang tidak boleh bocor ke service.`],
        [`Status HTTP dan header`, `Itu urusan handler.`],
        [`Nama template dan layout`, `Itu urusan mesin render.`]
      ]
    ),
    Q(
      `Mengapa query dan skema harus tetap sinkron?`,
      `Karena sqlc mengambil tipe dan nullable kolom dari skema`,
      `Query yang merujuk kolom yang belum ada di migrasi akan gagal atau menghasilkan tipe yang salah.`,
      [
        [`Karena PostgreSQL menolak query tanpa komentar`, `Komentar nama query dibutuhkan sqlc, bukan PostgreSQL.`],
        [`Karena Goose membaca file query`, `Goose hanya menjalankan migrasi.`],
        [`Karena repository mengedit skema`, `Repository tidak mengubah skema.`]
      ]
    ),
    Q(
      `Apa yang diatur <code>sqlc.yaml</code>?`,
      `Engine, folder query dan skema, package, serta folder output`,
      `Konfigurasi ini menghubungkan sumber SQL dengan hasil generate.`,
      [
        [`Daftar rute HTTP`, `Rute diatur di router.`],
        [`Kredensial database`, `Itu berasal dari environment, bukan sqlc.yaml.`],
        [`Aturan bisnis service`, `Aturan bisnis ada di kode service.`]
      ]
    )
  ];

  banks["05"] = [
    Q(
      `Mengapa nama file migrasi memakai timestamp, bukan nomor urut?`,
      `Agar dua orang yang membuat migrasi di hari yang sama tidak bentrok`,
      `Goose menjalankan file sesuai urutan nama, dan timestamp memberi ruang tanpa perlu membagi nomor.`,
      [
        [`Agar file lebih kecil`, `Panjang nama tidak mengurangi ukuran isi.`],
        [`Agar PostgreSQL mengenali file migrasi`, `PostgreSQL tidak membaca file; Goose yang menjalankannya.`],
        [`Agar migrasi bisa diedit setelah ter-merge`, `Justru migrasi yang sudah ter-merge tidak boleh diedit.`]
      ]
    ),
    Q(
      `Blok apa yang wajib ada dalam file migrasi Goose?`,
      `<code>Up</code> dan <code>Down</code>`,
      `Tanpa Down, rollback tidak mungkin dilakukan.`,
      [
        [`Hanya <code>Up</code>`, `Materi menyebut Down wajib ada.`],
        [`Hanya <code>Down</code>`, `Perubahan tidak akan pernah diterapkan.`],
        [`<code>Begin</code> dan <code>Commit</code>`, `Itu perintah transaksi SQL, bukan penanda Goose.`]
      ]
    ),
    Q(
      `Kamu menemukan salah ketik pada migrasi yang sudah ter-merge dan dijalankan mesin lain. Apa yang dilakukan?`,
      `Buat migrasi baru yang memperbaiki`,
      `Database lain sudah melewati file lama; perubahan skema harus bergerak maju.`,
      [
        [`Edit file migrasi lama`, `File lama tidak akan dijalankan ulang di database yang sudah melewatinya.`],
        [`Perbaiki langsung lewat psql`, `Perbaikan manual tidak tercatat dan hilang saat database dibangun ulang.`],
        [`Hapus database lalu buat ulang`, `Itu menghilangkan data dan tidak memperbaiki mesin lain.`]
      ]
    ),
    Q(
      `Mengapa database masih memerlukan constraint walau service sudah memvalidasi?`,
      `Karena ada jalur tulis lain dan dua request bisa lolos bersamaan`,
      `Seed, CLI, perbaikan manual, atau race condition tetap bisa memasukkan data buruk.`,
      [
        [`Karena validasi service tidak pernah dijalankan`, `Validasi tetap dijalankan; constraint adalah lapisan tambahan.`],
        [`Karena constraint lebih ramah pengguna`, `Pesan constraint justru tidak dirancang untuk pengguna.`],
        [`Karena service tidak boleh menyentuh data`, `Service justru memutuskan aturan sebelum data disimpan.`]
      ]
    ),
    Q(
      `Apa pembagian tugas antara service dan database?`,
      `Service memberi pesan ramah; database menjamin kebenaran data`,
      `Constraint tidak bisa menempelkan pesan ke field form, dan service tidak bisa menjamin integritas di semua jalur tulis.`,
      [
        [`Service menjamin integritas; database hanya menyimpan`, `Database tetap punya constraint sebagai benteng terakhir.`],
        [`Database menyusun pesan form; service hanya menyimpan`, `Database tidak tahu bentuk form.`],
        [`Keduanya hanya menampilkan pesan`, `Keduanya punya peran yang berbeda dan saling melengkapi.`]
      ]
    ),
    Q(
      `Nilai <code>level</code> yang diizinkan constraint adalah?`,
      `A1, A2, B1, B2, C1`,
      `CHECK di migrasi membatasi level pada daftar itu.`,
      [
        [`A1 sampai C2`, `C2 tidak ada di daftar constraint.`],
        [`goethe dan telc`, `Itu nilai untuk <code>exam_body</code>.`],
        [`regular dan exam_prep`, `Itu nilai untuk <code>type</code>.`]
      ]
    ),
    Q(
      `Nilai <code>type</code> yang diizinkan constraint adalah?`,
      `regular dan exam_prep`,
      `Dua tipe ini menentukan aturan exam_body.`,
      [
        [`A1 dan B1`, `Itu level, bukan tipe.`],
        [`goethe dan telc`, `Itu badan ujian.`],
        [`pending dan completed`, `Itu status enrollment, bukan tipe course.`]
      ]
    ),
    Q(
      `Constraint apa yang menjaga <code>default_quota</code>?`,
      `<code>CHECK (default_quota &gt; 0)</code>`,
      `Kuota nol atau negatif ditolak di level database.`,
      [
        [`<code>UNIQUE (default_quota)</code>`, `Kuota boleh sama antar course.`],
        [`<code>REFERENCES default_quota</code>`, `REFERENCES dipakai untuk relasi antar-tabel.`],
        [`<code>NOT NULL</code> saja`, `NOT NULL tidak mencegah angka nol atau negatif.`]
      ]
    ),
    Q(
      `Bagaimana constraint menjaga hubungan <code>type</code> dan <code>exam_body</code>?`,
      `exam_prep wajib punya exam_body goethe/telc; regular harus NULL`,
      `Satu CHECK gabungan memastikan kedua tipe tidak bisa saling bertukar aturan.`,
      [
        [`Semua tipe wajib punya exam_body`, `Regular justru harus kosong.`],
        [`Semua tipe boleh punya exam_body`, `Itu akan melanggar aturan bisnis.`],
        [`exam_body hanya dicek panjangnya`, `Nilainya dibatasi goethe atau telc.`]
      ]
    ),
    Q(
      `Apa fungsi <code>REFERENCES courses (id)</code> pada <code>prerequisite_course_id</code>?`,
      `Memastikan prasyarat menunjuk course yang ada dan menolak hapus course yang masih dirujuk`,
      `Inilah yang memunculkan SQLSTATE 23503 saat penghapusan melanggar relasi.`,
      [
        [`Membuat kolom otomatis terisi`, `Kolom tetap harus diisi aplikasi; REFERENCES hanya menjaga validitas.`],
        [`Mengurutkan course berdasarkan ID`, `Urutan bukan urusan foreign key.`],
        [`Menghapus prasyarat saat course dihapus`, `Referensi default menolak penghapusan, bukan ikut menghapus.`]
      ]
    ),
    Q(
      `Tipe apa yang tepat untuk <code>created_at</code>?`,
      `<code>TIMESTAMPTZ</code>`,
      `Itu titik waktu; nilainya disimpan sebagai instant dan ditampilkan dalam WIB oleh helper template.`,
      [
        [`<code>DATE</code>`, `DATE kehilangan jam dan urutan kejadian dalam hari yang sama.`],
        [`<code>TEXT</code>`, `TEXT memaksa parsing sendiri dan membuka format tidak konsisten.`],
        [`<code>INTEGER</code> epoch`, `Itu menghilangkan tipe waktu asli dan menyulitkan query tanggal.`]
      ]
    ),
    Q(
      `Tipe apa yang tepat untuk tanggal bisnis seperti tanggal kelas?`,
      `<code>DATE</code>`,
      `Tanggal kelas mengikuti zona WIB, bukan instant UTC.`,
      [
        [`<code>TIMESTAMPTZ</code>`, `Itu untuk titik waktu, bukan tanggal bisnis.`],
        [`<code>BIGINT</code>`, `Itu dipakai untuk uang dalam rupiah utuh.`],
        [`<code>TEXT</code>`, `Teks membuka banyak format yang tidak konsisten.`]
      ]
    ),
    Q(
      `Mengapa uang disimpan sebagai <code>BIGINT</code>?`,
      `Agar rupiah utuh tersimpan tanpa pembulatan floating point`,
      `Nilai uang tidak boleh terkena galat pembulatan bilangan pecahan.`,
      [
        [`Agar bisa diurutkan sebagai teks`, `BIGINT diurutkan sebagai angka, bukan teks.`],
        [`Agar bisa menyimpan desimal`, `BIGINT justru bilangan bulat.`],
        [`Agar kompatibel dengan JSON`, `Banyak tipe kompatibel dengan JSON; alasan utamanya presisi.`]
      ]
    ),
    Q(
      `Langkah apa yang dilakukan <code>database.WithTx</code>?`,
      `Begin, pasang defer Rollback, jalankan callback, lalu Commit`,
      `Rollback yang dipasang lebih dulu menjamin pembatalan bila callback gagal di tengah jalan.`,
      [
        [`Commit lebih dulu, lalu jalankan callback`, `Itu akan menyimpan perubahan sebelum pekerjaan selesai.`],
        [`Rollback lebih dulu, lalu Begin`, `Rollback butuh transaksi yang sudah dimulai.`],
        [`Hanya menjalankan callback tanpa transaksi`, `Itu menghilangkan jaminan semua-atau-tidak-sama-sekali.`]
      ]
    ),
    Q(
      `Apa yang terjadi pada <code>defer tx.Rollback</code> setelah <code>Commit</code> sukses?`,
      `Rollback berjalan tetapi tidak berefek (no-op)`,
      `Data yang sudah di-commit tidak dibatalkan oleh rollback berikutnya.`,
      [
        [`Data yang di-commit dibatalkan`, `Itu tidak benar; rollback setelah commit tidak membatalkan apa pun.`],
        [`Commit dijalankan dua kali`, `defer hanya menyiapkan rollback, bukan commit kedua.`],
        [`Pool koneksi ditutup`, `Pool dimiliki aplikasi dan ditutup di main.`]
      ]
    ),
    Q(
      `Siapa yang membuka transaksi?`,
      `Service`,
      `Batas transaksi adalah batas aturan bisnis; handler tidak tahu operasi mana yang harus atomik.`,
      [
        [`Handler`, `Handler tidak mengetahui kebutuhan atomik antar-query.`],
        [`Repository`, `Repo menetapkan transaksi hanya dibuka lewat WithTx, bukan di tiap method.`],
        [`Template`, `Template tidak menyentuh database.`]
      ]
    ),
    Q(
      `Kenapa <code>*db.Queries</code> di dalam callback <code>WithTx</code> memakai transaksi yang sama?`,
      `Karena queries dibuat dari objek transaksi (<code>db.New(tx)</code>)`,
      `Semua query di dalam callback otomatis terikat ke transaksi itu.`,
      [
        [`Karena queries menyimpan pool global`, `Justru pool tidak dipakai di dalam callback.`],
        [`Karena PostgreSQL otomatis memakai transaksi terakhir`, `Driver tidak menebak; queries harus dibuat dari tx.`],
        [`Karena service mengirim nama transaksi`, `Tidak ada mekanisme nama transaksi seperti itu.`]
      ]
    ),
    Q(
      `Urutan menambah tabel yang benar adalah?`,
      `Migrasi → query → generate sqlc → repository → service dan handler`,
      `Database dan query disiapkan lebih dulu, baru kode aplikasi memakainya.`,
      [
        [`Handler → service → migrasi → query`, `Itu melompat ke lapisan atas sebelum data siap.`],
        [`Query → handler → migrasi → generate`, `Migrasi harus ada sebelum query divalidasi sqlc.`],
        [`Generate → migrasi → query → repository`, `Generate butuh query dan migrasi lebih dulu.`]
      ]
    ),
    Q(
      `Mengapa <code>IF NOT EXISTS</code> bukan pengganti desain migrasi yang benar?`,
      `Karena ia menyembunyikan keadaan skema yang tidak sesuai, bukan memperbaikinya`,
      `Migrasi harus menjelaskan perubahan yang disengaja, bukan menutupi selisih diam-diam.`,
      [
        [`Karena PostgreSQL tidak mendukungnya`, `PostgreSQL mendukung IF NOT EXISTS untuk beberapa objek.`],
        [`Karena Goose melarangnya`, `Larangan ini keputusan desain repo, bukan aturan Goose.`],
        [`Karena membuat migrasi lebih lambat`, `Kecepatan bukan alasan utamanya.`]
      ]
    ),
    Q(
      `Setelah menambah migrasi saat development, apa yang cukup dilakukan?`,
      `Restart service <code>app</code>`,
      `docker compose menjalankan sqlc generate dan goose up sebelum aplikasi start.`,
      [
        [`Menjalankan psql manual untuk setiap perubahan`, `Perubahan skema harus lewat migrasi, bukan psql manual.`],
        [`Menghapus volume database`, `Itu menghilangkan data dan tidak diperlukan.`],
        [`Mengedit <code>generated/db</code>`, `Hasil generate tidak boleh diedit tangan.`]
      ]
    )
  ];

  banks["06"] = [
    Q(
      `Apa bentuk token sesi admin?`,
      `<code>payload.signature</code>, keduanya base64url`,
      `Payload dan tanda tangan dipisahkan titik, lalu masing-masing di-encode base64url.`,
      [
        [`JSON polos tanpa tanda tangan`, `Payload selalu disertai tanda tangan HMAC.`],
        [`Nilai terenkripsi AES`, `Repo memakai HMAC, bukan enkripsi payload.`],
        [`Hanya hash password`, `Sesi tidak menyimpan atau mengirim hash password.`]
      ]
    ),
    Q(
      `Apa isi payload sesi?`,
      `JSON dengan <code>sub</code> (username) dan <code>exp</code> (kedaluwarsa)`,
      `Dua field itu cukup untuk mengenali admin dan membatasi umur sesi.`,
      [
        [`Nama, alamat, dan nomor telepon`, `Payload sesi sengaja minimal.`],
        [`Hash password`, `Hash password tidak boleh ada di cookie.`],
        [`Daftar semua rute yang boleh diakses`, `Akses admin ditentukan middleware, bukan isi cookie.`]
      ]
    ),
    Q(
      `Apa yang dijamin HMAC-SHA256 pada sesi?`,
      `Keutuhan payload, bukan kerahasiaannya`,
      `Isi tetap bisa dibaca; yang dicegah adalah perubahan tanpa diketahui.`,
      [
        [`Kerahasiaan payload`, `Payload hanya di-encode, bukan dienkripsi.`],
        [`Kecepatan verifikasi`, `HMAC soal keutuhan, bukan performa.`],
        [`Masa berlaku sesi`, `Kedaluwarsa diperiksa dari field <code>exp</code>.`]
      ]
    ),
    Q(
      `Bisakah pengguna membaca username di dalam cookie sesi?`,
      `Bisa, karena payload hanya di-encode base64url`,
      `Siapa pun yang memegang cookie bisa membacanya; tanda tangan mencegah perubahan.`,
      [
        [`Tidak bisa, karena HMAC mengenkripsi payload`, `HMAC bukan enkripsi.`],
        [`Tidak bisa, karena HttpOnly`, `HttpOnly mencegah JavaScript membacanya, bukan pengguna lewat devtools.`],
        [`Bisa, tetapi hanya setelah didekripsi dengan SESSION_SECRET`, `Tidak ada dekripsi; secret dipakai untuk tanda tangan.`]
      ]
    ),
    Q(
      `Bisakah pengguna mengubah username di cookie lalu memakainya?`,
      `Tidak, perubahan membuat tanda tangan tidak cocok`,
      `Server menghitung ulang HMAC atas payload baru dan menolaknya.`,
      [
        [`Bisa, karena payload tidak dienkripsi`, `Bisa dibaca bukan berarti bisa diubah tanpa terdeteksi.`],
        [`Bisa, kalau memakai base64url`, `Mengubah encoding tidak memalsukan tanda tangan.`],
        [`Bisa, kalau cookie dikirim ulang`, `Pengiriman ulang tidak mengubah hasil verifikasi.`]
      ]
    ),
    Q(
      `Mengapa verifikasi memakai <code>hmac.Equal</code>, bukan <code>==</code>?`,
      `Agar waktu perbandingan tidak membocorkan posisi perbedaan`,
      `Perbandingan biasa bisa berhenti lebih awal pada byte yang berbeda.`,
      [
        [`Agar login lebih cepat`, `Perbandingan constant-time justru tidak lebih cepat.`],
        [`Agar panjang tanda tangan bisa berbeda`, `Panjang tanda tangan selalu sama.`],
        [`Agar base64 tidak perlu didekode`, `Byte tanda tangan tetap dibandingkan setelah decode.`]
      ]
    ),
    Q(
      `Apa yang dicegah atribut <code>HttpOnly</code>?`,
      `JavaScript membaca cookie`,
      `Ini membatasi dampak XSS yang mencoba mencuri sesi.`,
      [
        [`Pengguna melihat cookie di devtools`, `HttpOnly tidak menghalangi pengguna atau devtools.`],
        [`Cookie dikirim lewat HTTP`, `Itu urusan atribut Secure.`],
        [`Cookie dikirim lintas situs`, `Itu urusan SameSite.`]
      ]
    ),
    Q(
      `Apa fungsi <code>SameSite=Lax</code>?`,
      `Membatasi cookie ikut pada navigasi lintas situs yang berbahaya`,
      `Cookie tetap bisa dipakai pada navigasi wajar, tetapi tidak sesuka hati dari situs lain.`,
      [
        [`Mengenkripsi cookie`, `SameSite bukan enkripsi.`],
        [`Menghapus cookie saat browser ditutup`, `Itu perilaku cookie sesi, bukan SameSite.`],
        [`Mewajibkan HTTPS`, `Itu tugas atribut Secure.`]
      ]
    ),
    Q(
      `Kapan atribut <code>Secure</code> dipasang pada cookie?`,
      `Saat produksi`,
      `Di produksi cookie hanya boleh dikirim lewat HTTPS.`,
      [
        [`Selalu, termasuk development`, `Materi menyebut Secure dipasang saat produksi.`],
        [`Hanya saat login pertama`, `Atribut cookie tidak berubah per login seperti itu.`],
        [`Hanya untuk cookie CSRF`, `Atribut ini berlaku untuk cookie sesi juga.`]
      ]
    ),
    Q(
      `Berapa umur sesi admin?`,
      `1 jam (<code>SessionTTL</code>)`,
      `Setelah itu server menolak token karena <code>exp</code> sudah lewat.`,
      [
        [`15 menit`, `Materi menyebut 1 jam.`],
        [`24 jam`, `Itu terlalu lama dan tidak sesuai SessionTTL.`],
        [`Sampai browser ditutup`, `Masa berlaku ditentukan waktu kedaluwarsa di token.`]
      ]
    ),
    Q(
      `Di mana middleware auth dipasang?`,
      `Pada grup rute <code>/admin</code>, kecuali halaman login`,
      `Satu pintu melindungi semua halaman admin tanpa mengulang pengecekan di tiap handler.`,
      [
        [`Pada setiap handler satu per satu`, `Itu mudah terlewat dan berulang.`],
        [`Di dalam service`, `Service tidak boleh tahu HTTP.`],
        [`Di template`, `Template tidak memutuskan autentikasi.`]
      ]
    ),
    Q(
      `Mengapa middleware memakai interface <code>SessionVerifier</code>?`,
      `Agar paket <code>web</code> tidak perlu mengimpor modul auth`,
      `Middleware hanya butuh perilaku verifikasi, bukan implementasi auth secara utuh.`,
      [
        [`Agar verifikasi lebih cepat`, `Kecepatan bukan alasan utama; ini soal ketergantungan paket.`],
        [`Agar cookie bisa dihapus`, `Penghapusan cookie bukan urusan interface ini.`],
        [`Agar CSRF tidak diperlukan`, `CSRF tetap dipasang terpisah.`]
      ]
    ),
    Q(
      `Sesi tidak valid pada request HTMX. Respons yang benar?`,
      `401 + <code>HX-Redirect: /admin/login</code>`,
      `HTMX memindahkan seluruh browser ke login, bukan menukar target dengan halaman yang salah.`,
      [
        [`303 ke halaman login`, `HTMX akan mengikuti redirect dan menukar target, bukan memindahkan browser.`],
        [`200 berisi form login`, `Form login akan masuk ke target yang salah.`],
        [`403 tanpa header`, `403 untuk CSRF atau akses terlarang.`]
      ]
    ),
    Q(
      `Sesi tidak valid pada navigasi biasa. Respons yang benar?`,
      `303 ke halaman login`,
      `Browser mengikuti redirect dan menampilkan halaman login sebagai navigasi penuh.`,
      [
        [`401 + <code>HX-Redirect</code>`, `Navigasi biasa tidak mengenal header HTMX.`],
        [`200 berisi halaman admin`, `Halaman admin tidak boleh ditampilkan tanpa sesi.`],
        [`500`, `Sesi tidak valid adalah kasus normal, bukan kesalahan server.`]
      ]
    ),
    Q(
      `Token CSRF dikirim lewat apa?`,
      `Header <code>X-CSRF-Token</code> untuk HTMX, atau field <code>_csrf</code> untuk form biasa`,
      `Dua jalur itu memastikan form tetap aman dengan atau tanpa JavaScript.`,
      [
        [`Query string pada URL`, `Token di URL mudah bocor lewat log dan referer.`],
        [`Cookie saja tanpa header`, `Cookie otomatis ikut lintas situs, jadi tidak cukup.`],
        [`Header <code>Authorization</code>`, `Itu untuk kredensial lain, bukan token CSRF.`]
      ]
    ),
    Q(
      `Mengapa webhook dikecualikan dari CSRF?`,
      `Karena pemanggilnya bukan browser dan memverifikasi lewat tanda tangan sendiri`,
      `CSRF melindungi request yang membawa cookie browser; webhook tidak memakai jalur itu.`,
      [
        [`Karena webhook tidak mengubah data`, `Webhook justru sering mengubah data.`],
        [`Karena webhook tidak punya cookie`, `Alasan utamanya bukan ketiadaan cookie, tetapi model verifikasinya.`],
        [`Karena webhook selalu dari localhost`, `Pemanggilnya layanan eksternal.`]
      ]
    ),
    Q(
      `Apa konsekuensi tidak adanya tabel sesi?`,
      `Sesi tidak bisa dicabut paksa sebelum kedaluwarsa`,
      `Token yang sudah dicuri tetap sah sampai <code>ExpiresAt</code>.`,
      [
        [`Sesi tidak bisa diverifikasi`, `Verifikasi tetap dilakukan lewat tanda tangan.`],
        [`Cookie tidak bisa dikirim`, `Cookie tetap dikirim dan dibaca.`],
        [`Admin tidak bisa logout`, `Logout menghapus cookie di browser, tetapi tidak mencabut token di server.`]
      ]
    ),
    Q(
      `Apa yang terjadi saat admin logout?`,
      `Cookie dihapus di browser; token yang sudah dicuri tetap sah sampai kedaluwarsa`,
      `Tanpa penyimpanan sesi di server, tidak ada daftar token yang bisa dicabut.`,
      [
        [`Semua token di server langsung dicabut`, `Tidak ada tabel sesi untuk mencabutnya.`],
        [`Sesi di database dihapus`, `Sesi tidak disimpan di database.`],
        [`SESSION_SECRET diubah`, `Mengubah secret akan membatalkan semua sesi, bukan hanya satu.`]
      ]
    ),
    Q(
      `Apa yang terjadi bila tanda tangan tidak cocok?`,
      `Verifikasi mengembalikan <code>ErrSessionInvalid</code>`,
      `Middleware menganggap sesi tidak ada dan mengarahkan pengguna ke login.`,
      [
        [`Server tetap menerima payload`, `Justru payload yang berubah ditolak.`],
        [`Server membuat tanda tangan baru`, `Server tidak menerbitkan tanda tangan untuk payload yang tidak dipercaya.`],
        [`Cookie dienkripsi ulang`, `Tidak ada enkripsi payload dalam alur ini.`]
      ]
    ),
    Q(
      `Data seperti apa yang tidak boleh ditaruh di payload sesi?`,
      `Data rahasia`,
      `Payload bisa dibaca siapa pun yang memegang cookie; tanda tangan hanya menjaga keutuhan.`,
      [
        [`Username`, `Username memang dipakai di field <code>sub</code>.`],
        [`Waktu kedaluwarsa`, `Itu field <code>exp</code> yang memang dibutuhkan.`],
        [`Nama field JSON`, `Nama field bukan data rahasia.`]
      ]
    )
  ];

  banks["07"] = [
    Q(
      `Template <code>public/home.html</code> dibungkus layout apa?`,
      `<code>layouts/base.html</code>`,
      `Halaman di folder public memakai layout dasar untuk navigasi publik.`,
      [
        [`<code>layouts/admin.html</code>`, `Itu layout area admin.`],
        [`Tanpa layout`, `Hanya partial yang dirender tanpa layout.`],
        [`<code>error.html</code>`, `Itu halaman error akar, bukan layout.`]
      ]
    ),
    Q(
      `Template <code>admin/course/index.html</code> dibungkus layout apa?`,
      `<code>layouts/admin.html</code>`,
      `Awalan admin/ membuat engine memakai layout admin, lalu mengeksekusi blok content.`,
      [
        [`<code>layouts/base.html</code>`, `Itu layout untuk halaman public.`],
        [`Tanpa layout`, `Halaman admin tetap dibungkus layout admin.`],
        [`<code>layouts/public.html</code>`, `Repo memakai base dan admin, bukan layout public terpisah.`]
      ]
    ),
    Q(
      `Bagaimana template di folder <code>partials/</code> dirender?`,
      `Apa adanya, tanpa layout`,
      `Itu yang membuat partial cocok menjadi fragment HTMX.`,
      [
        [`Dibungkus layout admin`, `Hanya halaman admin/, bukan partials/.`],
        [`Dibungkus layout base`, `Itu untuk halaman public.`],
        [`Sebagai layout untuk halaman lain`, `Partial adalah potongan, bukan kerangka.`]
      ]
    ),
    Q(
      `Bagaimana <code>error.html</code> dirender?`,
      `Tanpa layout`,
      `Ia halaman akar yang berdiri sendiri.`,
      [
        [`Dibungkus layout base`, `Error tidak memakai layout publik.`],
        [`Dibungkus layout admin`, `Error juga dipakai untuk halaman publik.`],
        [`Sebagai fragment HTMX saja`, `Ia juga bisa menjadi halaman penuh.`]
      ]
    ),
    Q(
      `Apa yang wajib didefinisikan halaman yang dibungkus layout?`,
      `Blok <code>content</code>`,
      `Layout memanggil <code>{{template "content" .}}</code> untuk mengisi kerangka.`,
      [
        [`Blok <code>body</code>`, `Nama blok yang dipakai adalah content.`],
        [`Blok <code>error</code>`, `Error bukan blok wajib setiap halaman.`],
        [`Blok <code>csrf</code>`, `Token CSRF disiapkan BuildPage, bukan didefinisikan halaman.`]
      ]
    ),
    Q(
      `Apa yang membedakan halaman penuh dan fragment?`,
      `Header <code>HX-Request</code> pada request`,
      `Handler memilih bentuk respons berdasarkan header itu.`,
      [
        [`Panjang URL`, `URL tidak menentukan bentuk respons.`],
        [`Metode HTTP saja`, `Fragment bisa dipakai pada GET maupun POST.`],
        [`Nama template saja`, `Handler tetap perlu tahu apakah request datang dari HTMX.`]
      ]
    ),
    Q(
      `<code>RedirectOrHX</code> untuk request biasa memberi?`,
      `303 + <code>Location</code>`,
      `Browser mengikuti redirect dan memuat halaman tujuan sebagai navigasi penuh.`,
      [
        [`200 + <code>HX-Redirect</code>`, `Itu untuk request HTMX.`],
        [`204 tanpa header`, `204 tidak memindahkan browser.`],
        [`401`, `401 untuk sesi tidak valid.`]
      ]
    ),
    Q(
      `<code>RedirectOrHX</code> untuk request HTMX memberi?`,
      `200 + <code>HX-Redirect</code>`,
      `HTMX memindahkan seluruh browser ke URL tujuan.`,
      [
        [`303 + <code>Location</code>`, `HTMX akan mengikuti redirect dan menukar target.`],
        [`200 berisi halaman penuh`, `Itu menyisipkan layout ke target yang salah.`],
        [`204 tanpa header`, `Browser tidak berpindah tanpa HX-Redirect.`]
      ]
    ),
    Q(
      `Mengapa HTMX menukar respons 422 di repo ini?`,
      `Karena <code>htmx-config</code> mengatur <code>responseHandling</code> agar 422 ditukar`,
      `Bawaan HTMX tidak menukar 4xx; konfigurasi repo membuat fragment validasi tetap masuk ke target.`,
      [
        [`Karena semua respons 4xx selalu ditukar HTMX`, `Bawaannya justru tidak ditukar; repo mengubahnya.`],
        [`Karena handler mengubah 422 menjadi 200`, `Handler tetap mengirim 422; konfigurasi klien yang menukarnya.`],
        [`Karena browser otomatis menukar form`, `Browser tidak tahu atribut HTMX.`]
      ]
    ),
    Q(
      `Status mana yang tetap tidak ditukar menurut konfigurasi HTMX repo?`,
      `500`,
      `Baris terakhir konfigurasi menetapkan <code>[45]..</code> tanpa swap dan dianggap error global.`,
      [
        [`403`, `403 termasuk pola yang ditukar.`],
        [`409`, `409 termasuk pola yang ditukar.`],
        [`422`, `422 sengaja ditukar agar pesan validasi muncul.`]
      ]
    ),
    Q(
      `Di mana flash disimpan?`,
      `Di cookie`,
      `Cookie mengikuti browser, jadi pesan bertahan melewati redirect dan restart server.`,
      [
        [`Di variabel global server`, `Variabel global tidak bertahan antar-request seperti yang dibutuhkan.`],
        [`Di database`, `Repo tidak memakai tabel flash.`],
        [`Di localStorage`, `Server tidak bisa membaca localStorage.`]
      ]
    ),
    Q(
      `Berapa <code>MaxAge</code> cookie flash?`,
      `60 detik`,
      `Umur pendek dan penghapusan saat dibaca mencegah pesan muncul dua kali.`,
      [
        [`1 jam`, `Itu umur sesi, bukan flash.`],
        [`24 jam`, `Terlalu lama untuk pesan sekali tampil.`],
        [`Sampai browser ditutup`, `MaxAge eksplisit membatasi umur cookie.`]
      ]
    ),
    Q(
      `Kapan flash dihapus?`,
      `Saat dibaca`,
      `<code>TakeFlash</code> membaca cookie lalu menghapusnya dengan MaxAge -1.`,
      [
        [`Saat login`, `Flash tidak terikat login.`],
        [`Saat server restart`, `Cookie tetap ada sampai dihapus atau kedaluwarsa.`],
        [`Setelah 5 kali dibaca`, `Sekali dibaca langsung dihapus.`]
      ]
    ),
    Q(
      `Siapa yang memanggil <code>TakeFlash</code>?`,
      `<code>BuildPage</code>`,
      `Setiap halaman penuh otomatis membawa flash yang menunggu.`,
      [
        [`Service`, `Service tidak tahu cookie atau template.`],
        [`Repository`, `Repository tidak berurusan dengan respons.`],
        [`Middleware CSRF`, `CSRF menangani token, bukan flash.`]
      ]
    ),
    Q(
      `Header apa yang dipakai <code>ErrorToFlash</code> agar pesan masuk ke <code>#flash</code>?`,
      `<code>HX-Retarget</code> dan <code>HX-Reswap</code>`,
      `Keduanya mengarahkan pertukaran ke elemen flash, bukan ke baris atau form yang memicu aksi.`,
      [
        [`<code>HX-Redirect</code>`, `Itu memindahkan browser, bukan menukar target.`],
        [`<code>HX-Trigger</code>`, `Itu untuk event/toast, bukan target pertukaran.`],
        [`<code>Vary</code>`, `Vary mengatur cache.`]
      ]
    ),
    Q(
      `Mengapa <code>failedFragment</code> memakai teks statis?`,
      `Agar data pengguna tidak dirangkai mentah ke HTML dan menjadi celah XSS`,
      `Fragment dibentuk sebagai string HTML, jadi data dinamis harus tetap di-escape template.`,
      [
        [`Agar respons lebih kecil`, `Ukuran bukan alasan utamanya.`],
        [`Agar pesan bisa diterjemahkan`, `Terjemahan bukan fokus peringatan ini.`],
        [`Agar HTMX tidak menukar respons`, `Justru fragment itu dimaksudkan untuk ditukar.`]
      ]
    ),
    Q(
      `Mengapa middleware menambahkan <code>Vary: HX-Request</code>?`,
      `Agar cache tidak mencampur respons fragment dan halaman penuh`,
      `Respons berbeda bergantung pada header, jadi cache harus membedakannya.`,
      [
        [`Agar token CSRF aman`, `Vary bukan mekanisme keamanan token.`],
        [`Agar redirect HTMX berfungsi`, `Redirect diatur HX-Redirect.`],
        [`Agar flash tidak muncul dua kali`, `Itu diatur umur dan penghapusan cookie flash.`]
      ]
    ),
    Q(
      `Pada form hapus, <code>hx-target="closest tr"</code> dan <code>hx-swap="outerHTML"</code> berarti?`,
      `Baris tabel terdekat diganti dengan respons`,
      `HTMX mengganti seluruh baris, sehingga baris hilang setelah penghapusan berhasil.`,
      [
        [`Form diganti dengan halaman penuh`, `Targetnya baris tabel, bukan form.`],
        [`Pesan ditampilkan di alert`, `HTMX tidak menampilkan alert dari atribut ini.`],
        [`Baris baru ditambahkan di akhir tabel`, `Swap outerHTML mengganti, bukan menambahkan.`]
      ]
    ),
    Q(
      `Mengapa form hapus tetap bisa dipakai tanpa JavaScript?`,
      `Karena form punya atribut <code>method</code> dan <code>action</code>`,
      `Atribut hx-* hanya meningkatkan pengalaman bila JavaScript tersedia.`,
      [
        [`Karena HTMX berjalan di server`, `HTMX berjalan di browser.`],
        [`Karena browser mengabaikan atribut hx-*`, `Browser memang mengabaikannya, tetapi method dan action yang membuat form tetap bekerja.`],
        [`Karena server merender ulang otomatis`, `Server hanya merespons request yang dikirim.`]
      ]
    ),
    Q(
      `Bagaimana toast dikirim ke klien?`,
      `Lewat header <code>HX-Trigger</code> berisi JSON`,
      `HTMX membaca header itu dan memicu event/toast di sisi klien.`,
      [
        [`Lewat cookie flash`, `Flash dipakai untuk pesan setelah redirect.`],
        [`Lewat body HTML penuh`, `Toast tidak perlu mengganti halaman.`],
        [`Lewat query string`, `Query string bukan jalur yang dipakai untuk toast.`]
      ]
    )
  ];

  banks["08"] = [
    Q(
      `Unit test service memakai apa sebagai pengganti database?`,
      `Fake repository di memori`,
      `Karena service bergantung pada interface, implementasi palsu bisa dipasang tanpa PostgreSQL.`,
      [
        [`PostgreSQL sementara`, `Itu integration test, bukan unit test.`],
        [`Mock HTTP server`, `Unit test service tidak membutuhkan HTTP.`],
        [`Database production`, `Tes tidak boleh menyentuh database production.`]
      ]
    ),
    Q(
      `Handler test memakai apa untuk menangkap respons?`,
      `<code>httptest</code> dan renderer perekam`,
      `Renderer palsu mencatat nama template dan data tanpa perlu file HTML sungguhan.`,
      [
        [`Browser sungguhan`, `Itu end-to-end test, bukan handler test.`],
        [`PostgreSQL test`, `Handler test tidak membutuhkan database.`],
        [`Docker Compose penuh`, `Handler test berjalan tanpa stack.`]
      ]
    ),
    Q(
      `Tiga hal yang diperiksa handler test adalah?`,
      `Status, template, dan isi data`,
      `Ketiganya adalah kontrak antara handler dan frontend.`,
      [
        [`Kecepatan, memori, dan CPU`, `Itu bukan kontrak handler.`],
        [`Nama fungsi, komentar, dan impor`, `Itu bukan perilaku yang diuji.`],
        [`Jumlah baris dan commit`, `Itu tidak relevan dengan respons.`]
      ]
    ),
    Q(
      `Integration test membutuhkan apa?`,
      `PostgreSQL sungguhan`,
      `Tes ini membuktikan SQL, constraint, dan transaksi yang tidak bisa dibuktikan fake.`,
      [
        [`Cukup fake repository`, `Fake tidak mengeksekusi SQL atau constraint.`],
        [`Cukup browser`, `Browser tidak membuktikan perilaku database.`],
        [`Cukup file template`, `Template tidak menjalankan query.`]
      ]
    ),
    Q(
      `Apa yang dilakukan harness integration test?`,
      `Membuat ulang database, menerapkan migrasi, dan mengosongkan tabel`,
      `Dengan begitu setiap tes mulai dari keadaan yang sama.`,
      [
        [`Menjalankan server production`, `Harness menyiapkan database test, bukan server production.`],
        [`Menghapus file migrasi`, `Migrasi justru diterapkan.`],
        [`Mengisi data production`, `Data production tidak boleh dipakai di tes.`]
      ]
    ),
    Q(
      `Mengapa harness menolak nama database yang tidak mengandung <code>_test</code>?`,
      `Karena harness menghapus dan membuat ulang database`,
      `Pengaman ini mencegah salah konfigurasi menghapus database development atau production.`,
      [
        [`Karena PostgreSQL mewajibkan akhiran _test`, `Itu aturan buatan repo, bukan PostgreSQL.`],
        [`Agar tes lebih cepat`, `Nama database tidak memengaruhi kecepatan.`],
        [`Agar migrasi tidak dijalankan`, `Migrasi tetap dijalankan.`]
      ]
    ),
    Q(
      `Apa yang terjadi bila <code>TEST_DATABASE_URL</code> kosong?`,
      `Tes integrasi di-skip lewat <code>needDB(t)</code>`,
      `Suite tanpa database tetap bisa dijalankan, sementara CI menyediakan database untuk job integrasi.`,
      [
        [`Semua tes gagal`, `go test justru tetap hijau karena tes di-skip.`],
        [`Tes integrasi memakai database development`, `Repo tidak diam-diam beralih ke database lain.`],
        [`Migrasi dihapus otomatis`, `Skip tidak mengubah file atau skema.`]
      ]
    ),
    Q(
      `Mengapa <code>go test ./...</code> tetap hijau di mesin tanpa PostgreSQL?`,
      `Karena tes integrasi memanggil <code>needDB(t)</code> dan di-skip`,
      `Tes yang di-skip bukan bukti lulus, tetapi suite lain tetap bisa berjalan.`,
      [
        [`Karena tes integrasi tidak pernah ditulis`, `Tesnya ada dan berjalan di CI.`],
        [`Karena PostgreSQL tidak dibutuhkan sama sekali`, `Integration test tetap membutuhkannya.`],
        [`Karena semua tes memakai fake`, `Hanya unit dan handler test yang memakai fake.`]
      ]
    ),
    Q(
      `Apa yang dijalankan <code>task test</code>?`,
      `Seluruh tes yang tidak butuh database`,
      `Unit dan handler test berjalan cepat tanpa PostgreSQL.`,
      [
        [`Integration test dengan PostgreSQL`, `Itu <code>task test:integration</code>.`],
        [`Gate lengkap CI`, `Itu <code>task ci</code>.`],
        [`Server development`, `Itu <code>task up</code>.`]
      ]
    ),
    Q(
      `Apa yang dijalankan <code>task test:integration</code>?`,
      `Integration test dengan PostgreSQL test`,
      `Perintah ini menyediakan URL database test yang dibutuhkan harness.`,
      [
        [`Hanya unit test`, `Integration test justru yang dijalankan.`],
        [`Hanya handler test`, `Handler test tidak butuh database.`],
        [`Seed data production`, `Tes memakai database test, bukan production.`]
      ]
    ),
    Q(
      `Apa isi <code>task ci</code>?`,
      `Format, vet, test, sqlc diff, dan build`,
      `Itu gate lengkap yang meniru CI sebelum kode dianggap siap.`,
      [
        [`Hanya <code>go test</code>`, `Gate CI mencakup lebih dari tes.`],
        [`Hanya build Docker`, `Build hanyalah salah satu langkah.`],
        [`Hanya migrasi database`, `Migrasi bukan gate CI utama di sini.`]
      ]
    ),
    Q(
      `Integration test membuktikan hal yang tidak bisa dibuktikan unit test, yaitu?`,
      `SQL, constraint, transaksi, dan alur lintas lapisan`,
      `Itu semua baru nyata saat dijalankan terhadap PostgreSQL sungguhan.`,
      [
        [`Aturan validasi service`, `Itu justru bisa dibuktikan dengan fake.`],
        [`Pemilihan template`, `Itu diuji handler test.`],
        [`Format kode Go`, `Itu tugas gofmt.`]
      ]
    ),
    Q(
      `Unit test service paling tepat dipakai untuk membuktikan?`,
      `Keputusan dan aturan bisnis`,
      `Ia menjawab apakah input tidak valid ditolak dan error yang benar dikembalikan.`,
      [
        [`Constraint database`, `Constraint hanya terbukti dengan database sungguhan.`],
        [`Header HTTP`, `Itu handler test.`],
        [`Kinerja query`, `Itu bukan fokus unit test service.`]
      ]
    ),
    Q(
      `Mengapa fake repository membuat tes lebih baik untuk aturan bisnis?`,
      `Tes cepat, deterministik, dan bisa memaksa skenario error`,
      `Tidak perlu database, dan kondisi sulit bisa dibuat dengan mudah.`,
      [
        [`Karena fake lebih mirip PostgreSQL`, `Fake justru menyederhanakan perilaku database.`],
        [`Karena fake menjalankan SQL`, `Fake tidak menjalankan SQL sama sekali.`],
        [`Karena fake menghapus kebutuhan validasi`, `Validasi tetap diuji.`]
      ]
    ),
    Q(
      `Bagaimana integration test membuktikan janji “tanpa mengubah data”?`,
      `Dengan membaca ulang database setelah operasi ditolak`,
      `Tes tidak cukup memeriksa error; ia memastikan data lama tetap utuh.`,
      [
        [`Dengan memeriksa panjang kode`, `Panjang kode tidak membuktikan apa pun.`],
        [`Dengan mematikan constraint`, `Itu justru meniadakan yang ingin diuji.`],
        [`Dengan menjalankan tes dua kali`, `Membaca ulang data adalah buktinya.`]
      ]
    ),
    Q(
      `Mengapa tes integrasi memakai <code>-count=1</code>?`,
      `Agar hasil tidak diambil dari cache`,
      `Tes database harus benar-benar dijalankan ulang.`,
      [
        [`Agar tes berjalan lebih cepat`, `-count=1 justru memaksa eksekusi ulang.`],
        [`Agar database tidak dibuat ulang`, `Harness tetap menyiapkan database.`],
        [`Agar hanya satu tes yang berjalan`, `Itu bukan arti flag tersebut.`]
      ]
    ),
    Q(
      `Mengapa tes memeriksa pesan error spesifik, bukan hanya “ada error”?`,
      `Karena pesan adalah bagian dari kontrak dengan pengguna`,
      `Pesan yang berubah tanpa sengaja bisa merusak tampilan form dan pemahaman pengguna.`,
      [
        [`Karena semua error harus sama`, `Pesan justru berbeda per field.`],
        [`Karena pesan error disimpan di database`, `Pesan disusun service dan ditampilkan template.`],
        [`Karena Go mewajibkan tes pesan`, `Itu keputusan repo, bukan kewajiban bahasa.`]
      ]
    ),
    Q(
      `Handler test tidak membutuhkan apa?`,
      `File HTML sungguhan atau server yang berjalan`,
      `Renderer perekam cukup mencatat nama template dan data yang diminta handler.`,
      [
        [`Data dari service`, `Handler tetap butuh data, tetapi service bisa dipalsukan.`],
        [`Status HTTP`, `Status justru diperiksa.`],
        [`Nama template`, `Nama template diperiksa.`]
      ]
    ),
    Q(
      `Repository test bisa memakai apa?`,
      `Query palsu atau database test`,
      `Materi menyebut ketergantungannya tergantung pendekatan yang dipilih.`,
      [
        [`Selalu PostgreSQL production`, `Tes tidak boleh menyentuh production.`],
        [`Selalu fake service`, `Repository tidak memakai service.`],
        [`Selalu browser`, `Browser tidak relevan untuk repository.`]
      ]
    ),
    Q(
      `Di mana semua perintah tes dijalankan?`,
      `Di dalam container <code>app</code>`,
      `Dengan begitu versi Go dan tool sama di semua mesin.`,
      [
        [`Di host tanpa container`, `Materi menekankan semua perintah lewat container.`],
        [`Di database container`, `Tes Go berjalan di container app.`],
        [`Di browser`, `Tes Go bukan tes browser.`]
      ]
    )
  ];

  banks["09"] = [
    Q(
      `Perintah untuk menyalakan seluruh stack development adalah?`,
      `docker compose up -d --build`,
      `Satu perintah menyalakan database, menerapkan migrasi, generate sqlc, dan menjalankan server.`,
      [
        [`go run ./cmd/server`, `Go tidak perlu dan mungkin tidak terpasang di host.`],
        [`task seed`, `Itu mengisi data contoh, bukan menyalakan stack.`],
        [`psql -U app`, `Itu membuka database, bukan menyalakan aplikasi.`]
      ]
    ),
    Q(
      `Apa urutan yang dijalankan saat service <code>app</code> start?`,
      `go mod tidy → sqlc generate → goose up → air`,
      `Dependency dirapikan, kode di-generate, migrasi diterapkan, lalu server berjalan dengan hot reload.`,
      [
        [`goose up → go mod tidy → air → sqlc generate`, `sqlc harus selesai sebelum aplikasi memakai hasilnya.`],
        [`air → goose up → sqlc generate → go mod tidy`, `Server dijalankan paling akhir.`],
        [`sqlc generate → air → go mod tidy → goose up`, `Migrasi harus diterapkan sebelum server melayani request.`]
      ]
    ),
    Q(
      `Respons sukses <code>GET /health</code> berisi?`,
      `JSON dengan status ok dan database connected`,
      `Rute ini sengaja mengembalikan JSON; halaman lain dirender sebagai HTML.`,
      [
        [`HTML halaman status`, `Health check adalah pengecualian JSON.`],
        [`Hanya kode 200 tanpa body`, `Body berisi JSON status.`],
        [`Daftar seluruh rute`, `Health check tidak mendaftar rute.`]
      ]
    ),
    Q(
      `Apa yang terjadi pada <code>/health</code> bila database tidak terjangkau?`,
      `Status 503 dengan database disconnected`,
      `Health check melaporkan keadaan nyata, bukan selalu sukses.`,
      [
        [`Tetap 200 dengan status ok`, `Itu akan menyembunyikan masalah database.`],
        [`404`, `Rute tetap ada; yang bermasalah koneksi database.`],
        [`Redirect ke halaman login`, `Health check tidak memakai autentikasi.`]
      ]
    ),
    Q(
      `Apa fungsi <code>task seed</code>?`,
      `Mengisi data contoh untuk development`,
      `Data seed membantu mencoba aplikasi tanpa mengetik data manual.`,
      [
        [`Membuat akun admin`, `Itu <code>task seed:admin</code>.`],
        [`Menerapkan migrasi`, `Itu tugas goose.`],
        [`Menjalankan tes`, `Itu <code>task test</code>.`]
      ]
    ),
    Q(
      `Apa fungsi <code>task seed:admin -- -username budi -password ...</code>?`,
      `Membuat akun admin dengan nilai dari argumen CLI`,
      `Kredensial dikirim lewat argumen, bukan ditulis di file konfigurasi yang dibagikan.`,
      [
        [`Mengubah password semua admin`, `Perintah ini membuat akun dengan nilai yang diberikan.`],
        [`Menampilkan daftar admin`, `Itu bukan fungsi seed admin.`],
        [`Menghapus akun admin`, `Perintah ini membuat akun, bukan menghapus.`]
      ]
    ),
    Q(
      `Apa aturan repo tentang berkas <code>.env</code>?`,
      `Jangan dibaca, diubah, atau ditampilkan isinya`,
      `Berkas itu milik pemilik repo dan berisi kredensial.`,
      [
        [`Boleh dibaca untuk memahami konfigurasi`, `Materi melarang membacanya.`],
        [`Boleh diubah selama tidak di-commit`, `Materi melarang mengubahnya.`],
        [`Wajib di-commit`, `Justru tidak boleh dibagikan.`]
      ]
    ),
    Q(
      `Variabel environment apa yang disebut materi?`,
      `DATABASE_URL, SESSION_SECRET, FONNTE_TOKEN, ADMIN_WA_NUMBER, dan kredensial Cloudinary`,
      `Itu daftar yang perlu diisi bila menyiapkan environment sendiri, tanpa membagikan nilainya.`,
      [
        [`Hanya DATABASE_URL`, `Ada beberapa variabel lain yang disebut.`],
        [`Hanya SESSION_SECRET`, `Database dan layanan lain juga butuh konfigurasi.`],
        [`Semua variabel sistem operasi`, `Hanya variabel yang disebut materi yang relevan.`]
      ]
    ),
    Q(
      `Apa fungsi <code>task down</code>?`,
      `Menghentikan stack; data tetap`,
      `Container berhenti, tetapi volume data tidak dihapus.`,
      [
        [`Menghapus semua data`, `Data tetap tersimpan.`],
        [`Membangun ulang image`, `Itu bagian dari <code>task up</code> bila perlu.`],
        [`Menjalankan migrasi`, `Migrasi dijalankan saat stack start.`]
      ]
    ),
    Q(
      `Apa fungsi <code>task logs</code>?`,
      `Mengikuti log aplikasi`,
      `Berguna saat memeriksa error yang tidak terlihat di respons.`,
      [
        [`Menghapus log`, `Itu bukan fungsi logs.`],
        [`Membuka database`, `Itu lewat psql.`],
        [`Menghentikan container`, `Itu <code>task down</code>.`]
      ]
    ),
    Q(
      `Apa yang dibuktikan <code>task sqlc:diff</code>?`,
      `Hasil generate sudah mutakhir`,
      `Jika ada perbedaan, <code>generated/db</code> tidak sinkron dengan query dan skema.`,
      [
        [`Semua query berjalan tanpa error`, `Diff tidak mengeksekusi query ke database.`],
        [`Migrasi sudah diterapkan`, `Itu tugas goose, bukan sqlc diff.`],
        [`Seluruh tes lulus`, `Itu tugas test runner.`]
      ]
    ),
    Q(
      `<code>task sqlc:diff</code> gagal. Apa tindakan yang benar?`,
      `Jalankan <code>task sqlc</code>, lalu commit hasilnya`,
      `Hasil generate harus ikut berubah bersama query atau migrasi.`,
      [
        [`Matikan diff di CI`, `Itu menyembunyikan kode generated yang ketinggalan.`],
        [`Edit file generated langsung`, `File itu akan tertimpa saat generate berikutnya.`],
        [`Hapus folder generated`, `Build akan gagal.`]
      ]
    ),
    Q(
      `Apa fungsi <code>task goose:create -- create_nama_tabel</code>?`,
      `Membuat file migrasi baru`,
      `File baru berisi kerangka Up dan Down yang siap diisi.`,
      [
        [`Menerapkan migrasi`, `Itu dilakukan goose up saat stack start.`],
        [`Menghapus migrasi lama`, `Perintah ini membuat file baru.`],
        [`Menjalankan seed`, `Seed punya perintah sendiri.`]
      ]
    ),
    Q(
      `Perintah psql <code>\\dt</code> menampilkan apa?`,
      `Daftar tabel`,
      `Berguna untuk memastikan migrasi sudah membuat tabel yang diharapkan.`,
      [
        [`Struktur satu tabel`, `Itu <code>\\d courses</code>.`],
        [`Keluar dari psql`, `Itu <code>\\q</code>.`],
        [`Daftar database`, `Itu <code>\\l</code>.`]
      ]
    ),
    Q(
      `Perintah psql <code>\\d courses</code> menampilkan apa?`,
      `Struktur tabel courses, termasuk constraint`,
      `Cara cepat memeriksa apakah skema sesuai migrasi.`,
      [
        [`Isi semua baris courses`, `Itu query SELECT, bukan perintah meta psql.`],
        [`Daftar semua tabel`, `Itu <code>\\dt</code>.`],
        [`Keluar dari psql`, `Itu <code>\\q</code>.`]
      ]
    ),
    Q(
      `Port 8080 atau 5432 sudah dipakai. Tindakan yang tepat?`,
      `Hentikan stack lain, atau ubah port di konfigurasi lokal`,
      `Port bentrok bukan alasan mengubah kode aplikasi.`,
      [
        [`Hapus volume database`, `Itu tidak menyelesaikan port bentrok dan menghilangkan data.`],
        [`Matikan tes`, `Tes bukan penyebab port bentrok.`],
        [`Edit generated/db`, `Itu tidak berhubungan dengan port.`]
      ]
    ),
    Q(
      `Urutan checklist menambah fitur backend adalah?`,
      `Migrasi → query → generate → repository → service → handler → template → tes → kontrak`,
      `Data dan query disiapkan lebih dulu, lalu lapisan aplikasi dan tampilan mengikutinya.`,
      [
        [`Handler → template → migrasi → query → tes`, `Itu melompat ke tampilan sebelum data siap.`],
        [`Service → migrasi → handler → query → repository`, `Service butuh repository dan data lebih dulu.`],
        [`Tes → migrasi → handler → query → template`, `Tes ditulis setelah perilaku jelas.`]
      ]
    ),
    Q(
      `Apa aturan tentang <code>generated/db/</code>?`,
      `Jangan diedit tangan`,
      `Perubahan dilakukan di query atau migrasi, lalu di-generate ulang.`,
      [
        [`Boleh diedit asal rapi`, `File akan tertimpa pada generate berikutnya.`],
        [`Boleh diedit bila tes lulus`, `Tes bukan alasan untuk mengedit hasil generate.`],
        [`Harus diedit setiap menambah fitur`, `Justru sebaliknya; hasil generate diperbarui lewat sqlc.`]
      ]
    ),
    Q(
      `Bila rute, field, atau bentuk data berubah, apa yang harus diperbarui?`,
      `Kontrak di PR yang sama`,
      `Perubahan kontrak direview dari sisi lain agar frontend dan backend tetap sinkron.`,
      [
        [`Hanya kode backend`, `Kontrak akan tertinggal dan menyesatkan.`],
        [`Hanya dokumentasi`, `Kode dan kontrak harus berubah bersama.`],
        [`Tidak ada, karena kontrak jarang dibaca`, `Kontrak justru dipakai untuk koordinasi.`]
      ]
    ),
    Q(
      `Format commit yang dipakai repo?`,
      `<type>(<scope>): <kata kerja + perubahan>`,
      `Contohnya <code>feat(be-course): tambah validasi kuota</code>.`,
      [
        [`Bebas tanpa aturan`, `Repo menetapkan format commit.`],
        [`Hanya nomor tiket`, `Formatnya menjelaskan jenis dan cakupan perubahan.`],
        [`Nama file yang diubah`, `Format commit bukan daftar file.`]
      ]
    )
  ];


  window.PAHAM_BANKS = banks;
})();
