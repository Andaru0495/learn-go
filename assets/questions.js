/* Paham Backend Go — bank soal. 13 bank × 20 soal; 5 dipilih acak per halaman. */
window.PAHAM_BANKS = window.PAHAM_BANKS || {};

window.PAHAM_BANKS["g1"] = [
  {
    q: `Kalau kamu menjalankan program yang isinya fmt.Println("Halo, Go"), apa yang muncul di terminal?`,
    options: [
      { text: `Teks Halo, Go lalu pindah ke baris baru`, correct: true, why: `Println mencetak teks lalu menambah baris baru di belakangnya.` },
      { text: `Teks Hello, Go tanpa ada baris baru sama sekali`, correct: false, why: `Isi teksnya Halo, Go, bukan Hello, Go, dan Println tetap pindah baris.` },
      { text: `Pesan error karena teksnya kurang tanda kutip`, correct: false, why: `Teksnya sudah ada di dalam tanda kutip, jadi tidak ada masalah.` },
      { text: `Tidak ada keluaran karena main belum dipanggil`, correct: false, why: `Fungsi main dijalankan sendiri oleh Go saat program mulai.` }
    ]
  },
  {
    q: `Bagian mana yang membuat sebuah file Go bisa dijalankan sebagai program?`,
    options: [
      { text: `package main, karena paket itu istimewa`, correct: true, why: `Halaman ini bilang paket main istimewa karena hasilnya program yang bisa dijalankan.` },
      { text: `import fmt, karena dipakai untuk mencetak teks`, correct: false, why: `Import cuma meminjam paket untuk mencetak, bukan yang membuat file bisa dijalankan.` },
      { text: `func main saja, tanpa perlu package apa pun`, correct: false, why: `Program yang bisa dijalankan butuh package main dan func main sekaligus.` },
      { text: `go.mod, karena file itu menandai satu modul`, correct: false, why: `go.mod menandai folder sebagai modul, bukan penentu bahwa file itu program.` }
    ]
  },
  {
    q: `Apa fungsi baris import "fmt" di program sapaan?`,
    options: [
      { text: `Meminjam paket fmt untuk mencetak teks`, correct: true, why: `Import meminjam paket fmt yang berisi fungsi untuk mencetak ke layar.` },
      { text: `Menyalin kode fmt ke dalam file main.go kita`, correct: false, why: `Import cuma meminjam pakai paketnya, bukan menyalin isi paket ke file kita.` },
      { text: `Mendaftarkan program kita sebagai paket main`, correct: false, why: `Yang menjadikan paket bernama main adalah baris package main, bukan import.` },
      { text: `Mengompilasi program lalu menjalankannya`, correct: false, why: `Kompilasi dan menjalankan program adalah tugas perintah go run, bukan import.` }
    ]
  },
  {
    q: `Titik pada fmt.Println punya arti apa?`,
    options: [
      { text: `Ambil fungsi Println dari dalam paket fmt`, correct: true, why: `Titik berarti mengambil sesuatu, di sini fungsi Println, dari dalam paket fmt.` },
      { text: `Gabungkan dua nama menjadi satu variabel baru`, correct: false, why: `Titik bukan penggabung nama, ia menunjuk isi dari sebuah paket atau nilai.` },
      { text: `Tanda bahwa Println boleh dipanggil berkali-kali`, correct: false, why: `Jumlah pemanggilan tidak ada hubungannya dengan tanda titik itu.` },
      { text: `Pemisah antara nama file dan nama fungsi`, correct: false, why: `Nama file tidak ditulis di dalam kode, jadi titik itu bukan pemisah file.` }
    ]
  },
  {
    q: `Menurut halaman ini, apa yang tidak ada di Go dibanding bahasa lain?`,
    options: [
      { text: `class, pewarisan, dan exception tidak ada`, correct: true, why: `Halaman ini menyebut Go tanpa class, tanpa pewarisan, dan tanpa exception.` },
      { text: `fungsi, struct, dan error sebagai nilai tidak ada`, correct: false, why: `Justru ketiganya yang ada di Go, itu alat utama yang dipakai.` },
      { text: `paket, import, dan fungsi main tidak ada`, correct: false, why: `Ketiganya ada dan malah wajib di program sapaan yang kita tulis.` },
      { text: `angka, teks, dan nilai benar salah tidak ada`, correct: false, why: `Tipe angka, teks, dan bool ada dan dibahas di halaman berikutnya.` }
    ]
  },
  {
    q: `Kamu ingin mencoba program tanpa membuat file program sendiri lebih dulu. Perintah apa yang dipakai?`,
    options: [
      { text: `go run . untuk kompilasi lalu langsung jalan`, correct: true, why: `go run . mengompilasi paket di folder ini lalu menjalankan hasilnya.` },
      { text: `go build . untuk menghasilkan file program sendiri`, correct: false, why: `go build . cuma menghasilkan file program, tanpa menjalankannya.` },
      { text: `go fmt ./... untuk merapikan format kode`, correct: false, why: `go fmt merapikan format kode dan tidak menjalankan apa pun.` },
      { text: `go mod tidy untuk melengkapi dependency`, correct: false, why: `go mod tidy mengurus daftar dependency, bukan menjalankan program.` }
    ]
  },
  {
    q: `Apa yang dibuat oleh perintah go mod init example.com/hello?`,
    options: [
      { text: `File go.mod yang menandai folder jadi modul`, correct: true, why: `go mod init membuat go.mod, tanda bahwa folder itu satu modul.` },
      { text: `File main.go yang berisi fungsi main kosong`, correct: false, why: `File main.go kita buat sendiri, go mod init tidak menyentuhnya.` },
      { text: `Folder hello beserta seluruh isi program`, correct: false, why: `Folder kerja dibuat dengan mkdir, bukan oleh go mod init.` },
      { text: `File tes otomatis untuk semua paket di folder`, correct: false, why: `File tes ditulis manual, dan go mod init tidak membuatnya.` }
    ]
  },
  {
    q: `Kenapa go run . bisa mengeluh saat dijalankan di folder yang belum punya go.mod?`,
    options: [
      { text: `Karena folder itu belum ditandai modul`, correct: true, why: `Halaman ini bilang tanpa modul, go run . akan mengeluh.` },
      { text: `Karena perintah go run butuh koneksi internet`, correct: false, why: `go run . bekerja lokal; yang kurang di situ adalah tanda modul.` },
      { text: `Karena file main.go belum diberi nama paket`, correct: false, why: `Soal package main adalah isi file, bukan penyebab keluhan modul ini.` },
      { text: `Karena Go belum dipasang di komputer itu`, correct: false, why: `Kalau Go belum terpasang, perintah go sendiri yang tidak dikenali.` }
    ]
  },
  {
    q: `Apa beda go run . dan go build . menurut halaman ini?`,
    options: [
      { text: `build menghasilkan file program, run langsung jalan`, correct: true, why: `go build menyisakan file program, sedangkan go run langsung menjalankannya.` },
      { text: `run menghasilkan file program, build langsung menjalankannya`, correct: false, why: `Urutannya terbalik: yang menyisakan file adalah go build, bukan go run.` },
      { text: `keduanya sama saja, cuma beda nama perintah`, correct: false, why: `Ada beda nyata: satu menyisakan file program, satu langsung menjalankan.` },
      { text: `build menjalankan tes, run merapikan format kode`, correct: false, why: `Itu tugas go test dan go fmt, bukan tugas go build dan go run.` }
    ]
  },
  {
    q: `Kamu menulis import "strings" di file tapi tidak memakainya. Apa yang terjadi?`,
    options: [
      { text: `Kompilasi gagal karena ada import tak terpakai`, correct: true, why: `Go menolak kompilasi bila ada import yang tidak dipakai di file itu.` },
      { text: `Program jalan normal, import itu diabaikan`, correct: false, why: `Go tidak mengabaikannya; ia berhenti dan menolak mengompilasi.` },
      { text: `Program jalan, tetapi muncul peringatan di akhir`, correct: false, why: `Ini bukan peringatan saat jalan, melainkan kegagalan saat kompilasi.` },
      { text: `Kompilasi gagal karena strings bukan paket Go`, correct: false, why: `strings adalah paket Go yang sah; masalahnya karena tidak dipakai.` }
    ]
  },
  {
    q: `Mengapa Go menolak import yang tidak dipakai?`,
    options: [
      { text: `Supaya pembaca tahu dependency sebenarnya`, correct: true, why: `Import yang menganggur membuat pembaca bingung soal dependency sebenarnya.` },
      { text: `Supaya program berjalan lebih cepat saat dijalankan`, correct: false, why: `Alasannya soal kebersihan file, bukan soal kecepatan program.` },
      { text: `Supaya nama paket tidak bentrok dengan variabel`, correct: false, why: `Bentrok nama diurus aturan penamaan, bukan aturan import ini.` },
      { text: `Supaya file tidak perlu ditutup dengan kurung kurawal`, correct: false, why: `Kurung kurawal tetap wajib; itu tidak ada kaitannya dengan import.` }
    ]
  },
  {
    q: `Kamu menulis fmt.println("Halo"). Apa yang terjadi?`,
    options: [
      { text: `Error, karena nama fungsi peka besar kecil`, correct: true, why: `Nama yang benar adalah fmt.Println dengan huruf P besar.` },
      { text: `Berhasil, karena Go mengabaikan besar kecil huruf`, correct: false, why: `Go justru membedakan huruf besar dan kecil pada nama fungsi.` },
      { text: `Berhasil, tetapi teksnya tercetak tanpa baris baru`, correct: false, why: `Fungsinya tidak dikenali sama sekali, jadi tidak ada yang tercetak.` },
      { text: `Error, karena Println butuh dua argumen teks`, correct: false, why: `Println boleh menerima satu nilai; error di sini karena salah huruf.` }
    ]
  },
  {
    q: `Perintah mana yang menjalankan semua tes di folder ini dan subfoldernya?`,
    options: [
      { text: `go test ./... menjalankan tes di semua folder`, correct: true, why: `Tanda ./... membuat go test menyapu folder ini beserta subfoldernya.` },
      { text: `go run ./... menjalankan program tiap subfolder`, correct: false, why: `go run menjalankan program, bukan menjalankan tes yang sudah ditulis.` },
      { text: `go fmt ./... merapikan tes supaya ikut berjalan`, correct: false, why: `go fmt cuma merapikan format kode, tidak menjalankan tes apa pun.` },
      { text: `go build ./... membuat tes jadi file program`, correct: false, why: `go build menghasilkan file program, bukan menjalankan tes.` }
    ]
  },
  {
    q: `Perintah go fmt ./... dipakai untuk apa?`,
    options: [
      { text: `Merapikan format kode secara otomatis`, correct: true, why: `go fmt merapikan spasi dan indentasi kode tanpa kita sentuh manual.` },
      { text: `Menjalankan semua tes di folder itu`, correct: false, why: `Yang menjalankan tes adalah go test, bukan go fmt.` },
      { text: `Menghapus dependency yang tidak dipakai`, correct: false, why: `Pembersihan dependency adalah pekerjaan go mod tidy.` },
      { text: `Membuat file program dari kode sumber`, correct: false, why: `Yang menghasilkan file program adalah go build di folder itu.` }
    ]
  },
  {
    q: `Perintah go mod tidy berguna untuk apa?`,
    options: [
      { text: `Melengkapi dependency dipakai dan buang sisanya`, correct: true, why: `go mod tidy menambah yang kurang dan membuang dependency yang tidak terpakai.` },
      { text: `Membuat modul baru dengan nama dan versi sendiri`, correct: false, why: `Membuat modul baru adalah tugas go mod init di folder kerja.` },
      { text: `Mengompilasi semua paket lalu menjalankannya`, correct: false, why: `Kompilasi dan menjalankan program adalah pekerjaan go run.` },
      { text: `Merapikan spasi dan indentasi di semua file`, correct: false, why: `Merapikan format kode adalah tugas go fmt, bukan go mod tidy.` }
    ]
  },
  {
    q: `Titik masuk repo Website-Go ada di cmd/server/main.go. Saat membuka file itu, apa yang dicari dulu?`,
    options: [
      { text: `func main, untuk melihat urutan langkah awalnya`, correct: true, why: `Halaman ini menyarankan mencari func main untuk melihat urutan awalnya.` },
      { text: `go.mod, untuk melihat nama modul beserta versinya`, correct: false, why: `go.mod bukan bagian dari file main.go yang sedang dibuka itu.` },
      { text: `bagian import, untuk melihat semua dependency`, correct: false, why: `Import memang ada di file itu, tetapi bukan yang dicari lebih dulu.` },
      { text: `komentar paling atas, untuk membaca ringkasan`, correct: false, why: `Komentar bisa membantu, tetapi urutan langkah dibaca dari func main.` }
    ]
  },
  {
    q: `Sebuah file disebut program Go yang bisa dijalankan kalau punya dua hal ini...`,
    options: [
      { text: `package main dan func main di dalam file`, correct: true, why: `Dua hal itu yang disebut halaman ini sebagai syarat program bisa dijalankan.` },
      { text: `import fmt dan variabel bertipe data string`, correct: false, why: `Keduanya boleh ada, tetapi bukan syarat sebuah program bisa dijalankan.` },
      { text: `go.mod dan folder bernama cmd`, correct: false, why: `Itu urusan modul dan struktur repo, bukan syarat isi file program.` },
      { text: `fungsi main dan kelas main di file sama`, correct: false, why: `Go tidak punya kelas, jadi tidak ada kelas main yang dimaksud.` }
    ]
  },
  {
    q: `Apa yang dilakukan go build . padahal go run . tidak melakukannya?`,
    options: [
      { text: `Menyisakan file program yang bisa jalan tanpa Go`, correct: true, why: `Hasil go build bisa dijalankan langsung tanpa perlu memasang Go lagi.` },
      { text: `Menjalankan program tanpa menyimpan sebuah file apa pun`, correct: false, why: `Itu justru ciri go run, yang langsung jalan tanpa menyisakan file.` },
      { text: `Menjalankan tes lebih dulu sebelum kompilasi`, correct: false, why: `go build tidak menjalankan tes; itu tugas perintah go test.` },
      { text: `Mengunduh dependency lalu memasang Go baru`, correct: false, why: `go build tidak memasang Go maupun mengunduh dependency baru.` }
    ]
  },
  {
    q: `Kamu menjalankan go run . dari folder yang salah. Gejala apa yang mungkin muncul?`,
    options: [
      { text: `Go mengeluh karena di folder itu tidak ada go.mod`, correct: true, why: `Halaman ini mengingatkan agar terminal berada di folder yang punya go.mod.` },
      { text: `Go tetap jalan karena mencari modul di folder lain`, correct: false, why: `Kalau folder itu bukan modul, perintahnya mengeluh dan berhenti.` },
      { text: `Go menghapus file main.go yang tidak dipakai`, correct: false, why: `Go tidak menghapus file kode kita cuma karena salah folder kerja.` },
      { text: `Go memasang modul baru dengan nama folder itu`, correct: false, why: `Modul dibuat oleh go mod init, bukan otomatis oleh go run.` }
    ]
  },
  {
    q: `Di Go, kesalahan program diwakili oleh apa menurut halaman ini?`,
    options: [
      { text: `Error sebagai nilai yang dikembalikan fungsi`, correct: true, why: `Halaman ini menyebut yang ada di Go adalah error sebagai nilai biasa.` },
      { text: `Exception yang dilempar dan ditangkap try catch`, correct: false, why: `Halaman ini justru bilang Go tidak memakai exception sama sekali.` },
      { text: `Class khusus error yang diwarisi tiap fungsi`, correct: false, why: `Go tidak punya class dan tidak punya pewarisan, jadi ini tidak ada.` },
      { text: `Kode keluar terminal yang dibaca setelah program`, correct: false, why: `Kode keluar dipakai sistem, bukan cara Go mewakili kesalahan program.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["g2"] = [
  {
    q: `Baris var umur int = 20 itu artinya apa?`,
    options: [
      { text: `Buat variabel umur bertipe int dengan isi 20`, correct: true, why: `var membuat variabel, int tipenya, dan 20 adalah nilai awalnya.` },
      { text: `Buat variabel bernama int dengan nilai umur 20`, correct: false, why: `Urutannya terbalik: umur nama variabelnya, int adalah tipenya.` },
      { text: `Ubah variabel umur yang sudah ada agar jadi 20`, correct: false, why: `var membuat variabel baru, bukan mengubah yang sudah ada.` },
      { text: `Buat konstanta bernama umur dengan tipe int 20`, correct: false, why: `Itu variabel biasa yang bisa diubah, bukan konstanta tetap.` }
    ]
  },
  {
    q: `Apa yang membuat tanda := berbeda dari var?`,
    options: [
      { text: `Dia menyimpulkan tipe dari nilai yang ditulis`, correct: true, why: `Dengan :=, Go menyimpulkan tipe variabel dari nilai yang kamu tulis.` },
      { text: `Dia menulis tipe secara jelas di sebelah nama`, correct: false, why: `Justru var yang menulis tipe jelas, sedangkan := menyimpulkannya.` },
      { text: `Dia bisa dipakai di luar fungsi di level paket`, correct: false, why: `Aturannya kebalikan: := tidak boleh dipakai di luar fungsi.` },
      { text: `Dia membuat nilainya tidak bisa diubah lagi`, correct: false, why: `Variabel hasil := tetap bisa diubah nilainya nanti.` }
    ]
  },
  {
    q: `Di mana tanda := tidak boleh dipakai?`,
    options: [
      { text: `Di luar fungsi, di level paket file`, correct: true, why: `Di level paket kita harus memakai var, bukan tanda :=.` },
      { text: `Di dalam fungsi main pada sebuah program`, correct: false, why: `Di dalam fungsi main, := justru aman dan sering dipakai.` },
      { text: `Di dalam blok if ataupun blok for di fungsi`, correct: false, why: `:= boleh dipakai di dalam blok, termasuk if dan for.` },
      { text: `Di dalam fungsi yang menerima parameter`, correct: false, why: `Punya parameter tidak melarang := di dalam badan fungsinya.` }
    ]
  },
  {
    q: `Kalau kamu menulis nama := "Budi", tipe nama menjadi apa?`,
    options: [
      { text: `string, karena nilai awalnya berupa teks`, correct: true, why: `:= menyimpulkan tipe dari nilai, dan teks bertipe string.` },
      { text: `rune, karena isinya sederet karakter teks`, correct: false, why: `rune adalah satu karakter Unicode, bukan teks sepanjang itu.` },
      { text: `byte, karena teks disimpan sebagai byte`, correct: false, why: `Teks bertipe string; byte dipakai untuk satu byte saja.` },
      { text: `interface, karena tipenya belum ditulis jelas`, correct: false, why: `Tanpa tulisan tipe pun, Go tetap menyimpulkan tipe yang tepat.` }
    ]
  },
  {
    q: `Baris tinggi := 170.5 membuat variabel tinggi bertipe apa?`,
    options: [
      { text: `float64, karena isinya angka pecahan`, correct: true, why: `Angka pecahan seperti 170.5 disimpulkan bertipe float64.` },
      { text: `int, karena angkanya masih bilangan bulat`, correct: false, why: `170.5 bukan bilangan bulat, jadi tipenya bukan int.` },
      { text: `string, karena ada titik di dalam angkanya`, correct: false, why: `Titik di angka pecahan bukan tanda teks, nilainya tetap angka.` },
      { text: `bool, karena angkanya di bawah dua ratus`, correct: false, why: `bool cuma untuk benar atau salah, tidak untuk angka.` }
    ]
  },
  {
    q: `Variabel bertipe bool isinya apa?`,
    options: [
      { text: `true atau false, tanpa nilai lain`, correct: true, why: `Halaman ini bilang bool berisi true atau false saja.` },
      { text: `0 atau 1, karena itu bilangan biner biasa`, correct: false, why: `Angka 0 dan 1 bertipe int, bukan bool, jadi tidak bisa dipakai.` },
      { text: `teks ya atau tidak di dalam tanda kutip`, correct: false, why: `Teks bertipe string, sedangkan bool butuh true atau false.` },
      { text: `nilai kosong bila variabelnya belum diisi`, correct: false, why: `Variabel bool tanpa nilai berisi false, bukan nilai kosong.` }
    ]
  },
  {
    q: `Kamu menulis var total int tanpa memberi nilai. Isi total adalah...`,
    options: [
      { text: `0, itu nilai nol pilihan Go untuk int`, correct: true, why: `Variabel int tanpa nilai diisi nilai nol, yaitu angka 0.` },
      { text: `nil, karena variabelnya belum pernah diisi`, correct: false, why: `nil dipakai tipe lain seperti map; int diisi angka 0.` },
      { text: `angka acak sisa dari memori sebelumnya`, correct: false, why: `Justru nilai nol dipakai supaya isinya tidak sampah memori.` },
      { text: `error, karena int wajib diberi nilai dulu`, correct: false, why: `Memberi nilai itu pilihan; tanpa nilai pun variabelnya sah.` }
    ]
  },
  {
    q: `Kamu menulis var nama string tanpa nilai. Isi nama adalah...`,
    options: [
      { text: `string kosong, ditulis dengan dua kutip`, correct: true, why: `Nilai nol untuk string adalah teks kosong, ditulis sebagai dua kutip.` },
      { text: `nil, karena string belum punya nilai apa pun`, correct: false, why: `Nilai nol string adalah teks kosong, bukan nil seperti di map.` },
      { text: `spasi tunggal sebagai isi bawaan string`, correct: false, why: `Isi bawaannya benar-benar kosong, bukan satu karakter spasi.` },
      { text: `teks undefined yang dibawa dari bahasa lain`, correct: false, why: `undefined bukan nilai Go; string kosong ditulis dengan dua kutip.` }
    ]
  },
  {
    q: `Kamu menulis var aktif bool tanpa nilai. Isi aktif adalah...`,
    options: [
      { text: `false, karena itu nilai nol untuk bool`, correct: true, why: `Nilai nol untuk tipe bool adalah false, bukan true.` },
      { text: `true, supaya program langsung bisa berjalan`, correct: false, why: `Go mengisi false lebih dulu; true cuma bila kamu menulisnya.` },
      { text: `nil, karena bool belum diberi nilai apa pun`, correct: false, why: `bool tidak memakai nil; nilai bawaannya adalah false.` },
      { text: `0, karena false disimpan sebagai angka nol`, correct: false, why: `Kalau dicetak, isinya tampil sebagai false, bukan angka 0.` }
    ]
  },
  {
    q: `Kenapa Go mengisi nilai nol pada variabel yang tidak diberi nilai?`,
    options: [
      { text: `Supaya program tidak membaca sampah memori`, correct: true, why: `Dengan nilai nol, program tidak membaca isi memori sembarangan.` },
      { text: `Supaya variabel bisa diisi tanpa deklarasi tipe`, correct: false, why: `Soal menulis tipe diurus var dan :=, bukan soal nilai nol.` },
      { text: `Supaya kompilasi jadi lebih cepat dari bahasa lain`, correct: false, why: `Alasannya soal keamanan isi variabel, bukan kecepatan kompilasi.` },
      { text: `Supaya nilai nol bisa diubah menjadi konstanta`, correct: false, why: `Nilai nol tidak berubah jadi konstanta; itu dua hal berbeda.` }
    ]
  },
  {
    q: `Berapa hasil dari 7 / 2 di Go?`,
    options: [
      { text: `3, karena pecahannya dibuang saat dibagi`, correct: true, why: `Kedua angka bertipe int, jadi hasilnya int dan pecahannya hilang.` },
      { text: `3.5, karena Go menyimpan hasilnya pecahan`, correct: false, why: `Pecahan cuma muncul kalau angkanya sudah float64 lebih dulu.` },
      { text: `4, karena hasilnya dibulatkan ke atas oleh Go`, correct: false, why: `Go tidak membulatkan, ia langsung membuang bagian pecahannya.` },
      { text: `error, karena int dan int tidak bisa dibagi`, correct: false, why: `Pembagian dua int sah di Go, cuma hasilnya ikut bulat.` }
    ]
  },
  {
    q: `Kamu butuh hasil 3.5 dari angka 7 dan 2. Apa yang harus ditulis?`,
    options: [
      { text: `float64(7) / float64(2), konversi dulu`, correct: true, why: `Konversi dilakukan sebelum pembagian supaya pecahannya tidak hilang.` },
      { text: `7 / 2 lalu hasilnya disimpan ke float64`, correct: false, why: `Terlambat: 7 / 2 sudah jadi 3 sebelum sempat disimpan.` },
      { text: `float(7) / float(2) dengan tipe float biasa`, correct: false, why: `Tipe float tanpa angka bukan tipe di Go; yang ada float64.` },
      { text: `7 / 2 lalu hasilnya dikalikan dengan 2.0`, correct: false, why: `Hasil 3 dikali 2.0 tetap 6.0, bukan 3.5 yang kamu mau.` }
    ]
  },
  {
    q: `Agar pembagian tidak kehilangan pecahan, apa yang harus dilakukan lebih dulu?`,
    options: [
      { text: `Ubah ke float64 sebelum dibagi`, correct: true, why: `Dengan float64, pembagian menghasilkan pecahan seperti 3.5.` },
      { text: `Simpan hasil pembagian ke variabel float64`, correct: false, why: `Pecahannya sudah hilang di pembagian, jadi menyimpannya terlambat.` },
      { text: `Bagi angkanya dua kali supaya jadi pecahan`, correct: false, why: `Membagi dua kali cuma membuat angkanya makin kecil dan bulat.` },
      { text: `Bungkus hasil pembagian dengan fmt.Println`, correct: false, why: `Mencetak tidak mengubah tipe maupun nilai hasil pembagiannya.` }
    ]
  },
  {
    q: `Untuk mengubah int n menjadi float64, apa yang ditulis?`,
    options: [
      { text: `float64(n), karena konversi ditulis jelas`, correct: true, why: `Go tidak mengubah tipe otomatis, jadi konversinya ditulis seperti itu.` },
      { text: `n.float64(), memanggil method konversi di n`, correct: false, why: `Konversi di Go ditulis seperti pemanggilan tipe, bukan method.` },
      { text: `float64 n, tanpa tanda kurung sama sekali`, correct: false, why: `Tanpa tanda kurung, Go tidak membacanya sebagai konversi tipe.` },
      { text: `let x = n, menyerahkan urusan ke Go saja`, correct: false, why: `let bukan kata kunci Go; itu milik JavaScript, bukan Go.` }
    ]
  },
  {
    q: `Kenapa mencampur int dan float64 tanpa konversi tidak bisa dikompilasi?`,
    options: [
      { text: `Dua tipe itu dianggap berbeda oleh Go`, correct: true, why: `Bagi Go, int dan float64 adalah dua tipe berbeda yang tidak otomatis menyatu.` },
      { text: `Karena float64 memakai memori lebih besar`, correct: false, why: `Ukuran memori bukan alasannya; yang jadi soal adalah beda tipe.` },
      { text: `Karena perlu import math untuk mencampurnya`, correct: false, why: `Import math tidak membuat int dan float64 dianggap satu tipe.` },
      { text: `Karena int tidak boleh dipakai di perhitungan`, correct: false, why: `int justru sering dipakai berhitung, cuma tidak dicampur bebas.` }
    ]
  },
  {
    q: `Kamu membuat variabel lokal lalu tidak memakainya. Apa yang terjadi?`,
    options: [
      { text: `Kompilasi gagal karena variabel tak dipakai`, correct: true, why: `Go menolak variabel lokal yang dibuat tetapi tidak dipakai.` },
      { text: `Program jalan, variabel itu dibuang saat runtime`, correct: false, why: `Go berhenti lebih awal, yaitu saat kompilasi, bukan saat jalan.` },
      { text: `Program jalan, tetapi ada peringatan di terminal`, correct: false, why: `Ini bukan sekadar peringatan; kompilasinya memang gagal.` },
      { text: `Kompilasi gagal karena variabel harus konstanta`, correct: false, why: `Variabel biasa sah; masalahnya cuma karena tidak dipakai.` }
    ]
  },
  {
    q: `Menurut halaman ini, sebaiknya uang disimpan sebagai tipe apa?`,
    options: [
      { text: `int dalam satuan terkecil, misalnya rupiah`, correct: true, why: `float64 bisa menghasilkan pembulatan aneh, jadi uang disimpan sebagai int.` },
      { text: `float64, karena uang bisa punya pecahan sen`, correct: false, why: `Halaman ini justru memperingatkan pembulatan aneh pada float64.` },
      { text: `string, supaya jumlahnya tercetak apa adanya`, correct: false, why: `String tidak bisa dijumlahkan, jadi tidak cocok untuk uang.` },
      { text: `bool, karena cukup menandai lunas atau belum`, correct: false, why: `Bool cuma untuk dua keadaan, bukan untuk menyimpan jumlah uang.` }
    ]
  },
  {
    q: `Untuk variabel di luar fungsi, di level paket, apa yang dipakai?`,
    options: [
      { text: `var, karena := tidak boleh dipakai di sana`, correct: true, why: `Di level paket kita memakai var; tanda := khusus di dalam fungsi.` },
      { text: `:=, karena lebih ringkas daripada kata var`, correct: false, why: `Lebih ringkas memang, tetapi := dilarang di luar fungsi.` },
      { text: `const, karena variabel paket harus tetap`, correct: false, why: `Const cuma untuk nilai tetap, sedangkan variabel paket boleh berubah.` },
      { text: `type, karena harus dideklarasikan sebagai tipe`, correct: false, why: `Type dipakai untuk membuat tipe baru, bukan untuk variabel biasa.` }
    ]
  },
  {
    q: `Teks di Go bertipe string. Apa akibatnya saat kamu ingin mengubah satu hurufnya?`,
    options: [
      { text: `String bukan karakter yang bisa diubah di tempat`, correct: true, why: `Halaman ini bilang teks adalah string, bukan karakter yang bisa diubah di tempat.` },
      { text: `String bisa diubah dengan indeks seperti slice`, correct: false, why: `Indeks pada string boleh dibaca, tetapi isinya tidak bisa ditimpa begitu.` },
      { text: `String harus diubah dengan fungsi append di Go`, correct: false, why: `Append dipakai untuk menambah elemen slice, bukan mengubah huruf.` },
      { text: `String bisa diubah bila memakai tanda kutip tunggal`, correct: false, why: `Jenis tanda kutip tidak membuat isi string bisa ditimpa.` }
    ]
  },
  {
    q: `Di Go, kapan tipe sebuah variabel ditentukan dan bisakah ia berubah?`,
    options: [
      { text: `Saat kompilasi, lalu tipenya tidak berubah`, correct: true, why: `Halaman ini bilang tipe ditentukan saat kompilasi dan tidak berubah.` },
      { text: `Saat program berjalan, mengikuti isi terbaru`, correct: false, why: `Itu cara JavaScript dan Python, bukan cara kerja Go.` },
      { text: `Saat variabel pertama kali diisi nilai baru`, correct: false, why: `Nilai boleh berganti, tetapi tipenya tetap sama seperti awal.` },
      { text: `Kapan saja, asalkan nilainya cocok dengan var`, correct: false, why: `Tipe tidak bisa diganti di tengah jalan cuma karena cocok.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["g3"] = [
  {
    q: `Bentuk []int{80, 90, 75} itu apa?`,
    options: [
      { text: `slice berisi tiga angka int, panjangnya bebas`, correct: true, why: `Tanda [] kosong berarti panjangnya bebas, jadi ini slice berisi tiga int.` },
      { text: `array berisi tiga int dengan panjang tetap tiga`, correct: false, why: `Array ditulis dengan angka di dalam kurung siku, misalnya [3]int.` },
      { text: `map dengan kunci int dan nilai delapan puluhan`, correct: false, why: `Map butuh pasangan kunci dan nilai, bukan deretan angka di kurung kurawal.` },
      { text: `struct dengan tiga field bernama 80, 90, 75`, correct: false, why: `Field struct punya nama, dan di sini isinya angka tanpa nama.` }
    ]
  },
  {
    q: `Pada slice []int{80, 90, 75}, nilai dari nilai[0] adalah...`,
    options: [
      { text: `80, karena indeks di Go dimulai dari nol`, correct: true, why: `Indeks pertama adalah 0, jadi nilai[0] mengambil elemen pertama.` },
      { text: `75, karena urutan dibaca dari belakang`, correct: false, why: `Slice dibaca dari depan, jadi 75 justru berada di indeks 2.` },
      { text: `90, karena nol berarti elemen kedua`, correct: false, why: `Nol menunjuk elemen pertama, bukan elemen kedua di slice.` },
      { text: `error, karena indeks satu yang paling awal`, correct: false, why: `Indeks 0 sah dan menunjuk elemen pertama slice itu.` }
    ]
  },
  {
    q: `Slice berisi tiga elemen punya indeks apa saja?`,
    options: [
      { text: `0, 1, dan 2, karena hitungan mulai nol`, correct: true, why: `Tiga elemen berarti indeks 0, 1, dan 2 saja, tidak lebih.` },
      { text: `1, 2, dan 3, mengikuti urutan elemennya`, correct: false, why: `Go mulai dari 0, jadi indeks 3 tidak ada di slice tiga elemen.` },
      { text: `0, 1, 2, dan 3 karena ada satu cadangan`, correct: false, why: `Tidak ada indeks cadangan; tiga elemen berhenti di indeks 2.` },
      { text: `1, 2, 3, dan 4 mengikuti aturan array`, correct: false, why: `Itu bukan aturan Go; indeks pertama mulai dari 0, bukan 1.` }
    ]
  },
  {
    q: `Hasil append(angka, 4) sebaiknya diapakan?`,
    options: [
      { text: `Ditangkap balik ke variabel angka tersebut`, correct: true, why: `Append mengembalikan slice, jadi hasilnya harus disimpan kembali.` },
      { text: `Dibiarkan saja, karena slice berubah sendiri`, correct: false, why: `Tanpa ditangkap, slice yang kamu pakai tetap seperti sebelumnya.` },
      { text: `Dibungkus fmt.Println agar slice tercetak`, correct: false, why: `Mencetak hasilnya tidak menyimpan slice baru ke variabelmu.` },
      { text: `Dihapus dengan clear supaya kapasitas lega`, correct: false, why: `Clear bukan cara menyimpan hasil append, dan bisa menghapus isinya.` }
    ]
  },
  {
    q: `Setelah angka := []int{1, 2, 3} lalu angka = append(angka, 4), len(angka) menjadi...`,
    options: [
      { text: `4, karena satu elemen baru sudah masuk`, correct: true, why: `Append menambah satu elemen, jadi panjangnya naik dari 3 ke 4.` },
      { text: `3, karena kapasitas slice tidak bertambah`, correct: false, why: `Panjang menghitung isi, dan isinya sekarang empat elemen.` },
      { text: `5, karena append menambah elemen dan ruang`, correct: false, why: `Ruang tambahan adalah kapasitas, bukan panjang slice-nya.` },
      { text: `0, karena append mengembalikan slice kosong`, correct: false, why: `Append tidak mengosongkan; ia mengembalikan slice berisi empat.` }
    ]
  },
  {
    q: `Apa beda panjang dan kapasitas pada slice?`,
    options: [
      { text: `Panjang itu jumlah elemen, kapasitas itu ruang`, correct: true, why: `Panjang menghitung elemen saat ini, kapasitas ruang yang sudah disiapkan.` },
      { text: `Panjang itu ruang siap, kapasitas itu jumlah isi`, correct: false, why: `Terbalik: panjang soal isi, kapasitas soal ruang yang disiapkan.` },
      { text: `Panjang itu isi slice, kapasitas itu tipe datanya`, correct: false, why: `Tipe data urusan lain; kapasitas tetap soal besarnya ruang.` },
      { text: `Panjang itu ukuran memori, kapasitas itu indeks`, correct: false, why: `Indeks adalah posisi elemen, bukan kapasitas milik slice itu.` }
    ]
  },
  {
    q: `Kenapa array seperti [3]int jarang dipakai langsung?`,
    options: [
      { text: `Panjangnya bagian dari tipe, jadi kaku`, correct: true, why: `Karena panjangnya menempel di tipe, array kurang lentur dibanding slice.` },
      { text: `Isinya tidak bisa dibaca dengan indeks angka`, correct: false, why: `Array justru bisa dibaca dengan indeks, sama seperti slice.` },
      { text: `Array tidak bisa dibuat dengan kurung kurawal`, correct: false, why: `Array bisa diisi dengan kurung kurawal, cuma panjangnya tetap.` },
      { text: `Array lebih lambat daripada map di dalam Go`, correct: false, why: `Alasan array jarang dipakai adalah kaku, bukan soal kecepatan.` }
    ]
  },
  {
    q: `map[string]int{"apel": 3} itu artinya apa?`,
    options: [
      { text: `Map dengan kunci teks dan nilai angka`, correct: true, why: `Kuncinya string berisi apel, nilainya int berisi angka 3.` },
      { text: `Map dengan kunci int dan nilai teks apel`, correct: false, why: `Urutannya kebalikan: kuncinya teks, nilainya angka bulat.` },
      { text: `Slice berisi teks apel dan angka tiga`, correct: false, why: `Slice ditulis dengan [] dan tidak punya pasangan kunci nilai.` },
      { text: `Struct dengan field apel bertipe int`, correct: false, why: `Struct ditulis dengan type dan field bernama, bukan kurung kurawal ini.` }
    ]
  },
  {
    q: `Map stok sudah dibuat, lalu kamu menulis stok["jeruk"] = 1. Apa efeknya?`,
    options: [
      { text: `Kunci jeruk ditambahkan dengan nilai 1`, correct: true, why: `Menulis ke map yang sudah dibuat akan menambah kunci baru berisi nilai itu.` },
      { text: `Map membuat kunci baru tetapi nilainya nol`, correct: false, why: `Nilainya mengikuti yang kamu tulis, di sini angka 1, bukan 0.` },
      { text: `Program panic karena kunci jeruk belum ada`, correct: false, why: `Menulis kunci baru ke map yang siap justru hal yang wajar.` },
      { text: `Map menolak karena kunci harus huruf besar`, correct: false, why: `Kunci map bebas ditulis huruf kecil, tidak ada aturan kapital.` }
    ]
  },
  {
    q: `Pada jumlah, ada := stok["melon"], nilai kedua yaitu ada itu apa?`,
    options: [
      { text: `Tanda apakah kunci melon ada di map`, correct: true, why: `Karena itu namanya comma-ok, nilai kedua menandakan kunci ada atau tidak.` },
      { text: `Isi map untuk kunci melon yang dibaca`, correct: false, why: `Isi map ada di nilai pertama, yaitu variabel jumlah, bukan di sini.` },
      { text: `Jumlah kunci yang ada di dalam map itu`, correct: false, why: `Jumlah kunci dihitung dengan len, bukan dari hasil baca satu kunci.` },
      { text: `Pesan error bila kunci melon tidak ada`, correct: false, why: `Hasilnya cuma true atau false, bukan pesan error apa pun.` }
    ]
  },
  {
    q: `Kenapa tanda ada perlu dipakai saat membaca map?`,
    options: [
      { text: `Supaya tahu kunci tidak ada, bukan isi nol`, correct: true, why: `Tanpa tanda itu, kunci yang tidak ada juga memberi nilai nol yang sama.` },
      { text: `Supaya map tidak panic saat kuncinya dibaca`, correct: false, why: `Membaca map nil pun aman; panic muncul saat menulis ke map nil.` },
      { text: `Supaya urutan kunci di dalam map jadi tetap`, correct: false, why: `Urutan map tidak dijamin, dan tanda ada tidak mengubah itu.` },
      { text: `Supaya kunci yang tidak ada langsung dibuat`, correct: false, why: `Membaca map tidak membuat kunci baru di dalam map itu.` }
    ]
  },
  {
    q: `Kamu menulis var m map[string]int lalu m["a"] = 1. Apa yang terjadi?`,
    options: [
      { text: `Program panic, karena map nil belum dibuat`, correct: true, why: `Menulis ke map nil membuat program panic, jadi map harus dibuat dulu.` },
      { text: `Kunci a masuk dengan nilai satu di dalam map`, correct: false, why: `Itu berhasil cuma kalau map sudah dibuat dengan make atau literal.` },
      { text: `Map otomatis dibuat lalu kunci a ditambahkan`, correct: false, why: `Go tidak membuat map sendiri; map nil tetap nil sampai kamu buat.` },
      { text: `Kompilasi gagal karena map nil tidak boleh`, correct: false, why: `Kodenya lolos kompilasi, dan baru gagal saat dijalankan.` }
    ]
  },
  {
    q: `Bagaimana cara membuat map yang siap diisi?`,
    options: [
      { text: `make(map[string]int) atau map[string]int{}`, correct: true, why: `Halaman ini menyebut make atau literal sebagai cara menyiapkan map.` },
      { text: `var m map[string]int lalu langsung diisi`, correct: false, why: `Cara itu menghasilkan map nil, dan menulisnya membuat panic.` },
      { text: `map[string]int(nil) dengan nilai nil di dalam`, correct: false, why: `Itu tetap map nil, jadi menulis ke dalamnya bikin panic.` },
      { text: `new(map[string]int) supaya map-nya kosong`, correct: false, why: `Hasil new bukan map yang siap diisi, jadi bukan cara yang benar.` }
    ]
  },
  {
    q: `Membaca kunci yang tidak ada dari map nil, aman atau panic?`,
    options: [
      { text: `Aman, hasilnya nilai nol sesuai tipenya`, correct: true, why: `Halaman ini bilang membaca map nil aman dan memberi nilai nol.` },
      { text: `Panic, karena map nil tidak bisa dibaca`, correct: false, why: `Yang membuat panic adalah menulis ke map nil, bukan membacanya.` },
      { text: `Aman, tetapi program berhenti setelah dibaca`, correct: false, why: `Program lanjut seperti biasa; hasilnya cuma nilai nol.` },
      { text: `Panic, karena kuncinya belum ada di map itu`, correct: false, why: `Kunci yang tidak ada cukup menghasilkan nilai nol, tanpa panic.` }
    ]
  },
  {
    q: `Menulis Student{Name: "Budi", Age: 20} berarti apa?`,
    options: [
      { text: `Buat Student lalu isi field Name dan Age`, correct: true, why: `Kurung kurawal itu membuat nilai Student dan mengisi field yang disebut.` },
      { text: `Panggil fungsi Student dengan dua argumen`, correct: false, why: `Student adalah tipe, bukan fungsi, jadi ini bukan pemanggilan fungsi.` },
      { text: `Deklarasikan tipe baru bernama Student`, correct: false, why: `Tipe baru dideklarasikan dengan type Student struct, bukan seperti ini.` },
      { text: `Buat map dengan kunci Name dan Age`, correct: false, why: `Map ditulis dengan tanda kurung siku berisi tipe kuncinya.` }
    ]
  },
  {
    q: `type Student struct { Name string } itu apa?`,
    options: [
      { text: `Tipe baru bernama Student dengan satu field`, correct: true, why: `Baris type membuat tipe baru, dan struct di dalamnya berisi field Name.` },
      { text: `Pemanggilan fungsi yang membuat variabel Student`, correct: false, why: `Ini deklarasi tipe, bukan pemanggilan fungsi yang menghasilkan nilai.` },
      { text: `Import paket Student yang berisi field Name`, correct: false, why: `Import ditulis dengan kata import, dan tidak menyebut field seperti ini.` },
      { text: `Konversi nilai string menjadi tipe Student`, correct: false, why: `Konversi ditulis seperti Student(nilai), bukan dengan kata struct.` }
    ]
  },
  {
    q: `Mengambil field Name dari variabel murid ditulis bagaimana?`,
    options: [
      { text: `murid.Name, memakai titik lalu nama field`, correct: true, why: `Field struct diakses dengan titik, misalnya murid.Name.` },
      { text: `murid[Name], memakai kurung siku seperti map`, correct: false, why: `Kurung siku dipakai untuk indeks slice atau kunci map, bukan field.` },
      { text: `Name(murid), memanggil field sebagai fungsi`, correct: false, why: `Field bukan fungsi, jadi tidak dipanggil dengan tanda kurung.` },
      { text: `Name pada murid, memakai panah pointer`, correct: false, why: `Panah bukan sintaks Go; akses field tetap memakai titik.` }
    ]
  },
  {
    q: `Nama field yang diawali huruf besar punya arti apa?`,
    options: [
      { text: `Bisa dibaca paket lain dan oleh encoder JSON`, correct: true, why: `Huruf besar membuat field terlihat dari paket lain dan ikut di encoder JSON.` },
      { text: `Cuma bisa dibaca dari dalam paket yang sama`, correct: false, why: `Yang terbatas di dalam paket justru field dengan huruf kecil.` },
      { text: `Otomatis menjadi konstanta yang tidak berubah`, correct: false, why: `Huruf besar bukan penanda konstanta; field tetap bisa diisi.` },
      { text: `Menjadi nama kolom wajib di dalam database`, correct: false, why: `Nama kolom database diatur terpisah, bukan oleh huruf besar ini.` }
    ]
  },
  {
    q: `Struct dibandingkan class, apa kata halaman ini?`,
    options: [
      { text: `Struct cuma data, perilakunya ditulis terpisah`, correct: true, why: `Halaman ini bilang struct bukan class, dan method ditulis terpisah.` },
      { text: `Struct punya method sendiri seperti class biasa`, correct: false, why: `Method ditulis terpisah dari struct dan dibahas di halaman lain.` },
      { text: `Struct bisa mewarisi field dari struct lain`, correct: false, why: `Go tidak punya pewarisan, jadi field tidak diwarisi seperti itu.` },
      { text: `Struct dan class sama saja di dalam Go`, correct: false, why: `Halaman ini menegaskan struct bukan class, cuma kelompok data.` }
    ]
  },
  {
    q: `Kamu menyalin slice ke variabel lain lalu mengubah elemennya. Bagaimana salinannya?`,
    options: [
      { text: `Perubahan terlihat, karena array dasarnya sama`, correct: true, why: `Salinan slice berbagi array dasar, jadi perubahan ikut terlihat di salinan.` },
      { text: `Salinan tetap utuh, karena isinya disalin seluruhnya`, correct: false, why: `Yang disalin cuma keterangan slice, bukan seluruh isi array dasarnya.` },
      { text: `Salinan jadi kosong, karena slice asli dikosongkan`, correct: false, why: `Menyalin tidak mengosongkan slice asli maupun isinya.` },
      { text: `Program panic, karena slice tidak boleh disalin`, correct: false, why: `Menyalin slice sah dan sering terjadi; tidak ada panic di situ.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["g4"] = [
  {
    q: `Kata kunci apa yang dipakai Go untuk mengulang?`,
    options: [
      { text: `for, karena while tidak ada di Go`, correct: true, why: `Halaman ini bilang Go cuma punya for, tanpa kata kunci while.` },
      { text: `while, karena itu bentuk paling umum`, correct: false, why: `While dipakai di bahasa lain, tetapi Go tidak menyediakannya.` },
      { text: `loop, karena dipakai untuk semua bahasa`, correct: false, why: `Loop bukan kata kunci Go; kata yang benar adalah for.` },
      { text: `repeat, karena mengulang blok yang sama`, correct: false, why: `Repeat bukan bagian dari Go; pengulangan ditulis dengan for.` }
    ]
  },
  {
    q: `Bentuk for i := 1; i &lt;= 3; i++ punya tiga bagian. Bagian tengahnya apa?`,
    options: [
      { text: `Kondisi penentu perulangan lanjut`, correct: true, why: `Bagian tengah adalah kondisi, di sini i kurang dari sama dengan 3.` },
      { text: `Nilai awal sebelum perulangan dimulai`, correct: false, why: `Nilai awal ada di bagian pertama, yaitu i := 1.` },
      { text: `Langkah yang dijalankan tiap putaran`, correct: false, why: `Langkah ada di bagian terakhir, yaitu i++ di ujung baris.` },
      { text: `Nama variabel yang menyimpan indeks`, correct: false, why: `Nama variabelnya i, dan itu ada di dua bagian, bukan penentu tengah.` }
    ]
  },
  {
    q: `Berapa kali fmt.Println(i) dijalankan pada for i := 0; i &lt; 3; i++?`,
    options: [
      { text: `Tiga kali, nilainya 0, 1, dan 2`, correct: true, why: `Kondisinya kurang dari 3, jadi 0, 1, dan 2 yang dicetak.` },
      { text: `Empat kali, dengan nilai 0 sampai 3`, correct: false, why: `Nilai 3 tidak lolos kondisi kurang dari 3, jadi tidak dicetak.` },
      { text: `Dua kali, dengan nilai 1 dan 2 saja`, correct: false, why: `Perulangan mulai dari 0, jadi 0 juga ikut dicetak sekali.` },
      { text: `Tiga kali, dengan nilai 1, 2, dan 3`, correct: false, why: `Nilainya mulai dari 0, dan angka 3 tidak ikut dicetak.` }
    ]
  },
  {
    q: `Bentuk for i &lt; 10 { i++ } mirip dengan apa di bahasa lain?`,
    options: [
      { text: `while, karena cuma memakai kondisi saja`, correct: true, why: `Bentuk ini cuma punya kondisi, jadi perannya mirip while.` },
      { text: `for klasik, karena ada nilai awal dan langkah`, correct: false, why: `Di sini tidak ada nilai awal dan langkah di dalam kurung for.` },
      { text: `switch, karena memilih satu jalur nilai`, correct: false, why: `Switch memilih jalur berdasarkan nilai, bukan mengulang blok.` },
      { text: `range, karena menelusuri isi wadah data`, correct: false, why: `Range menelusuri slice atau map, dan di sini tidak ada wadah.` }
    ]
  },
  {
    q: `Apa fungsi for { ... } yang ditulis tanpa kondisi?`,
    options: [
      { text: `Berulang terus sampai ada break di dalamnya`, correct: true, why: `Tanpa kondisi, perulangan jalan terus sampai dihentikan break.` },
      { text: `Berulang satu kali lalu berhenti dengan rapi`, correct: false, why: `Tanpa kondisi dan tanpa break, perulangannya tidak berhenti sendiri.` },
      { text: `Tidak berjalan sama sekali karena tanpa kondisi`, correct: false, why: `Justru sebaliknya: tanpa kondisi, blok dijalankan terus menerus.` },
      { text: `Menjalankan blok bila kondisinya bernilai benar`, correct: false, why: `Tidak ada kondisi yang diperiksa pada bentuk for tanpa kondisi.` }
    ]
  },
  {
    q: `Pada slice, for i, nama := range data memberi dua hal apa?`,
    options: [
      { text: `Indeks posisi elemen dan nilai elemen itu`, correct: true, why: `Pada slice, range memberi indeks lebih dulu, lalu nilai elemennya.` },
      { text: `Nilai elemen dan jumlah elemen di slice`, correct: false, why: `Jumlah elemen didapat dari len, bukan dari hasil range.` },
      { text: `Kunci map dan nilai yang tersimpan di sana`, correct: false, why: `Itu hasil range pada map, sedangkan di sini yang ditelusuri slice.` },
      { text: `Panjang slice dan kapasitas yang tersedia`, correct: false, why: `Panjang dan kapasitas bukan hasil range, tetapi hasil len dan cap.` }
    ]
  },
  {
    q: `Pada map, range memberi dua hal apa?`,
    options: [
      { text: `Kunci map dan nilai yang ada di sana`, correct: true, why: `Range pada map memberi kunci dan nilainya, urutannya tidak dijamin.` },
      { text: `Indeks urutan dan nilai sesuai urutan itu`, correct: false, why: `Map tidak punya indeks urutan, dan urutannya tidak dijamin.` },
      { text: `Panjang map dan kapasitas ruangnya`, correct: false, why: `Panjang map didapat dari len, bukan dari hasil range.` },
      { text: `Kunci map dan jumlah seluruh kuncinya`, correct: false, why: `Nilai kedua adalah isi untuk kunci itu, bukan jumlah semua kunci.` }
    ]
  },
  {
    q: `Kalau cuma butuh nilainya saat range, apa yang dipakai untuk indeks?`,
    options: [
      { text: `Garis bawah _, supaya indeks diabaikan`, correct: true, why: `Garis bawah dipakai untuk membuang nilai yang tidak kita pakai.` },
      { text: `Angka nol 0, supaya indeksnya mulai awal`, correct: false, why: `Nol berarti kamu mengambil indeks pertama, bukan mengabaikannya.` },
      { text: `Kata nil, supaya indeks tidak dipakai`, correct: false, why: `nil bukan penanda buang; di Go penandanya adalah garis bawah.` },
      { text: `Kurung kosong (), supaya indeks dilewati`, correct: false, why: `Kurung kosong bukan sintaks Go untuk membuang nilai range.` }
    ]
  },
  {
    q: `Apakah urutan keluaran range pada map bisa diandalkan?`,
    options: [
      { text: `Tidak, urutannya tidak dijamin oleh Go`, correct: true, why: `Halaman ini bilang urutan map tidak dijamin, jadi jangan diharapkan.` },
      { text: `Ya, urutannya mengikuti kunci dari kecil`, correct: false, why: `Go tidak mengurutkan kunci map; urutannya bisa berubah-ubah.` },
      { text: `Ya, urutannya sama dengan urutan penulisan`, correct: false, why: `Urutan penulisan tidak disimpan, jadi tidak bisa jadi patokan.` },
      { text: `Tidak, karena map harus diubah jadi slice dulu`, correct: false, why: `Range tetap bisa dipakai di map; soal urutan tetap tidak dijamin.` }
    ]
  },
  {
    q: `Kenapa switch di Go tidak perlu break di akhir case?`,
    options: [
      { text: `Karena switch berhenti di akhir case`, correct: true, why: `Halaman ini bilang switch Go berhenti sendiri tanpa perlu break.` },
      { text: `Karena break dilarang di dalam switch Go`, correct: false, why: `Break tetap boleh ditulis, cuma tidak dibutuhkan di sini.` },
      { text: `Karena case cuma boleh berisi satu baris`, correct: false, why: `Satu case boleh berisi beberapa baris kode sekaligus.` },
      { text: `Karena switch Go cuma punya satu case`, correct: false, why: `Switch bisa punya banyak case, ditambah default bila perlu.` }
    ]
  },
  {
    q: `Kalau ingin switch lanjut ke case berikutnya, apa yang ditulis?`,
    options: [
      { text: `fallthrough, ditulis jelas di akhir case`, correct: true, why: `Halaman ini bilang fallthrough ditulis eksplisit bila ingin lanjut.` },
      { text: `break, ditulis di akhir case sebelumnya`, correct: false, why: `Break membuat keluar dari switch, bukan lanjut ke case berikutnya.` },
      { text: `continue, ditulis di awal case berikutnya`, correct: false, why: `Continue dipakai di perulangan, bukan untuk lanjut antar case.` },
      { text: `next, ditulis sebagai pengganti case baru`, correct: false, why: `Next bukan kata kunci Go, dan tidak melanjutkan ke case lain.` }
    ]
  },
  {
    q: `Bentuk switch level { case "A1", "A2": ... } artinya apa?`,
    options: [
      { text: `Satu case bisa menangani dua nilai`, correct: true, why: `Beberapa nilai di satu case berarti semuanya masuk blok yang sama.` },
      { text: `Dua case terpisah dengan blok yang berbeda`, correct: false, why: `Di situ cuma ada satu case, dengan dua nilai dipisah koma.` },
      { text: `Case pertama menang dan case kedua dilewati`, correct: false, why: `Tidak ada case kedua di baris itu; keduanya nilai di case sama.` },
      { text: `Nilai A1 dan A2 harus sama supaya cocok`, correct: false, why: `Keduanya berbeda dan justru itu gunanya, agar dua nilai cocok.` }
    ]
  },
  {
    q: `Kalau tidak ada case yang cocok dengan nilainya, blok mana yang dijalankan?`,
    options: [
      { text: `Blok default, yang ditulis paling akhir`, correct: true, why: `Default menangkap nilai yang tidak cocok dengan case mana pun.` },
      { text: `Case pertama, karena dianggap paling dekat`, correct: false, why: `Case pertama cuma jalan kalau nilainya cocok dengan case itu.` },
      { text: `Tidak ada blok yang dijalankan oleh switch`, correct: false, why: `Kalau ada default, blok itu yang dijalankan saat tak ada yang cocok.` },
      { text: `Case terakhir, karena dianggap cadangan`, correct: false, why: `Case terakhir tetap butuh nilai cocok; cadangannya adalah default.` }
    ]
  },
  {
    q: `Apa efek break di dalam perulangan?`,
    options: [
      { text: `Menghentikan perulangan dan keluar dari bloknya`, correct: true, why: `Break langsung menghentikan perulangan, lalu kode sesudahnya lanjut.` },
      { text: `Melewati satu putaran lalu lanjut ke putaran baru`, correct: false, why: `Itu tugas continue, sedangkan break menghentikan perulangannya.` },
      { text: `Menghentikan program seluruhnya saat itu juga`, correct: false, why: `Yang berhenti cuma perulangannya, program tetap jalan.` },
      { text: `Mengulang putaran yang sama dari awal lagi`, correct: false, why: `Break bukan pengulang; ia justru keluar dari perulangan itu.` }
    ]
  },
  {
    q: `Apa efek continue di dalam perulangan?`,
    options: [
      { text: `Melewati putaran ini lalu ke putaran baru`, correct: true, why: `Continue melewati sisa putaran sekarang dan pindah ke putaran berikutnya.` },
      { text: `Menghentikan perulangan sebelum putaran selesai`, correct: false, why: `Yang menghentikan perulangan adalah break, bukan continue.` },
      { text: `Mengulang putaran yang sama tanpa menambah i`, correct: false, why: `Continue tidak mengulang putaran yang sama; ia lanjut ke berikutnya.` },
      { text: `Keluar dari fungsi lalu kembali ke pemanggil`, correct: false, why: `Keluar dari fungsi adalah tugas return, bukan tugas continue.` }
    ]
  },
  {
    q: `Apa yang dilakukan return di dalam if pada sebuah fungsi?`,
    options: [
      { text: `Mengembalikan nilai dan menghentikan fungsi itu`, correct: true, why: `Return memberi nilai kembali lalu menghentikan fungsi saat itu juga.` },
      { text: `Melanjutkan baris berikutnya setelah blok if`, correct: false, why: `Baris setelah return tidak dijalankan karena fungsinya berhenti.` },
      { text: `Menghentikan seluruh program tanpa nilai apa pun`, correct: false, why: `Yang berhenti cuma fungsinya, dan program tetap berjalan lanjut.` },
      { text: `Mengulang fungsi dari baris pertamanya lagi`, correct: false, why: `Return tidak mengulang; fungsi yang memanggil yang menentukan itu.` }
    ]
  },
  {
    q: `Untuk slice tiga elemen, for i := 1; i &lt;= len(xs); i++ bermasalah karena apa?`,
    options: [
      { text: `Indeks terakhir tidak ada, jadi panic`, correct: true, why: `Nilai i bisa mencapai 3, padahal indeks slice cuma sampai 2.` },
      { text: `Perulangan tidak jalan karena mulai dari satu`, correct: false, why: `Mulai dari 1 tetap jalan, cuma indeks 0 yang terlewat.` },
      { text: `Semua elemen dilewati karena kondisi salah`, correct: false, why: `Elemen tetap dibaca; masalahnya justru i melangkah terlalu jauh.` },
      { text: `Panic karena len tidak boleh di dalam for`, correct: false, why: `Len boleh dipakai di kondisi for; yang salah adalah batasnya.` }
    ]
  },
  {
    q: `Bagaimana gaya penulisan if yang dianjurkan di Go?`,
    options: [
      { text: `if x &gt; 0 { tanpa tanda kurung di sekitarnya`, correct: true, why: `Tanda kurung boleh ada, tetapi gaya Go menulisnya tanpa kurung.` },
      { text: `if (x &gt; 0) { dengan tanda kurung seperti C`, correct: false, why: `Bentuk itu sah, tetapi bukan gaya yang dianjurkan di halaman ini.` },
      { text: `if x &gt; 0 then { dengan kata then di tengah`, correct: false, why: `Kata then tidak ada di Go, jadi bentuk ini tidak sah.` },
      { text: `if x &gt; 0 { dengan titik koma setelah kurawal`, correct: false, why: `Go tidak menulis titik koma manual setelah kurung kurawal itu.` }
    ]
  },
  {
    q: `Angka 1 sampai 5 dijumlahkan dengan for i := 1; i &lt;= 5; i++ menghasilkan...`,
    options: [
      { text: `15, karena 1+2+3+4+5 dijumlah semua`, correct: true, why: `Kondisi memakai kurang dari sama dengan, jadi angka 5 ikut dihitung.` },
      { text: `10, karena angka 5 tidak ikut dihitung`, correct: false, why: `Angka 5 ikut karena kondisinya masih benar untuk i sama dengan 5.` },
      { text: `14, karena angka 1 tidak ikut dihitung`, correct: false, why: `Perulangan mulai dari 1, jadi angka 1 ikut terjumlah.` },
      { text: `5, karena perulangan cuma menjumlah akhir`, correct: false, why: `Setiap putaran menambah i ke total, bukan cuma angka terakhir.` }
    ]
  },
  {
    q: `Pada FizzBuzz, kenapa kelipatan 15 diperiksa lebih dulu?`,
    options: [
      { text: `Agar angka 15 tidak tercetak Fizz saja`, correct: true, why: `Kalau 3 diperiksa dulu, 15 tercetak Fizz padahal seharusnya FizzBuzz.` },
      { text: `Agar angka 3 dan 5 tidak ikut diperiksa`, correct: false, why: `Keduanya tetap diperiksa lewat case masing-masing di bawahnya.` },
      { text: `Agar switch bisa berhenti di case pertama`, correct: false, why: `Switch berhenti di case yang cocok, bukan di case pertama.` },
      { text: `Agar urutan angka dari satu tetap rapi`, correct: false, why: `Urutan cetak tidak berubah; yang dijaga adalah isi teksnya.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["01"] = [
  {
    q: `Satu request dari browser melewati lapisan apa saja, berurutan?`,
    options: [
      { text: `Handler, service, repository, lalu database`, correct: true, why: `Itu urutan tetapnya: handler menerima, service memutuskan, repository mengambil, database menyimpan.` },
      { text: `Handler, lalu database, service, lalu repository`, correct: false, why: `Handler tidak boleh melompat langsung ke database; database ada di ujung jalur.` },
      { text: `Service, handler, repository, lalu database`, correct: false, why: `Service dipanggil oleh handler, jadi handler selalu lebih dulu.` },
      { text: `Repository, handler, service, lalu database`, correct: false, why: `Repository berada di bawah service, bukan di depan handler.` }
    ]
  },
  {
    q: `Dalam analogi restoran, service paling pas diumpamakan sebagai apa?`,
    options: [
      { text: `Koki yang tahu aturan dan resep dapur`, correct: true, why: `Service memegang aturan bisnis, mirip koki yang tahu resep dan porsi yang benar.` },
      { text: `Pelayan yang mencatat pesanan pelanggan`, correct: false, why: `Pelayan adalah handler, yang menerima pesanan dari luar.` },
      { text: `Petugas gudang yang mengambil bahan baku`, correct: false, why: `Petugas gudang adalah repository, yang mengambil bahan sesuai permintaan.` },
      { text: `Pelanggan yang datang dan memesan menu`, correct: false, why: `Pelanggan adalah request yang masuk, bukan bagian dari kode server.` }
    ]
  },
  {
    q: `Dalam analogi restoran, repository itu mirip siapa?`,
    options: [
      { text: `Petugas gudang yang mengambil bahan`, correct: true, why: `Repository yang mengambil data dari database, seperti petugas yang masuk gudang.` },
      { text: `Koki yang mengatur menu dan porsi harian`, correct: false, why: `Itu pekerjaan service, yang memutuskan aturan dan porsi.` },
      { text: `Pelayan yang mengantar pesanan ke meja`, correct: false, why: `Itu handler, yang menyampaikan hasil kembali ke browser.` },
      { text: `Kasir yang menghitung total pembayaran`, correct: false, why: `Kasir tidak ada dalam peta lapisan ini; alurnya handler sampai database.` }
    ]
  },
  {
    q: `Service sudah mengembalikan error domain. Siapa yang memilih status HTTP-nya?`,
    options: [
      { text: `Handler, lewat pemetaan error domain`, correct: true, why: `Handler yang memetakan error domain menjadi status seperti 404, 409, atau 422.` },
      { text: `Repository, setelah query SQL selesai`, correct: false, why: `Repository tidak tahu HTTP; ia hanya menerjemahkan error driver.` },
      { text: `Service, tepat saat validasi gagal`, correct: false, why: `Service mengembalikan error domain, bukan kode status HTTP.` },
      { text: `Database, lewat constraint tabel`, correct: false, why: `Database menjaga aturan data, bukan menyusun status HTTP.` }
    ]
  },
  {
    q: `Kenapa handler sebaiknya tidak menulis query SQL sendiri?`,
    options: [
      { text: `Agar tipe database tidak bocor ke lapisan HTTP`, correct: true, why: `Dengan begitu pemetaan data tetap terpusat dan handler mudah diuji tanpa database.` },
      { text: `Agar handler bisa menampilkan halaman lebih cepat`, correct: false, why: `Kecepatan bukan alasannya; tujuannya memisahkan tanggung jawab lapisan.` },
      { text: `Agar service tidak perlu memanggil repository`, correct: false, why: `Service tetap memanggil repository; handler tidak menggantikan keduanya.` },
      { text: `Agar database tidak menyimpan data ganda`, correct: false, why: `Data ganda dicegah lewat constraint di database, bukan dengan memindah SQL.` }
    ]
  },
  {
    q: `Bolehkah service mengimpor paket Echo?`,
    options: [
      { text: `Tidak, service harus bisa dipakai tanpa HTTP`, correct: true, why: `Service menerima tipe Input, jadi bisa dipanggil dari tes atau CLI tanpa Echo.` },
      { text: `Boleh, asal dipanggil dari dalam handler`, correct: false, why: `Kalau service butuh Echo, ia jadi terikat HTTP dan tidak bisa dipakai ulang.` },
      { text: `Boleh, karena Echo sudah terpasang di modul ini`, correct: false, why: `Tersedianya dependensi bukan alasan untuk memakainya di lapisan yang salah.` },
      { text: `Tidak, karena Echo belum ada di repo ini`, correct: false, why: `Echo memang dipakai di repo, tetapi bukan di lapisan service.` }
    ]
  },
  {
    q: `Tugas repository di alur ini apa?`,
    options: [
      { text: `Memanggil query sqlc dan memetakan tipe data`, correct: true, why: `Repository menerjemahkan tipe database ke tipe modul dan error driver ke error domain.` },
      { text: `Menyusun pesan error yang ramah untuk pengguna`, correct: false, why: `Pesan ramah disusun handler dan template, bukan di repository.` },
      { text: `Memilih status HTTP dan template halaman`, correct: false, why: `Itu tugas handler, yang memang satu-satunya tahu HTTP.` },
      { text: `Menjaga aturan bisnis dan validasi input`, correct: false, why: `Aturan bisnis dan validasi tinggal di service.` }
    ]
  },
  {
    q: `Di file mana koneksi database dibuka dan server dijalankan?`,
    options: [
      { text: `cmd/server/main.go`, correct: true, why: `Itu titik masuk: koneksi dibuka, service dirakit, lalu rute didaftarkan.` },
      { text: `internal/router/router.go`, correct: false, why: `File itu hanya merakit rute, bukan membuka koneksi atau menjalankan server.` },
      { text: `internal/web/auth.go`, correct: false, why: `File itu berisi middleware auth, bukan titik masuk aplikasi.` },
      { text: `internal/course/handler.go`, correct: false, why: `File itu berisi handler satu modul, bukan titik masuk aplikasi.` }
    ]
  },
  {
    q: `Apa isi internal/router/router.go?`,
    options: [
      { text: `Merakit rute, tanpa logika bisnis`, correct: true, why: `Router hanya menyusun grup dan memanggil Register, tanpa aturan bisnis.` },
      { text: `Menulis query SQL untuk setiap fitur`, correct: false, why: `Query SQL ada di repository dan folder queries, bukan di router.` },
      { text: `Menyimpan aturan validasi tiap form`, correct: false, why: `Aturan validasi tinggal di service tiap modul.` },
      { text: `Merender template HTML jadi halaman`, correct: false, why: `Render dilakukan mesin template yang dipanggil handler.` }
    ]
  },
  {
    q: `Pada baris e.Group("/admin", d.AdminAuth, web.NoStore()), apa arti g?`,
    options: [
      { text: `Grup rute /admin dengan middleware bersama`, correct: true, why: `Semua rute di dalam g otomatis memakai middleware auth dan NoStore.` },
      { text: `Satu instance koneksi database PostgreSQL baru`, correct: false, why: `Koneksi database dipegang pool di main, bukan oleh grup rute.` },
      { text: `Nama paket yang menangani semua error`, correct: false, why: `Penanganan error ada di paket web, bukan pada variabel g.` },
      { text: `Variabel global berisi daftar service`, correct: false, why: `g adalah grup rute Echo, bukan wadah daftar service.` }
    ]
  },
  {
    q: `Apa fungsi web.NoStore() di grup rute admin?`,
    options: [
      { text: `Mencegah halaman admin disimpan cache`, correct: true, why: `Halaman admin tidak disimpan cache agar isinya tidak basi atau terbaca pengguna lain.` },
      { text: `Memeriksa apakah pengguna sudah login sebagai admin`, correct: false, why: `Pemeriksaan login dilakukan middleware auth, bukan NoStore.` },
      { text: `Menghapus data lama dari tabel course admin`, correct: false, why: `Middleware tidak menghapus data; ia hanya mengatur respons HTTP.` },
      { text: `Menambahkan token CSRF ke setiap form`, correct: false, why: `Token CSRF disiapkan web.BuildPage saat halaman dirender.` }
    ]
  },
  {
    q: `Apa maksud pemanggilan d.Course.Register(g)?`,
    options: [
      { text: `Modul course mendaftarkan rutenya sendiri`, correct: true, why: `Register menyerahkan pendaftaran rute ke modul course, bukan ditulis di router.` },
      { text: `Router menulis ulang seluruh handler course`, correct: false, why: `Router tidak menulis handler; handler tetap tinggal di paket course.` },
      { text: `Grup /admin langsung dihapus dari Echo`, correct: false, why: `Grup justru dipakai sebagai tempat menempelkan rute course.` },
      { text: `Middleware admin diganti dengan yang baru`, correct: false, why: `Middleware tidak diganti; grup sudah membawa middleware saat dibuat.` }
    ]
  },
  {
    q: `Kalau kamu melihat h.svc.List(...), apa arti h.svc?`,
    options: [
      { text: `Field svc milik receiver handler h`, correct: true, why: `Titik berarti milik: svc adalah field pada struct Handler yang sedang dipakai.` },
      { text: `Nama paket svc yang diimpor handler`, correct: false, why: `svc bukan paket, melainkan field berisi pointer ke Service.` },
      { text: `Variabel global berisi daftar service`, correct: false, why: `svc dipegang per handler, bukan variabel global.` },
      { text: `Method svc pada tipe handler baru`, correct: false, why: `Yang dipanggil adalah svc.List, jadi svc adalah field, bukan method.` }
    ]
  },
  {
    q: `Dari mana asal ctx yang diteruskan ke service dan repository?`,
    options: [
      { text: `Dari c.Request().Context() di handler`, correct: true, why: `Context request dibawa dari handler agar pembatalan browser ikut menghentikan pekerjaan.` },
      { text: `Dari context.Background() saat start`, correct: false, why: `Context itu tidak terhubung ke request, jadi tidak ikut batal.` },
      { text: `Dari field ctx di dalam struct Service`, correct: false, why: `Service tidak menyimpan context; ia menerimanya sebagai parameter.` },
      { text: `Dari pool database PostgreSQL`, correct: false, why: `Pool hanya menyediakan koneksi, bukan context request.` }
    ]
  },
  {
    q: `Pada repository, r.q merujuk ke apa?`,
    options: [
      { text: `Field q berisi *db.Queries hasil sqlc`, correct: true, why: `q adalah field pada repository yang membungkus kumpulan query hasil sqlc.` },
      { text: `Variabel global berisi daftar query SQL`, correct: false, why: `q menempel pada struct repository, bukan variabel global.` },
      { text: `Method q pada struct Handler`, correct: false, why: `Handler tidak punya field q; yang punya adalah repository.` },
      { text: `Nama paket db yang diimpor`, correct: false, why: `db adalah paket hasil generate, sedangkan q adalah nama field.` }
    ]
  },
  {
    q: `Apa yang dilakukan database.NewPool(ctx, cfg.DatabaseURL)?`,
    options: [
      { text: `Membuka kumpulan koneksi ke PostgreSQL`, correct: true, why: `NewPool membuat pool koneksi yang nanti dipakai query hasil sqlc.` },
      { text: `Menjalankan migrasi tabel Goose`, correct: false, why: `Migrasi ada di folder migrations dan dijalankan terpisah.` },
      { text: `Membuat folder generated/db secara otomatis`, correct: false, why: `Folder itu diisi kode hasil generate sqlc, bukan oleh pool.` },
      { text: `Merakit dan mendaftarkan rute admin`, correct: false, why: `Pendaftaran rute dikerjakan router, bukan fungsi pool.` }
    ]
  },
  {
    q: `Apa isi folder queries/?`,
    options: [
      { text: `SQL sumber yang nanti dibaca sqlc`, correct: true, why: `sqlc membaca file SQL di queries lalu menghasilkan kode Go di generated/db.` },
      { text: `Kode Go hasil generate sqlc`, correct: false, why: `Kode hasil generate ada di generated/db.` },
      { text: `Skema database versi Goose`, correct: false, why: `Skema versi Goose disimpan di folder migrations.` },
      { text: `Tes integrasi dengan PostgreSQL asli`, correct: false, why: `Tes seperti itu ada di tests/integration.` }
    ]
  },
  {
    q: `Kenapa kode di generated/db/ tidak boleh diedit tangan?`,
    options: [
      { text: `Karena file itu dibuat ulang oleh sqlc`, correct: true, why: `Setiap kali sqlc dijalankan, file itu ditimpa, jadi editan tangan akan hilang.` },
      { text: `Karena file itu berisi data rahasia`, correct: false, why: `Isinya kode query, bukan data rahasia; alasannya soal regenerasi.` },
      { text: `Karena file itu masih tahap percobaan`, correct: false, why: `Kode itu dipakai produksi, hanya saja dihasilkan otomatis.` },
      { text: `Karena file itu dipakai khusus untuk tes`, correct: false, why: `File itu dipakai aplikasi sehari-hari, bukan khusus tes.` }
    ]
  },
  {
    q: `Saat ada bug di sebuah fitur, dari file mana kamu mulai melacak?`,
    options: [
      { text: `Dari handler, lalu ikuti panggilan ke bawah`, correct: true, why: `Handler adalah pintu masuk fitur, jadi dari sana kamu bisa menuruni service lalu repository.` },
      { text: `Dari tabel database, lalu naik ke template HTML`, correct: false, why: `Cara itu memutar arah alur dan membuat jejak request sulit diikuti.` },
      { text: `Dari folder migrations, lalu ke router`, correct: false, why: `Migrations hanya soal skema, tidak menunjukkan alur satu fitur.` },
      { text: `Dari file main.go di cmd/server`, correct: false, why: `main.go merakit dependensi, bukan menangani logika satu fitur.` }
    ]
  },
  {
    q: `Hasil akhir satu request normal dikembalikan ke browser sebagai apa?`,
    options: [
      { text: `HTML hasil render template`, correct: true, why: `Alur ini mengembalikan HTML, kecuali rute khusus seperti /health.` },
      { text: `JSON yang dikirim handler langsung`, correct: false, why: `JSON hanya untuk rute khusus, bukan hasil normal halaman.` },
      { text: `Data biner dari database`, correct: false, why: `Data mentah tidak dikirim langsung; ia diolah lalu dirender.` },
      { text: `Query SQL yang sudah jadi`, correct: false, why: `Query SQL tetap di server dan tidak pernah dikirim ke browser.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["02"] = [
  {
    q: `Lapisan mana yang boleh tahu soal HTTP?`,
    options: [
      { text: `Handler, satu-satunya yang tahu HTTP`, correct: true, why: `Handler membaca request dan memilih respons; lapisan lain tidak tahu HTTP.` },
      { text: `Service, karena dia mengatur aturan`, correct: false, why: `Service justru harus bisa dipakai tanpa HTTP, misalnya dari tes.` },
      { text: `Repository, karena dia memanggil query SQL`, correct: false, why: `Repository hanya tahu query dan tipe database, bukan HTTP.` },
      { text: `Database, karena dia menyimpan data`, correct: false, why: `Database menjaga aturan data lewat constraint, tanpa tahu request.` }
    ]
  },
  {
    q: `Pada contoh Halo, apa hasil dari c.Request().URL.Query().Get("nama")?`,
    options: [
      { text: `Nilai query string nama, misal Budi`, correct: true, why: `Query string seperti ?nama=Budi dibaca dari URL dan hasilnya "Budi".` },
      { text: `Isi form body yang dikirim browser`, correct: false, why: `Isi body form dibaca lewat jalur lain, bukan URL.Query().` },
      { text: `Bagian path setelah tanda garis miring`, correct: false, why: `Path dibaca dari URL.Path, bukan dari Query().Get.` },
      { text: `Nilai header HX-Request dari HTMX`, correct: false, why: `Header dibaca lewat Request().Header, bukan query string.` }
    ]
  },
  {
    q: `c.Request() mengembalikan tipe apa?`,
    options: [
      { text: `*http.Request bawaan Go`, correct: true, why: `Echo membungkus request bawaan Go, dan c.Request() mengembalikannya.` },
      { text: `*echo.Context milik framework`, correct: false, why: `echo.Context justru parameter handler, bukan hasil c.Request().` },
      { text: `string berisi isi body form`, correct: false, why: `Body perlu dibaca terpisah; hasilnya bukan string langsung.` },
      { text: `error hasil pembacaan request`, correct: false, why: `Pembacaan request tidak mengembalikan error di titik ini.` }
    ]
  },
  {
    q: `Apa arti return nil di akhir sebuah handler?`,
    options: [
      { text: `Tidak ada error, respons sudah selesai`, correct: true, why: `Echo menganggap nil berarti handler selesai tanpa error.` },
      { text: `Handler selesai tanpa mengirim respons apa pun`, correct: false, why: `Respons sudah ditulis sebelumnya, misalnya lewat c.Render atau Fprintln.` },
      { text: `Handler gagal dan harus diulang lagi`, correct: false, why: `Kegagalan dikembalikan sebagai error, bukan sebagai nil.` },
      { text: `Echo akan memilih status error 500`, correct: false, why: `500 dipakai untuk error tak terduga, bukan untuk nilai nil.` }
    ]
  },
  {
    q: `Tanda tangan handler di Echo v5 bentuknya seperti apa?`,
    options: [
      { text: `Terima *echo.Context, kembalikan error`, correct: true, why: `Di Echo v5 context-nya pointer, dan handler mengembalikan error untuk diurus pusat.` },
      { text: `Terima nilai http.Request, kembalikan string`, correct: false, why: `Handler Echo tidak memakai http.Request langsung sebagai parameter.` },
      { text: `Terima dua string, kembalikan bool`, correct: false, why: `Pola itu bukan tanda tangan handler Echo, dan tidak membawa request.` },
      { text: `Tanpa parameter, tanpa nilai balik`, correct: false, why: `Handler butuh context untuk membaca request dan mengembalikan error.` }
    ]
  },
  {
    q: `Apa arti g.GET("/course", h.Index)?`,
    options: [
      { text: `Menghubungkan method GET dan path ke handler`, correct: true, why: `Baris itu memasang pasangan method dan path pada method Index.` },
      { text: `Menjalankan handler Index tepat saat server start`, correct: false, why: `Handler baru jalan ketika ada request ke path itu, bukan saat start.` },
      { text: `Mengambil data course dari database`, correct: false, why: `Pendaftaran rute tidak menyentuh database sama sekali.` },
      { text: `Mendaftarkan template course ke render`, correct: false, why: `Template didaftarkan di mesin render, bukan di tabel rute.` }
    ]
  },
  {
    q: `Pada rute /course/:id/hapus, apa arti :id?`,
    options: [
      { text: `Bagian path yang nilainya berubah`, correct: true, why: `:id menampung nilai berubah, misalnya 3 pada /course/3/hapus.` },
      { text: `Nama parameter query string yang dikirim`, correct: false, why: `Query string berada setelah tanda tanya, bukan di dalam path.` },
      { text: `Nama field form yang wajib diisi`, correct: false, why: `Field form dikirim lewat body, bukan lewat potongan path.` },
      { text: `Header khusus yang dikirim HTMX`, correct: false, why: `Header HTMX bernama HX-Request dan tidak ditulis di path.` }
    ]
  },
  {
    q: `Struct Handler di repo isinya apa?`,
    options: [
      { text: `Satu field svc bertipe *Service`, correct: true, why: `Handler kecil saja: ia hanya membawa service yang akan dipanggil.` },
      { text: `Dua field berisi koneksi database`, correct: false, why: `Koneksi database dipegang repository, bukan handler.` },
      { text: `Daftar rute yang sudah didaftarkan`, correct: false, why: `Rute didaftarkan di router, bukan disimpan di struct handler.` },
      { text: `Token CSRF dan data admin login`, correct: false, why: `Data halaman itu disiapkan web.BuildPage saat render.` }
    ]
  },
  {
    q: `Apa hasil pemanggilan NewHandler(svc)?`,
    options: [
      { text: `*Handler siap pakai berisi service`, correct: true, why: `NewHandler cuma merakit struct dengan field svc terisi.` },
      { text: `Rute baru yang langsung aktif`, correct: false, why: `Rute didaftarkan lewat Register, bukan lewat NewHandler.` },
      { text: `Service baru tanpa repository`, correct: false, why: `Service yang dioper sudah jadi; NewHandler tidak membuat service.` },
      { text: `Koneksi database yang sudah terbuka`, correct: false, why: `Koneksi database dibuka di main lewat pool.` }
    ]
  },
  {
    q: `Field svc ditulis huruf kecil. Apa akibatnya?`,
    options: [
      { text: `Bisa diakses dari paket course saja`, correct: true, why: `Huruf awal kecil membuat field hanya terlihat di dalam paketnya sendiri.` },
      { text: `Bisa diakses dari semua paket lain`, correct: false, why: `Untuk itu namanya perlu huruf besar di awal.` },
      { text: `Tidak bisa diakses dari mana pun`, correct: false, why: `Paket yang sama tetap bisa mengakses field itu seperti biasa.` },
      { text: `Menjadi variabel global di paket main`, correct: false, why: `Field tetap milik struct; huruf kecil tidak mengubahnya jadi global.` }
    ]
  },
  {
    q: `Kenapa handler meneruskan c.Request().Context() ke service?`,
    options: [
      { text: `Agar pekerjaan database berhenti saat request batal`, correct: true, why: `Context membawa sinyal batal dari browser sampai ke query database.` },
      { text: `Agar template halaman bisa membaca data admin yang login`, correct: false, why: `Data admin login ditambahkan web.BuildPage, bukan lewat context request.` },
      { text: `Agar Echo memilih status HTTP secara otomatis`, correct: false, why: `Status dipilih handler lewat web.StatusFromError, bukan oleh context.` },
      { text: `Agar CSRF token dibuat ulang di tiap request`, correct: false, why: `Token CSRF urusan form dan middleware, bukan alasan mengoper context.` }
    ]
  },
  {
    q: `Error dari service sebaiknya diapakan di handler?`,
    options: [
      { text: `Dikembalikan agar diurus penangan error pusat`, correct: true, why: `Penangan error pusat di internal/web/error.go yang memilih status dan pesan.` },
      { text: `Ditulis manual ke response sebagai teks biasa saja`, correct: false, why: `Menulis error sendiri membuat status dan pesan tidak konsisten.` },
      { text: `Diabaikan karena tidak terlalu penting`, correct: false, why: `Mengabaikan error bisa menampilkan halaman sukses padahal gagal.` },
      { text: `Diubah menjadi log lalu return nil`, correct: false, why: `Return nil membuat Echo mengira semuanya berjalan normal.` }
    ]
  },
  {
    q: `web.BuildPage menambahkan apa ke data halaman?`,
    options: [
      { text: `Token CSRF, admin login, dan flash`, correct: true, why: `Ketiganya kebutuhan hampir semua halaman, jadi disiapkan di satu tempat.` },
      { text: `Daftar rute beserta middleware yang aktif`, correct: false, why: `Daftar rute urusan router, bukan data yang dirender ke halaman.` },
      { text: `Koneksi database dan pool query`, correct: false, why: `Koneksi database tidak pernah dikirim ke template.` },
      { text: `Status HTTP dan isi header respons`, correct: false, why: `Status dioper terpisah ke c.Render, bukan bagian data halaman.` }
    ]
  },
  {
    q: `Apa tugas inputFrom(c) di handler?`,
    options: [
      { text: `Mengubah form HTTP menjadi tipe Input service`, correct: true, why: `Service menerima Input bersih, jadi tidak pernah melihat echo.Context.` },
      { text: `Mengambil data course langsung dari tabel database`, correct: false, why: `Pengambilan data adalah tugas service dan repository.` },
      { text: `Menulis ulang template form supaya rapi`, correct: false, why: `Tampilan form diurus template, bukan fungsi pengubah input.` },
      { text: `Memilih status HTTP untuk respons gagal`, correct: false, why: `Pemilihan status dilakukan web.StatusFromError.` }
    ]
  },
  {
    q: `Apa fungsi web.StatusFromError(err)?`,
    options: [
      { text: `Memilih status HTTP sesuai error domain`, correct: true, why: `Fungsi itu memetakan error domain ke status seperti 404, 409, atau 422.` },
      { text: `Menulis pesan error ke dalam berkas log server`, correct: false, why: `Pencatatan log terpisah dari pemetaan status.` },
      { text: `Mengubah error menjadi baris SQL baru`, correct: false, why: `Fungsi ini tidak menyentuh SQL sama sekali.` },
      { text: `Menampilkan pesan error di template`, correct: false, why: `Pesan per field dipindah ke form oleh web.FormFromValidation.` }
    ]
  },
  {
    q: `apperr.ErrNotFound dipetakan ke status apa?`,
    options: [
      { text: `404, data yang diminta tidak ada`, correct: true, why: `Data yang tidak ditemukan dijawab dengan 404 Not Found.` },
      { text: `409, data bertabrakan dengan yang lain`, correct: false, why: `409 untuk konflik data, bukan untuk data yang tidak ada.` },
      { text: `422, input tidak memenuhi aturan`, correct: false, why: `422 untuk input yang bentuknya sah tapi gagal validasi.` },
      { text: `500, ada kesalahan tak terduga`, correct: false, why: `500 untuk error di luar error domain yang sudah dikenal.` }
    ]
  },
  {
    q: `apperr.ErrConflict dipetakan ke status apa?`,
    options: [
      { text: `409, data bertabrakan dan batal disimpan`, correct: true, why: `Konflik dengan data lain dijawab 409 tanpa mengubah data.` },
      { text: `404, data yang kamu minta memang tidak ada`, correct: false, why: `404 untuk data yang tidak ditemukan, bukan untuk bentrok.` },
      { text: `422, input tidak memenuhi aturan`, correct: false, why: `422 untuk input yang gagal aturan validasi, bukan bentrok data.` },
      { text: `303, halaman dialihkan ke alamat lain`, correct: false, why: `303 untuk redirect setelah aksi sukses, bukan untuk konflik.` }
    ]
  },
  {
    q: `apperr.ErrValidation dipetakan ke status apa?`,
    options: [
      { text: `422, input tidak memenuhi aturan`, correct: true, why: `Bentuk request sah tetapi nilainya salah, jadi 422 Unprocessable Entity.` },
      { text: `404, data yang diminta tidak ada`, correct: false, why: `Tidak ada data yang dicari di sini; masalahnya nilai input.` },
      { text: `409, data bertabrakan dengan yang lain`, correct: false, why: `409 untuk bentrok data, bukan untuk isian form yang salah.` },
      { text: `500, server mengalami kesalahan`, correct: false, why: `Salah isi form adalah kesalahan pengguna, bukan kegagalan server.` }
    ]
  },
  {
    q: `Kalau error bukan salah satu error domain, status apa yang dipakai?`,
    options: [
      { text: `500, detail masuk ke log server`, correct: true, why: `Error tak terduga dijawab 500 dan detailnya hanya untuk log.` },
      { text: `404, karena data tidak ditemukan`, correct: false, why: `404 hanya untuk data yang memang tidak ada.` },
      { text: `422, karena input dianggap salah`, correct: false, why: `422 khusus untuk input yang gagal validasi.` },
      { text: `303, karena halaman dialihkan`, correct: false, why: `303 untuk redirect sukses, bukan untuk kegagalan.` }
    ]
  },
  {
    q: `Kenapa perubahan data sebaiknya lewat POST, bukan GET?`,
    options: [
      { text: `Agar tautan atau prefetch tidak memicu ubah data`, correct: true, why: `Request GET bisa terpicu tautan atau prefetch browser, jadi tidak aman untuk mengubah data.` },
      { text: `Agar browser bisa menyimpan halaman admin di cache`, correct: false, why: `Cache justru dicegah lewat web.NoStore, bukan alasan memakai POST.` },
      { text: `Agar template bisa dirender lebih cepat`, correct: false, why: `Kecepatan render tidak ditentukan oleh method HTTP.` },
      { text: `Agar CSRF token tidak perlu dikirim`, correct: false, why: `Form POST justru wajib membawa token CSRF.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["03"] = [
  {
    q: `Pertanyaan utama yang dijawab service itu apa?`,
    options: [
      { text: `Apakah operasi ini boleh dijalankan`, correct: true, why: `Service memutuskan boleh atau tidaknya sebuah operasi, sesuai aturan bisnis.` },
      { text: `Bagaimana bentuk HTML halaman yang tampil`, correct: false, why: `Bentuk halaman diurus template dan handler, bukan service.` },
      { text: `Query SQL apa yang perlu ditulis`, correct: false, why: `SQL ditulis di queries dan repository, bukan di service.` },
      { text: `Status HTTP apa yang harus dipilih`, correct: false, why: `Status HTTP dipilih handler dari error domain yang dikembalikan service.` }
    ]
  },
  {
    q: `Service menyimpan repository dalam bentuk apa?`,
    options: [
      { text: `Interface Repository, bukan koneksi DB`, correct: true, why: `Service hanya butuh perilaku repository, jadi cukup interface.` },
      { text: `Struct PostgresRepository konkret`, correct: false, why: `Kalau tipe konkret yang dipakai, fake repository di tes jadi sulit dipasang.` },
      { text: `Koneksi database PostgreSQL yang sudah dibuka`, correct: false, why: `Koneksi database dipegang repository, bukan service.` },
      { text: `Pointer ke echo.Context milik handler`, correct: false, why: `Service tidak boleh bergantung pada HTTP sama sekali.` }
    ]
  },
  {
    q: `Kenapa service bergantung pada interface, bukan tipe PostgresRepository?`,
    options: [
      { text: `Agar bisa diganti fake saat dites`, correct: true, why: `Di tes cukup struct palsu di memori; di produksi repository PostgreSQL.` },
      { text: `Agar service bisa menulis SQL sendiri`, correct: false, why: `Service tetap tidak menulis SQL; SQL ada di repository.` },
      { text: `Agar Echo bisa memanggil service langsung`, correct: false, why: `Service tidak perlu dikenal Echo; handler yang memanggilnya.` },
      { text: `Agar template lebih cepat dirender`, correct: false, why: `Pilihan tipe repository tidak berpengaruh ke kecepatan render.` }
    ]
  },
  {
    q: `NewService(repo Repository) menerima argumen apa?`,
    options: [
      { text: `Apa pun yang memenuhi method Repository`, correct: true, why: `Tidak perlu kata kunci implements; cukup method-nya cocok.` },
      { text: `Struct PostgresRepository yang asli tanpa fake`, correct: false, why: `Fake repository justru boleh masuk asal method-nya cocok.` },
      { text: `Koneksi database dan instance Echo`, correct: false, why: `Keduanya tidak dibutuhkan service; cukup repository.` },
      { text: `Daftar rute yang sudah terdaftar`, correct: false, why: `Rute urusan router, tidak berhubungan dengan service.` }
    ]
  },
  {
    q: `Apakah service perlu menulis kata kunci implements?`,
    options: [
      { text: `Tidak, cukup punya method yang cocok`, correct: true, why: `Go memenuhi interface secara implisit, jadi tidak ada kata kunci implements.` },
      { text: `Ya, ditulis sebelum nama struct Service`, correct: false, why: `Pola itu milik bahasa lain; Go tidak mengenal deklarasi seperti itu.` },
      { text: `Ya, di dalam fungsi NewService`, correct: false, why: `NewService hanya merakit struct, tanpa deklarasi interface.` },
      { text: `Ya, di setiap file service baru`, correct: false, why: `Kecocokan method sudah cukup, tanpa perlu deklarasi tambahan.` }
    ]
  },
  {
    q: `Urutan kerja method Create di service itu bagaimana?`,
    options: [
      { text: `Normalisasi, lalu validasi, lalu simpan`, correct: true, why: `Input dirapikan dulu, dinilai, dan baru disimpan kalau lolos.` },
      { text: `Validasi dulu, lalu normalisasi, lalu simpan`, correct: false, why: `Kalau validasi lebih dulu, spasi berlebih bisa membuat hasil salah.` },
      { text: `Simpan dulu, validasi kemudian`, correct: false, why: `Data tidak boleh masuk database sebelum lolos aturan.` },
      { text: `Normalisasi, simpan, lalu validasi`, correct: false, why: `Validasi harus selesai sebelum penyimpanan dipanggil.` }
    ]
  },
  {
    q: `Apa yang dilakukan normalize terhadap field teks?`,
    options: [
      { text: `Memangkas spasi di awal dan akhir`, correct: true, why: `strings.TrimSpace dipakai agar input bersih sebelum dinilai.` },
      { text: `Mengubah semua huruf jadi kapital`, correct: false, why: `Normalisasi di sini tidak mengubah besar kecil huruf.` },
      { text: `Menambahkan tanda kutip di tiap field`, correct: false, why: `Tanda kutip urusan SQL, bukan bagian normalisasi input.` },
      { text: `Mengosongkan semua field masukan`, correct: false, why: `Hanya field exam_body yang dikosongkan, dan itu pun hanya untuk tipe regular.` }
    ]
  },
  {
    q: `Kalau tipe course adalah regular, apa yang dilakukan normalize?`,
    options: [
      { text: `Mengosongkan ExamBody sebelum validasi`, correct: true, why: `Kelas regular tidak punya exam body, jadi field itu dibersihkan lebih dulu.` },
      { text: `Mengosongkan seluruh field lain sekaligus juga`, correct: false, why: `Field lain seperti title dan level tetap dipertahankan.` },
      { text: `Mengubah tipe course menjadi exam_prep`, correct: false, why: `Tipe tidak diubah; yang dibersihkan adalah exam body-nya.` },
      { text: `Menghapus course dari database`, correct: false, why: `Normalisasi hanya merapikan input di memori, tanpa menyentuh database.` }
    ]
  },
  {
    q: `Validasi menilai data yang mana?`,
    options: [
      { text: `Hasil normalisasi, bukan input mentah`, correct: true, why: `Aturan dinilai setelah input dirapikan, supaya hasilnya tidak menyesatkan.` },
      { text: `Input mentah yang baru datang dari form HTML`, correct: false, why: `Input mentah masih mengandung spasi berlebih yang bikin aturan salah.` },
      { text: `Data yang sudah tersimpan di database`, correct: false, why: `Validasi berjalan sebelum data disimpan, jadi belum ada di database.` },
      { text: `Query SQL yang dibuat repository`, correct: false, why: `Query SQL tidak pernah masuk ke proses validasi.` }
    ]
  },
  {
    q: `Kenapa validasi mengumpulkan semua pesan dulu?`,
    options: [
      { text: `Agar pengguna melihat semua error sekaligus`, correct: true, why: `Satu ValidationError berisi semua field yang salah, jadi pengguna tidak memperbaiki satu per satu.` },
      { text: `Agar semua pesan error bisa dicatat ke berkas log`, correct: false, why: `Pencatatan log bukan alasan pengumpulan; tujuannya pengalaman pengguna.` },
      { text: `Agar query SQL dijalankan satu kali`, correct: false, why: `Jumlah query tidak berkaitan dengan cara mengumpulkan pesan.` },
      { text: `Agar template tidak perlu diubah`, correct: false, why: `Template tetap menampilkan pesan per field seperti biasa.` }
    ]
  },
  {
    q: `Apa isi field Fields di ValidationError?`,
    options: [
      { text: `Map dari nama field ke pesan error`, correct: true, why: `Isinya pasangan nama field dan pesan, misalnya level dan title.` },
      { text: `Daftar status HTTP yang mungkin dipakai`, correct: false, why: `Status HTTP urusan handler, bukan isi ValidationError.` },
      { text: `Slice berisi query SQL yang gagal`, correct: false, why: `ValidationError lahir dari validasi, bukan dari query yang gagal.` },
      { text: `Struct berisi koneksi database`, correct: false, why: `Koneksi database tidak pernah dibawa oleh error validasi.` }
    ]
  },
  {
    q: `Kunci map Fields seperti "level" cocok dengan apa di HTML?`,
    options: [
      { text: `Atribut name="level" pada input form`, correct: true, why: `Karena cocok dengan name, pesan error bisa ditempel tepat di bawah input itu.` },
      { text: `Nilai atribut id pada elemen pembungkus`, correct: false, why: `Pemetaan memakai name, bukan id, supaya cocok dengan data form.` },
      { text: `Teks label di atas kolom input`, correct: false, why: `Label hanya untuk tampilan; pemetaan error butuh nama field.` },
      { text: `Nama kelas CSS pada elemen form`, correct: false, why: `Kelas CSS mengatur gaya, tidak dipakai untuk memetakan error.` }
    ]
  },
  {
    q: `Method Unwrap() pada ValidationError mengembalikan apa?`,
    options: [
      { text: `apperr.ErrValidation sebagai error dasar`, correct: true, why: `Dengan Unwrap, errors.Is bisa menjawab bahwa ini error validasi.` },
      { text: `Map yang berisi semua pesan per field form`, correct: false, why: `Map itu ada di field Fields, bukan hasil Unwrap.` },
      { text: `Status HTTP hasil pemetaan handler`, correct: false, why: `Unwrap mengembalikan error, bukan kode status HTTP.` },
      { text: `String berisi pesan error pertama`, correct: false, why: `Unwrap mengembalikan error pembungkus, bukan potongan teks pesan.` }
    ]
  },
  {
    q: `errors.Is dipakai untuk apa?`,
    options: [
      { text: `Menanyakan apakah error berjenis tertentu`, correct: true, why: `errors.Is menjawab pertanyaan seperti apakah ini ErrValidation.` },
      { text: `Mengambil detail field error satu per satu`, correct: false, why: `Untuk mengambil detail itu, errors.As yang dipakai.` },
      { text: `Mengubah error menjadi status HTTP`, correct: false, why: `Pemetaan status dilakukan web.StatusFromError, bukan errors.Is.` },
      { text: `Mencetak error ke layar pengguna`, correct: false, why: `errors.Is hanya memeriksa, tidak menampilkan apa pun.` }
    ]
  },
  {
    q: `errors.As dipakai untuk apa?`,
    options: [
      { text: `Mengambil detail error ke variabel target`, correct: true, why: `Dengan errors.As, isi Fields bisa dibaca lalu dipindah ke form.Errors.` },
      { text: `Menanyakan apakah jenis error itu sama persis`, correct: false, why: `Pertanyaan seperti itu tugas errors.Is, bukan errors.As.` },
      { text: `Menulis semua error ke dalam log server`, correct: false, why: `errors.As tidak mencatat apa pun; ia mengisi variabel target.` },
      { text: `Mengganti error dengan pesan baru`, correct: false, why: `errors.As tidak mengubah error, hanya mengambil detailnya.` }
    ]
  },
  {
    q: `Aturan prasyarat course butuh data dari database. Bagaimana service memeriksanya?`,
    options: [
      { text: `Bertanya ke repository lewat GetCourse`, correct: true, why: `Service tetap yang memutuskan, tetapi datanya diminta lewat repository.` },
      { text: `Menulis query SQL sendiri langsung di service`, correct: false, why: `Service tidak menulis SQL; itu tugas repository.` },
      { text: `Membaca tabel lewat echo.Context`, correct: false, why: `Service tidak boleh menyentuh Echo atau HTTP sama sekali.` },
      { text: `Memeriksa isi form tanpa database`, correct: false, why: `Keberadaan course lain tidak bisa diketahui dari isi form saja.` }
    ]
  },
  {
    q: `Kalau course prasyarat tidak ditemukan, apa yang dilakukan service?`,
    options: [
      { text: `Menaruh pesan di field prasyarat`, correct: true, why: `Kasus tidak ditemukan menjadi pesan validasi di field terkait.` },
      { text: `Mengembalikan error 500 ke handler`, correct: false, why: `Ini kesalahan input pengguna, bukan kegagalan server.` },
      { text: `Membuat course prasyarat baru otomatis`, correct: false, why: `Service tidak membuat data tambahan diam-diam.` },
      { text: `Mengabaikan input dan tetap menyimpan`, correct: false, why: `Menyimpan data yang melanggar aturan membuat data jadi kacau.` }
    ]
  },
  {
    q: `Kalau repository mengembalikan error database mati, apa yang dilakukan service?`,
    options: [
      { text: `Mengembalikan error itu apa adanya`, correct: true, why: `Error di luar kasus tidak ditemukan diteruskan, agar masalah asli tidak tersembunyi.` },
      { text: `Mengubahnya jadi pesan field validasi`, correct: false, why: `Itu menyesatkan pengguna, seolah isian form yang salah.` },
      { text: `Mengulang query sampai berhasil`, correct: false, why: `Mengulang tanpa batas memperparah masalah dan tidak menyelesaikannya.` },
      { text: `Menyembunyikannya dan tetap simpan`, correct: false, why: `Menyimpan tanpa koneksi akan gagal juga dan menutupi penyebabnya.` }
    ]
  },
  {
    q: `Kenapa service tidak boleh mengimpor Echo?`,
    options: [
      { text: `Agar bisa dipanggil dari tes atau CLI`, correct: true, why: `Tanpa Echo, aturan bisnis bisa dipakai ulang di luar HTTP.` },
      { text: `Agar handler tidak perlu memanggil service`, correct: false, why: `Handler tetap memanggil service; itu alur normalnya.` },
      { text: `Agar SQL bisa ditulis di dalam service`, correct: false, why: `SQL tetap di repository, terlepas dari impor Echo.` },
      { text: `Agar template bisa diakses langsung`, correct: false, why: `Service tidak menulis template sama sekali.` }
    ]
  },
  {
    q: `Untuk aturan minimal 3 karakter, kenapa len kurang tepat?`,
    options: [
      { text: `len menghitung byte, bukan jumlah karakter`, correct: true, why: `Untuk teks non-ASCII, utf8.RuneCountInString lebih tepat menghitung karakter.` },
      { text: `len menghitung spasi di awal dan akhir teks`, correct: false, why: `Spasi dipangkas oleh TrimSpace; len menghitung panjang data.` },
      { text: `len dipakai khusus untuk tipe angka`, correct: false, why: `len juga bekerja pada string, slice, dan map.` },
      { text: `len tidak ada di paket strings`, correct: false, why: `len adalah fungsi bawaan, jadi selalu bisa dipakai.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["04"] = [
  {
    q: `Apa tugas utama sqlc di proyek ini?`,
    options: [
      { text: `Mengubah SQL plus skema jadi fungsi Go`, correct: true, why: `sqlc membaca query dan migrasi lalu menghasilkan fungsi Go yang type-safe.` },
      { text: `Menjalankan query SQL tiap aplikasi start`, correct: false, why: `sqlc berjalan saat pengembangan, bukan saat aplikasi start.` },
      { text: `Mengganti PostgreSQL dengan database lain`, correct: false, why: `sqlc tidak mengganti database; ia cuma menghasilkan kode Go dari SQL.` },
      { text: `Menulis file migrasi tabel secara otomatis`, correct: false, why: `Migrasi ditulis manusia di folder migrations, bukan dibuat sqlc.` }
    ]
  },
  {
    q: `Repository itu lapisan apa dalam rantai aplikasi?`,
    options: [
      { text: `Satu-satunya pintu ke generated/db`, correct: true, why: `Repository satu-satunya lapisan yang boleh menyentuh kode generated dan pgx.` },
      { text: `Lapisan yang menyusun pesan error user`, correct: false, why: `Pesan ramah untuk pengguna disusun service dan handler, bukan repo.` },
      { text: `Lapisan yang memvalidasi input form`, correct: false, why: `Validasi input dari form adalah tugas service, bukan repository.` },
      { text: `Lapisan yang memasang routing URL Echo`, correct: false, why: `Routing dipasang di router Echo, bukan di dalam repository.` }
    ]
  },
  {
    q: `Penanda :one pada query bernama artinya apa?`,
    options: [
      { text: `Query mengembalikan satu baris hasil`, correct: true, why: `:one berarti hasil query berupa tepat satu baris data.` },
      { text: `Query mengembalikan banyak baris sekaligus`, correct: false, why: `Hasil banyak baris ditandai dengan :many, bukan :one.` },
      { text: `Perintah tanpa hasil seperti UPDATE`, correct: false, why: `Perintah tanpa hasil baris ditandai dengan :exec.` },
      { text: `Query yang dijalankan saat migrasi`, correct: false, why: `Migrasi dijalankan Goose; penanda :one cuma soal jumlah hasil.` }
    ]
  },
  {
    q: `Untuk DELETE dan UPDATE, penanda query mana yang dipakai?`,
    options: [
      { text: `:exec, perintah tanpa hasil baris`, correct: true, why: `:exec dipakai untuk perintah yang tidak mengembalikan baris data.` },
      { text: `:one, hasilnya satu baris saja`, correct: false, why: `DELETE dan UPDATE tidak mengembalikan baris hasil sama sekali.` },
      { text: `:many, hasil query banyak baris`, correct: false, why: `:many untuk SELECT yang mengembalikan banyak baris data.` },
      { text: `:upsert, gabungan dua perintah SQL`, correct: false, why: `Penanda itu tidak ada; sqlc cuma punya :one, :many, dan :exec.` }
    ]
  },
  {
    q: `Kapan sqlc sebenarnya dijalankan?`,
    options: [
      { text: `Saat pengembangan, hasilnya di-commit`, correct: true, why: `Generate terjadi di meja developer, hasilnya ikut di-commit ke repo.` },
      { text: `Setiap kali aplikasi menerima request baru`, correct: false, why: `Saat request berjalan, kode Go hasil generate yang dipakai, bukan sqlc.` },
      { text: `Saat aplikasi start membaca config`, correct: false, why: `Aplikasi start tidak memanggil sqlc; ia memakai kode generated/db.` },
      { text: `Saat migrasi dijalankan di server`, correct: false, why: `Goose yang menjalankan migrasi; sqlc tidak ikut berjalan di situ.` }
    ]
  },
  {
    q: `pgtype.Text dengan Valid false menandakan apa?`,
    options: [
      { text: `Kolom itu berisi NULL di database`, correct: true, why: `Field Valid false berarti kolomnya NULL, bukan teks berisi nilai.` },
      { text: `Kolom itu berisi teks kosong biasa`, correct: false, why: `Teks kosong tetap punya nilai; NULL ditandai lewat Valid false.` },
      { text: `Kolom itu tidak ada di skema tabel`, correct: false, why: `Kolomnya ada di skema; yang kosong adalah nilai barisnya.` },
      { text: `Kolom itu wajib diisi oleh aplikasi`, correct: false, why: `Kolom nullable justru boleh kosong, jadi bukan soal wajib isi.` }
    ]
  },
  {
    q: `Kenapa service tidak boleh menerima pgtype.Text langsung?`,
    options: [
      { text: `Agar service bebas detail tipe PostgreSQL`, correct: true, why: `Tipe pgtype adalah detail driver; kalau bocor, aplikasi ikut bergantung.` },
      { text: `Agar setiap query SQL berjalan lebih cepat`, correct: false, why: `Pemetaan tipe soal batas lapisan, bukan soal kecepatan query.` },
      { text: `Agar cookie admin ikut terkirim ke user`, correct: false, why: `Cookie sesi tidak ada hubungannya dengan pemetaan tipe database.` },
      { text: `Agar handler bisa membuat file migrasi`, correct: false, why: `Migrasi dibuat lewat Goose, bukan karena pgtype disembunyikan.` }
    ]
  },
  {
    q: `pgx.ErrNoRows diterjemahkan repository menjadi error apa?`,
    options: [
      { text: `apperr.ErrNotFound, data tidak ditemukan`, correct: true, why: `Query :one yang tidak menemukan baris dipetakan ke error tidak ditemukan.` },
      { text: `apperr.ErrConflict, karena data masih dipakai`, correct: false, why: `Conflict untuk pelanggaran foreign key atau duplikat, bukan baris kosong.` },
      { text: `apperr.ErrInvalid, isian form salah`, correct: false, why: `ErrInvalid dipakai untuk validasi input yang gagal di service.` },
      { text: `error mentah langsung dari driver pgx`, correct: false, why: `Error mentah driver tidak boleh bocor; harus dipetakan dulu di repo.` }
    ]
  },
  {
    q: `SQLSTATE 23503 dari foreign key menjadi error apa?`,
    options: [
      { text: `apperr.ErrConflict, data masih dipakai`, correct: true, why: `Baris lain masih merujuk data itu, jadi operasi dianggap bentrok.` },
      { text: `apperr.ErrNotFound, karena barisnya hilang`, correct: false, why: `23503 terjadi karena masih dirujuk, bukan karena baris hilang.` },
      { text: `apperr.ErrInvalid, tipe kolom salah`, correct: false, why: `Tipe kolom salah ketahuan saat generate, bukan pelanggaran relasi.` },
      { text: `error baru yang belum dikenal handler`, correct: false, why: `Repository memetakannya ke error domain yang sudah dikenal handler.` }
    ]
  },
  {
    q: `Kenapa service memanggil GetCourse dulu sebelum DeleteCourse?`,
    options: [
      { text: `Query :exec tak memberi tahu baris kosong`, correct: true, why: `Delete mengembalikan nil walau tidak ada baris terhapus, jadi ID dicek.` },
      { text: `Query :one butuh dua parameter sekaligus`, correct: false, why: `Jumlah parameter bukan alasan pengecekan tambahan sebelum hapus.` },
      { text: `Delete butuh transaksi yang dibuka handler`, correct: false, why: `Transaksi dibuka di service lewat WithTx, bukan di handler.` },
      { text: `Foreign key sudah dicek oleh service`, correct: false, why: `Foreign key dijaga database; service mengecek keberadaan ID-nya.` }
    ]
  },
  {
    q: `Apa akibat mengedit file di generated/db dengan tangan?`,
    options: [
      { text: `Perubahan hilang saat generate berikutnya`, correct: true, why: `File generated ditimpa ulang, jadi suntingan manual tidak bertahan.` },
      { text: `Perubahan aman dan tetap tersimpan`, correct: false, why: `Generate ulang menimpa file itu, jadi suntingan manual cepat hilang.` },
      { text: `sqlc akan membaca hasil edit itu lagi`, correct: false, why: `sqlc membaca SQL di queries/ plus migrasi, bukan file generated.` },
      { text: `Semua file migrasi lama ikut berubah isinya`, correct: false, why: `Mengedit file generated tidak menyentuh file migrasi sama sekali.` }
    ]
  },
  {
    q: `Tanpa file migrasi, sqlc tidak bisa melakukan apa?`,
    options: [
      { text: `Mengetahui tipe kolom yang dipakai`, correct: true, why: `sqlc memakai skema migrasi untuk tahu tipe tiap kolom.` },
      { text: `Membuka koneksi langsung ke database`, correct: false, why: `sqlc tidak butuh koneksi database untuk generate kode Go.` },
      { text: `Menjalankan perintah goose di terminal`, correct: false, why: `Perintah Goose dijalankan developer terpisah dari sqlc.` },
      { text: `Membaca file query di folder queries`, correct: false, why: `File query tetap terbaca; yang kurang adalah pengetahuan tipe kolom.` }
    ]
  },
  {
    q: `row.Scan di kode generated tugasnya apa?`,
    options: [
      { text: `Menyalin kolom baris ke field struct`, correct: true, why: `Scan mengisi field struct Course dari kolom hasil query.` },
      { text: `Membuka transaksi baru di pool database`, correct: false, why: `Transaksi dibuka lewat WithTx, bukan oleh row.Scan.` },
      { text: `Menjalankan ulang query dari baris awal`, correct: false, why: `Query dijalankan QueryRow; Scan cuma menyalin hasilnya.` },
      { text: `Membuat tabel baru tanpa file migrasi`, correct: false, why: `Pembuatan tabel urusan migrasi Goose, bukan kode generated.` }
    ]
  },
  {
    q: `Kenapa field dikirim sebagai &amp;i.ID ke row.Scan?`,
    options: [
      { text: `Memberi alamat field supaya bisa ditulis`, correct: true, why: `Scan butuh alamat field supaya bisa menulis nilai kolom ke sana.` },
      { text: `Menyalin nilai field ke dalam variabel lokal`, correct: false, why: `Ampersand mengambil alamat field, bukan menyalin nilainya.` },
      { text: `Menandai field itu boleh berisi NULL`, correct: false, why: `Nullability ditentukan tipe pgtype, bukan tanda alamat.` },
      { text: `Mengubah tipe field jadi pgtype.Text`, correct: false, why: `Tipe field sudah ditentukan skema dan kode hasil generate.` }
    ]
  },
  {
    q: `Apa fungsi interface Repository di modul course?`,
    options: [
      { text: `Kontrak yang dibaca service`, correct: true, why: `Service bergantung pada kontrak ini, dan fake di tes jadi implementasi lain.` },
      { text: `Tempat menulis semua SQL mentah langsung`, correct: false, why: `SQL ditulis di folder queries, bukan di dalam interface repo.` },
      { text: `Pengganti file migrasi di folder db`, correct: false, why: `Migrasi tetap file SQL terpisah; interface bukan penggantinya.` },
      { text: `Pengatur routing request di dalam Echo`, correct: false, why: `Routing ada di router Echo, bukan di interface repository.` }
    ]
  },
  {
    q: `Bagaimana PostgresRepository memakai db.Queries?`,
    options: [
      { text: `Sebagai field q, bukan mewarisinya`, correct: true, why: `Struct itu memegang field q *db.Queries, bukan mewarisi methodnya.` },
      { text: `Dengan mewarisi semua method miliknya`, correct: false, why: `Go tidak mewarisi; repo memanggil lewat field q yang dipegangnya.` },
      { text: `Dengan mengimpor paket auth di dalamnya`, correct: false, why: `Paket auth tidak dipakai repo untuk mengakses query database.` },
      { text: `Dengan menyalin SQL ke dalam file repo`, correct: false, why: `SQL tetap di folder queries; repo memanggil fungsi hasil generate.` }
    ]
  },
  {
    q: `mapCourse mengubah apa menjadi apa?`,
    options: [
      { text: `Tipe database jadi tipe modul Course`, correct: true, why: `Repo memetakan baris database ke struct Course milik modul.` },
      { text: `Baris database jadi URL handler di Echo`, correct: false, why: `Pemetaan URL adalah urusan router, bukan fungsi mapCourse.` },
      { text: `Error driver jadi status HTTP di handler`, correct: false, why: `Status HTTP ditentukan handler, bukan oleh mapCourse.` },
      { text: `Query SQL jadi file migrasi baru lagi`, correct: false, why: `Migrasi dibuat lewat Goose, bukan dari hasil query SQL.` }
    ]
  },
  {
    q: `Kenapa ID prasyarat dikembalikan sebagai nil, bukan string kosong?`,
    options: [
      { text: `Keberadaan ID itu bermakna bagi service`, correct: true, why: `nil dan angka berbeda artinya; string kosong tidak bisa mewakili itu.` },
      { text: `String kosong ditolak keras oleh Go`, correct: false, why: `Go menerima string kosong dengan baik; masalahnya soal makna.` },
      { text: `Pointer lebih ringan ketika diakses`, correct: false, why: `Alasannya soal makna data, bukan berat ringan saat diakses.` },
      { text: `Database menolak nilai string yang kosong`, correct: false, why: `String kosong sah di kolom teks; nil dipilih demi makna data.` }
    ]
  },
  {
    q: `Kalau query gagal dengan error yang tidak dikenal, repo melakukan apa?`,
    options: [
      { text: `Mengembalikan error asli apa adanya`, correct: true, why: `Error yang bukan kasus khusus diteruskan tanpa diubah bentuknya.` },
      { text: `Menelan error lalu kirim data kosong`, correct: false, why: `Error tidak boleh ditelan; handler perlu tahu ada kegagalan.` },
      { text: `Mengubahnya jadi pesan untuk user`, correct: false, why: `Pesan ramah untuk pengguna disusun di handler, bukan di repo.` },
      { text: `Mengulang query sampai berhasil terus`, correct: false, why: `Repo tidak mengulang query; error langsung dikembalikan.` }
    ]
  },
  {
    q: `Kalau query tidak ditulis di folder queries, apa hasil generate sqlc?`,
    options: [
      { text: `Tidak ada fungsi Go untuk operasi itu`, correct: true, why: `Tanpa query bernama, sqlc tidak menghasilkan fungsi apa pun.` },
      { text: `Fungsi Go dengan isi SQL yang kosong`, correct: false, why: `sqlc tidak membuat fungsi kosong; fungsinya memang tidak ada.` },
      { text: `Fungsi Go yang namanya dari nama tabel`, correct: false, why: `Nama fungsi diambil dari penanda nama query, bukan nama tabel.` },
      { text: `Error saat aplikasi dijalankan nanti`, correct: false, why: `Kode tetap jalan; yang hilang cuma fungsi untuk operasi itu.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["05"] = [
  {
    q: `Bagaimana cara mengubah skema tabel di proyek ini?`,
    options: [
      { text: `Tulis migrasi baru berisi Up dan Down`, correct: true, why: `Setiap perubahan skema dicatat sebagai file migrasi dengan dua blok itu.` },
      { text: `Ubah tabelnya langsung lewat psql manual`, correct: false, why: `Perubahan manual tidak tercatat, jadi mesin lain tidak ikut berubah.` },
      { text: `Sunting file migrasi lama sampai benar`, correct: false, why: `File lama sudah dijalankan mesin lain; buat file migrasi baru.` },
      { text: `Hapus semua tabel lalu buat ulang dari nol`, correct: false, why: `Menghapus tabel membuang data dan bukan cara skema berversi.` }
    ]
  },
  {
    q: `Apa tugas blok Down di file migrasi?`,
    options: [
      { text: `Membatalkan perubahan yang dibuat Up`, correct: true, why: `Down mengembalikan keadaan, misalnya dengan perintah DROP TABLE.` },
      { text: `Menjalankan migrasi untuk pertama kali`, correct: false, why: `Blok yang dijalankan saat migrasi maju adalah Up, bukan Down.` },
      { text: `Menyimpan cadangan data ke file baru`, correct: false, why: `Down cuma membatalkan skema; ia bukan alat backup data.` },
      { text: `Memeriksa tipe kolom untuk sqlc`, correct: false, why: `sqlc membaca skema untuk tahu tipe; Down tidak memeriksa apa pun.` }
    ]
  },
  {
    q: `Kenapa nama file migrasi memakai timestamp, bukan nomor urut?`,
    options: [
      { text: `Supaya nama file tidak bentrok`, correct: true, why: `Timestamp membuat migrasi dari orang berbeda tetap punya nama unik.` },
      { text: `Supaya Goose bisa membaca isi SQL-nya`, correct: false, why: `Goose membaca isi file; timestamp cuma soal urutan dan nama.` },
      { text: `Supaya sqlc tahu tipe setiap kolom`, correct: false, why: `Tipe kolom dibaca dari isi SQL, bukan dari nama file migrasi.` },
      { text: `Supaya file lebih cepat dibuka mesin`, correct: false, why: `Nama file tidak berpengaruh ke kecepatan membuka file.` }
    ]
  },
  {
    q: `CHECK (default_quota &gt; 0) di tabel courses menjaga apa?`,
    options: [
      { text: `Kuota tidak boleh nol atau negatif`, correct: true, why: `Constraint itu menolak nilai kuota yang nol maupun yang minus.` },
      { text: `Kuota tidak boleh melebihi kapasitas`, correct: false, why: `Constraint itu cuma soal harus lebih dari nol, bukan batas atas.` },
      { text: `Kuota wajib diisi dengan nilai NULL`, correct: false, why: `Kolom ini NOT NULL dan wajib punya angka yang positif.` },
      { text: `Kuota diisi otomatis oleh database`, correct: false, why: `Yang diisi otomatis di tabel ini adalah kolom id, bukan kuota.` }
    ]
  },
  {
    q: `Constraint CHECK pada exam_body dan type menjaga apa?`,
    options: [
      { text: `exam_prep wajib punya badan ujian`, correct: true, why: `Aturan silang itu memastikan badan ujian cocok dengan tipe course.` },
      { text: `Semua course wajib punya exam_body`, correct: false, why: `Course regular justru harus punya exam_body bernilai NULL.` },
      { text: `exam_body cuma boleh berisi angka`, correct: false, why: `Nilainya teks seperti goethe atau telc, bukan angka.` },
      { text: `exam_body wajib diisi saat migrasi jalan`, correct: false, why: `Constraint menjaga isi baris tabel, bukan isi perintah migrasi.` }
    ]
  },
  {
    q: `Kenapa database masih butuh CHECK walau service sudah memvalidasi?`,
    options: [
      { text: `Ada jalur lain yang menulis ke database`, correct: true, why: `Seed, CLI, dan perbaikan manual juga menulis, dan bisa lolos validasi.` },
      { text: `Supaya service tidak perlu validasi lagi`, correct: false, why: `Constraint tidak bisa memberi pesan per field, jadi service tetap validasi.` },
      { text: `Supaya query sqlc jadi lebih pendek`, correct: false, why: `Panjang query tidak berhubungan dengan ada tidaknya constraint.` },
      { text: `Supaya migrasi tidak perlu blok Down`, correct: false, why: `Blok Down tetap wajib supaya rollback migrasi bisa dilakukan.` }
    ]
  },
  {
    q: `Constraint REFERENCES courses(id) pada prasyarat mencegah apa?`,
    options: [
      { text: `Prasyarat harus menunjuk course nyata`, correct: true, why: `Foreign key memastikan ID prasyarat benar-benar ada di tabel courses.` },
      { text: `Judul course berisi teks yang sama`, correct: false, why: `Judul kembar urusan constraint unique, bukan foreign key.` },
      { text: `Kuota course berisi angka yang nol`, correct: false, why: `Kuota dijaga CHECK default_quota, bukan oleh REFERENCES.` },
      { text: `Level course di luar daftar yang dikenal`, correct: false, why: `Level dijaga CHECK level IN, bukan oleh aturan REFERENCES.` }
    ]
  },
  {
    q: `Apa pembagian tugas service dan database soal validasi?`,
    options: [
      { text: `Service memberi pesan, DB jamin data`, correct: true, why: `Pesan ramah per field dari service, kebenaran data dijamin constraint.` },
      { text: `Database memberi pesan, service jamin benar`, correct: false, why: `Pesan database tidak ramah dan tidak menyebut field form.` },
      { text: `Keduanya cuma memeriksa panjang teks`, correct: false, why: `Pemeriksaannya lebih luas: level, tipe, kuota, dan relasi.` },
      { text: `Cukup salah satu, yang lain dilewati`, correct: false, why: `Keduanya tidak saling menggantikan, jadi tetap dipakai bersama.` }
    ]
  },
  {
    q: `Kenapa waktu kejadian disimpan sebagai TIMESTAMPTZ?`,
    options: [
      { text: `Menyimpan titik waktu yang pasti`, correct: true, why: `Tipe itu menyimpan instant, lalu helper template menampilkannya dalam WIB.` },
      { text: `Menyimpan tanggal bisnis tanpa jam`, correct: false, why: `Untuk tanggal bisnis yang dipakai adalah tipe DATE, bukan ini.` },
      { text: `Menyimpan nominal uang tanpa desimal`, correct: false, why: `Uang memakai BIGINT yang berisi rupiah utuh tanpa pecahan.` },
      { text: `Menyimpan daftar level yang sah`, correct: false, why: `Daftar level dijaga CHECK pada kolom teks, bukan tipe waktu.` }
    ]
  },
  {
    q: `Kenapa uang disimpan sebagai BIGINT?`,
    options: [
      { text: `Rupiah utuh tanpa pembulatan`, correct: true, why: `Bilangan bulat menghindari selisih akibat pembulatan floating point.` },
      { text: `Supaya bisa menyimpan pecahan sen`, correct: false, why: `BIGINT justru bilangan bulat, jadi tidak menyimpan pecahan.` },
      { text: `Supaya tanggal ikut tersimpan`, correct: false, why: `Tanggal punya tipe sendiri, yaitu DATE atau TIMESTAMPTZ.` },
      { text: `Supaya kolom boleh berisi NULL`, correct: false, why: `Boleh NULL ditentukan NOT NULL, bukan oleh tipe angka itu.` }
    ]
  },
  {
    q: `Transaksi menjaga apa saat beberapa query dijalankan?`,
    options: [
      { text: `Semua berhasil atau batal bersama`, correct: true, why: `Kalau satu langkah gagal, langkah lain dibatalkan lewat rollback.` },
      { text: `Query kedua berjalan jauh lebih cepat`, correct: false, why: `Transaksi soal keutuhan data, bukan soal kecepatan query.` },
      { text: `Setiap query boleh gagal sendiri-sendiri`, correct: false, why: `Justru sebaliknya: kegagalan satu langkah membatalkan semua.` },
      { text: `Tabel baru dibuat tanpa file migrasi`, correct: false, why: `Tabel baru tetap dibuat lewat file migrasi yang dijalankan Goose.` }
    ]
  },
  {
    q: `Kenapa defer tx.Rollback dipasang sebelum pekerjaan dimulai?`,
    options: [
      { text: `Error di tengah jalan tetap batal`, correct: true, why: `Rollback sudah terpasang, jadi kegagalan apa pun ikut membatalkan.` },
      { text: `Supaya commit berjalan dua kali`, correct: false, why: `Commit dipanggil sekali di akhir; rollback cuma jaring pengaman.` },
      { text: `Supaya query tidak perlu context`, correct: false, why: `Query tetap butuh context; defer tidak mengubah tanda tangan.` },
      { text: `Supaya pool membuka transaksi kedua`, correct: false, why: `Satu pekerjaan memakai satu transaksi yang dibuka pool.Begin.` }
    ]
  },
  {
    q: `Apa efek rollback setelah tx.Commit berhasil?`,
    options: [
      { text: `Tidak berefek, data sudah tersimpan`, correct: true, why: `Setelah commit, rollback berikutnya cuma no-op tanpa akibat.` },
      { text: `Menghapus semua baris yang di-commit`, correct: false, why: `Commit sudah final; rollback sesudahnya tidak membatalkan apa pun.` },
      { text: `Membuka transaksi baru di pool`, correct: false, why: `Rollback sesudah commit tidak membuka transaksi baru di pool.` },
      { text: `Mengulang pekerjaan fn dari awal`, correct: false, why: `Fungsi pekerjaan fn tidak dijalankan ulang oleh rollback.` }
    ]
  },
  {
    q: `Kenapa transaksi dibuka di service, bukan di handler?`,
    options: [
      { text: `Service tahu operasi mana yang atomik`, correct: true, why: `Batas transaksi sama dengan batas aturan bisnis yang dipegang service.` },
      { text: `Handler tidak boleh mengakses database`, correct: false, why: `Handler juga tidak mengakses database; ia memanggil service.` },
      { text: `Service lebih cepat membuka transaksi`, correct: false, why: `Alasannya soal batas aturan bisnis, bukan soal kecepatan.` },
      { text: `Repo tidak punya fungsi WithTx`, correct: false, why: `Justru repo punya database.WithTx yang dipakai untuk itu.` }
    ]
  },
  {
    q: `Repo menetapkan transaksi dibuka lewat apa?`,
    options: [
      { text: `Fungsi database.WithTx yang terpusat`, correct: true, why: `Semua transaksi lewat satu fungsi itu, jadi tidak ada transaksi liar.` },
      { text: `pool.Begin langsung di setiap handler`, correct: false, why: `Itu justru transaksi liar yang ingin dihindari oleh repo.` },
      { text: `Perintah goose up di terminal`, correct: false, why: `Goose menjalankan migrasi, bukan membungkus query request.` },
      { text: `File generated/db yang diedit manual`, correct: false, why: `File generated tidak boleh disunting; transaksi ada di WithTx.` }
    ]
  },
  {
    q: `Kenapa migrasi yang sudah ter-merge tidak boleh diedit?`,
    options: [
      { text: `Mesin lain sudah menjalankannya`, correct: true, why: `Mereka tidak menjalankan ulang file lama, jadi suntingan tidak sampai.` },
      { text: `Goose menolak file yang sudah berubah`, correct: false, why: `Masalahnya bukan penolakan Goose, tapi perubahan tidak dijalankan.` },
      { text: `sqlc tidak bisa membaca file lama`, correct: false, why: `sqlc membaca semua file migrasi, termasuk file yang lama.` },
      { text: `Database akan menghapus semua tabel`, correct: false, why: `Tidak ada penghapusan otomatis; suntingan itu cuma tidak diterapkan.` }
    ]
  },
  {
    q: `Kalau ada yang salah pada migrasi yang sudah jalan, apa langkah yang benar?`,
    options: [
      { text: `Buat migrasi baru yang benar`, correct: true, why: `Migrasi baru membuat perbaikan tercatat dan bisa diulang mesin lain.` },
      { text: `Sunting file migrasi lama itu`, correct: false, why: `Mesin yang sudah jalan tidak akan menerapkan suntingan itu.` },
      { text: `Hapus semua file migrasi lama`, correct: false, why: `Menghapus riwayat membuat database baru sulit dibangun dari nol.` },
      { text: `Ubah tabel langsung lewat psql`, correct: false, why: `Perubahan manual tidak tercatat, jadi tidak bisa diulang.` }
    ]
  },
  {
    q: `Kenapa IF NOT EXISTS sebagai pengganti desain yang benar itu salah?`,
    options: [
      { text: `Ia menyembunyikan masalah skema`, correct: true, why: `Query lolos diam-diam padahal keadaan tabelnya tidak sesuai rancangan.` },
      { text: `PostgreSQL tidak mendukung perintah itu`, correct: false, why: `Perintah itu ada; yang salah adalah pemakaiannya sebagai pengganti.` },
      { text: `Ia membuat file migrasi jadi lebih besar`, correct: false, why: `Panjang file bukan masalah; masalahnya skema yang tersembunyi.` },
      { text: `Ia menghapus data lama di dalam tabel`, correct: false, why: `Perintah itu tidak menghapus data; ia cuma melewati pembuatan.` }
    ]
  },
  {
    q: `Setelah menulis query baru di folder queries, langkah berikutnya apa?`,
    options: [
      { text: `Jalankan sqlc generate lalu cek diff`, correct: true, why: `Generate membuat kode Go, dan sqlc diff memastikan hasilnya bersih.` },
      { text: `Sunting langsung file generated/db`, correct: false, why: `File generated akan tertimpa saat generate berikutnya dijalankan.` },
      { text: `Buka transaksi lewat pool.Begin`, correct: false, why: `Transaksi cuma urusan WithTx di service, bukan langkah query baru.` },
      { text: `Jalankan goose down pada migrasi lama`, correct: false, why: `Rollback migrasi tidak perlu dilakukan untuk menambah query baru.` }
    ]
  },
  {
    q: `Dalam satu PR untuk tabel baru, apa yang di-commit bersama?`,
    options: [
      { text: `Migrasi, query, dan hasil generate`, correct: true, why: `Ketiganya masuk bersama supaya mesin lain bisa membangun database sama.` },
      { text: `File migrasi baru tanpa query dan generate`, correct: false, why: `Tanpa query dan hasil generate, kode Go untuk tabel itu belum ada.` },
      { text: `Hasil generate sqlc tanpa file migrasi`, correct: false, why: `Tanpa migrasi, database baru tidak bisa dibangun dari nol.` },
      { text: `Dump database dari mesin lokal saja`, correct: false, why: `Yang dibagikan adalah file migrasi, bukan dump database lokal.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["06"] = [
  {
    q: `Apa itu cookie sesi admin di proyek ini?`,
    options: [
      { text: `Potongan data kecil yang dikirim browser`, correct: true, why: `Cookie disimpan browser dan dikirim kembali pada setiap request berikutnya.` },
      { text: `Baris tabel sessions yang ada di PostgreSQL`, correct: false, why: `Repo ini tidak punya tabel sesi; sesi hidup di cookie saja.` },
      { text: `File konfigurasi yang dibaca saat aplikasi start`, correct: false, why: `Sesi bukan file config; bentuknya cookie berisi payload dan tanda tangan.` },
      { text: `Variabel global di dalam paket auth di server`, correct: false, why: `Sesi disimpan di browser, bukan di variabel memori server.` }
    ]
  },
  {
    q: `Kenapa isi cookie ditandatangani dengan HMAC-SHA256?`,
    options: [
      { text: `Supaya isinya tidak bisa diubah diam-diam`, correct: true, why: `Tanda tangan membuat perubahan isi cookie langsung terdeteksi server.` },
      { text: `Supaya isinya tidak bisa dibaca orang lain`, correct: false, why: `Tanda tangan bukan enkripsi; isi cookie tetap bisa dibaca siapa pun.` },
      { text: `Supaya cookie tidak dikirim pada tiap request`, correct: false, why: `Cookie tetap dikirim pada setiap request; tanda tangan tidak mengubah itu.` },
      { text: `Supaya ukuran cookie jadi jauh lebih kecil`, correct: false, why: `Tanda tangan justru menambah panjang token yang dikirim ke browser.` }
    ]
  },
  {
    q: `Analogi amplop kaca menggambarkan sifat tanda tangan yang mana?`,
    options: [
      { text: `Isi terlihat, keutuhannya dijaga`, correct: true, why: `Amplop kaca bisa dibaca siapa pun, namun segelnya mendeteksi perubahan.` },
      { text: `Isi tersembunyi dari semua pembaca`, correct: false, why: `Amplop kaca justru menekankan bahwa isinya terlihat jelas.` },
      { text: `Isi bisa diganti tanpa jejak apa pun`, correct: false, why: `Segel di tutupnya membuat pergantian isi langsung ketahuan.` },
      { text: `Isi tidak perlu diperiksa server lagi`, correct: false, why: `Server tetap memeriksa tanda tangan pada setiap request masuk.` }
    ]
  },
  {
    q: `Urutan pemeriksaan auth terhadap request yang benar?`,
    options: [
      { text: `Middleware auth dulu, baru handler jalan`, correct: true, why: `Auth memeriksa sebelum handler; cookie tidak sah menghentikan request.` },
      { text: `Handler dulu, middleware auth sesudahnya`, correct: false, why: `Kalau handler jalan dulu, request sudah sampai ke dapur tanpa izin.` },
      { text: `Database dulu, lalu middleware auth`, correct: false, why: `Pemeriksaan auth terjadi sebelum request menyentuh lapisan data.` },
      { text: `Handler dan middleware berjalan bersamaan`, correct: false, why: `Middleware memutuskan lebih dulu, lalu memanggil handler bila lolos.` }
    ]
  },
  {
    q: `Seperti apa bentuk token sesi yang disimpan di cookie?`,
    options: [
      { text: `payload.signature, keduanya base64url`, correct: true, why: `Dua bagian itu digabung dengan titik, masing-masing di-encode base64url.` },
      { text: `signature.payload, tanda tangan di depan`, correct: false, why: `Urutannya payload dulu, tanda tangan menyusul setelah titik.` },
      { text: `username:password tanpa tanda tangan`, correct: false, why: `Token tidak menyimpan password; isinya payload dan tanda tangan.` },
      { text: `JSON mentah tanpa proses encoding sama`, correct: false, why: `JSON di-encode base64url dulu supaya aman untuk cookie dan URL.` }
    ]
  },
  {
    q: `Arti field sub di dalam payload sesi?`,
    options: [
      { text: `Subjek, yaitu user yang login`, correct: true, why: `sub berisi username pemilik sesi admin yang sedang login.` },
      { text: `Waktu token akan kedaluwarsa`, correct: false, why: `Waktu kedaluwarsa disimpan di field exp, bukan di field sub.` },
      { text: `Nomor versi skema database`, correct: false, why: `Payload sesi tidak menyimpan versi skema migrasi database.` },
      { text: `Kunci rahasia untuk HMAC-SHA256`, correct: false, why: `Kunci rahasia ada di server dan tidak ikut masuk ke payload.` }
    ]
  },
  {
    q: `Apa yang dilakukan Seal kalau ExpiresAt masih kosong?`,
    options: [
      { text: `Mengisi now ditambah SessionTTL`, correct: true, why: `Seal memberi masa berlaku default satu jam bila belum diisi.` },
      { text: `Mengosongkan sub di dalam payload`, correct: false, why: `sub tetap berisi username; yang diisi adalah waktu kedaluwarsa.` },
      { text: `Menolak membuat token sama sekali`, correct: false, why: `Seal justru melengkapi sendiri waktu kedaluwarsa yang kosong.` },
      { text: `Meminta secret baru dari database`, correct: false, why: `Secret diterima sebagai parameter; Seal tidak menghubungi database.` }
    ]
  },
  {
    q: `Kenapa perbandingan tanda tangan memakai hmac.Equal?`,
    options: [
      { text: `Agar waktu cek tidak bocor delay`, correct: true, why: `Perbandingan biasa berhenti di byte pertama yang beda, dan itu terukur.` },
      { text: `Agar tanda tangan bisa dibaca manusia`, correct: false, why: `Tanda tangan tetap byte biner; hmac.Equal cuma soal cara membandingkan.` },
      { text: `Agar tanda tangan menjadi lebih pendek`, correct: false, why: `Panjang tanda tangan tidak berubah karena cara membandingkannya.` },
      { text: `Agar payload ikut didekripsi otomatis`, correct: false, why: `Tidak ada dekripsi di sini; payload cuma di-encode base64url.` }
    ]
  },
  {
    q: `Server menolak token sesi kalau apa yang terjadi?`,
    options: [
      { text: `Tanda tangan salah atau sesi habis`, correct: true, why: `Dua pemeriksaan itu yang menghasilkan ErrSessionInvalid.` },
      { text: `Cookie tidak dikirim lewat koneksi HTTPS`, correct: false, why: `Atribut Secure soal transport; sesi dicek dari tanda tangan dan waktu.` },
      { text: `Payload berisi username yang sama`, correct: false, why: `Username yang sah justru isi normal payload, bukan alasan penolakan.` },
      { text: `Request datang dari halaman HTMX`, correct: false, why: `Request HTMX dengan sesi sah tetap dilayani seperti biasa.` }
    ]
  },
  {
    q: `Penyerang mengubah sub menjadi admin di cookie. Apa hasilnya?`,
    options: [
      { text: `Tanda tangan lama tidak cocok, ditolak`, correct: true, why: `Server menghitung ulang HMAC atas payload baru, hasilnya berbeda.` },
      { text: `Cookie diterima karena isinya masih terbaca`, correct: false, why: `Keterbacaan payload bukan izin; yang diperiksa adalah keutuhannya.` },
      { text: `Server menulis ulang cookie jadi sah`, correct: false, why: `Server tidak menandatangani ulang payload yang sudah diubah orang.` },
      { text: `Database langsung menghapus sesinya`, correct: false, why: `Tidak ada tabel sesi di repo ini, jadi tidak ada yang dihapus.` }
    ]
  },
  {
    q: `Apa yang dilindungi atribut HttpOnly pada cookie?`,
    options: [
      { text: `Cookie tidak bisa dibaca JavaScript`, correct: true, why: `Atribut itu menutup akses script, misalnya saat ada celah XSS.` },
      { text: `Cookie tidak terkirim lewat HTTP biasa`, correct: false, why: `Yang menjaga transport adalah atribut Secure saat produksi.` },
      { text: `Cookie tidak ikut navigasi lintas situs`, correct: false, why: `Itu tugas atribut SameSite Lax, bukan tugas HttpOnly.` },
      { text: `Cookie hilang otomatis setelah satu jam`, correct: false, why: `Masa hidup satu jam diatur atribut MaxAge, bukan HttpOnly.` }
    ]
  },
  {
    q: `Atribut SameSite Lax mencegah apa?`,
    options: [
      { text: `Cookie ikut navigasi lintas situs`, correct: true, why: `Dengan Lax, cookie tidak ikut terkirim pada request lintas situs.` },
      { text: `Cookie dibaca oleh JavaScript halaman`, correct: false, why: `Pembacaan oleh script ditutup oleh atribut HttpOnly, bukan SameSite.` },
      { text: `Cookie terkirim lewat koneksi HTTP biasa`, correct: false, why: `Itu urusan atribut Secure yang aktif saat produksi.` },
      { text: `Cookie disimpan permanen di browser`, correct: false, why: `MaxAge satu jam yang membatasi masa hidup cookie.` }
    ]
  },
  {
    q: `Kenapa cookie diberi MaxAge satu jam?`,
    options: [
      { text: `Supaya sesi tidak hidup terlalu lama`, correct: true, why: `SessionTTL membatasi usia sesi jadi sekitar satu jam saja.` },
      { text: `Supaya ukuran cookie jadi lebih kecil`, correct: false, why: `MaxAge soal masa hidup cookie, bukan soal ukuran datanya.` },
      { text: `Supaya tanda tangan dihitung ulang`, correct: false, why: `Tanda tangan tidak dihitung ulang gara-gara atribut MaxAge.` },
      { text: `Supaya cookie bisa dibaca JavaScript`, correct: false, why: `Akses script justru ditutup oleh atribut HttpOnly.` }
    ]
  },
  {
    q: `Request HTMX tanpa sesi sah mendapat balasan apa?`,
    options: [
      { text: `401 plus header HX-Redirect ke login`, correct: true, why: `HTMX lalu memindahkan seluruh browser ke halaman login.` },
      { text: `Status 303 redirect ke halaman login`, correct: false, why: `303 diberikan pada navigasi browser biasa, bukan request HTMX.` },
      { text: `Status 403 karena token CSRF hilang`, correct: false, why: `403 dari CSRF untuk request ubah-data; sesi hilang memberi 401.` },
      { text: `Halaman login ditukar ke dalam fragmen`, correct: false, why: `Justru itu yang dicegah; HTMX diarahkan ke halaman login utuh.` }
    ]
  },
  {
    q: `Kenapa navigasi browser biasa mendapat 303, bukan 401?`,
    options: [
      { text: `Navigasi tak bisa ikuti header HTMX`, correct: true, why: `Browser biasa butuh redirect HTTP supaya sampai ke halaman login.` },
      { text: `Browser biasa tidak mengenal status 401`, correct: false, why: `Status 401 dikenal browser; masalahnya cara mengikuti header HTMX.` },
      { text: `Navigasi biasa tidak mengirim cookie`, correct: false, why: `Navigasi biasa tetap mengirim cookie; yang berbeda responsnya.` },
      { text: `Handler menolak semua request GET`, correct: false, why: `Request GET yang sesinya sah tetap dilayani seperti biasa.` }
    ]
  },
  {
    q: `Kenapa paket web memakai interface SessionVerifier?`,
    options: [
      { text: `Supaya web tak perlu impor modul auth`, correct: true, why: `Cukup satu method Verify, implementasinya dibungkus di cmd/server.` },
      { text: `Supaya cookie bisa dibaca JavaScript`, correct: false, why: `Akses script ditutup HttpOnly; interface bukan soal itu.` },
      { text: `Supaya tanda tangan bisa dihitung ulang`, correct: false, why: `Perhitungan tanda tangan tetap dilakukan di modul auth.` },
      { text: `Supaya handler tidak butuh context Echo`, correct: false, why: `Handler tetap menerima context Echo seperti biasa.` }
    ]
  },
  {
    q: `Serangan CSRF itu apa?`,
    options: [
      { text: `Situs lain paksa browser ubah data`, correct: true, why: `Browser otomatis mengirim cookie, jadi request lolos tanpa sepengetahuan user.` },
      { text: `Penyerang membaca isi cookie sesi admin`, correct: false, why: `Isi cookie memang terbaca; CSRF soal request yang dipaksa.` },
      { text: `Penyerang menebak secret HMAC server`, correct: false, why: `Itu serangan pada tanda tangan, bukan pola paksa request ubah-data.` },
      { text: `Pengguna mengetik password di form palsu`, correct: false, why: `Itu phishing; CSRF memakai cookie sah tanpa menipu isian form.` }
    ]
  },
  {
    q: `Dari mana token CSRF dibaca oleh middleware?`,
    options: [
      { text: `Header X-CSRF-Token atau _csrf`, correct: true, why: `HTMX mengirim lewat header, form tanpa JavaScript lewat field.` },
      { text: `Cookie bernama SessionTTL di browser`, correct: false, why: `SessionTTL adalah batas usia sesi, bukan tempat token CSRF.` },
      { text: `Query string di URL halaman admin`, correct: false, why: `Token dibaca dari header atau field form, bukan dari URL.` },
      { text: `Header Authorization berisi Basic`, correct: false, why: `Repo ini tidak memakai Basic auth untuk mengirim token CSRF.` }
    ]
  },
  {
    q: `Apa akibat form ubah-data yang lupa menyertakan token CSRF?`,
    options: [
      { text: `Request ditolak 403, data tidak berubah`, correct: true, why: `Middleware CSRF menolak request yang tidak membawa token sah.` },
      { text: `Request diterima, cuma diberi peringatan`, correct: false, why: `Tanpa token, request ditolak; bukan cuma diberi peringatan.` },
      { text: `Sesi admin langsung dihapus dari cookie`, correct: false, why: `CSRF menolak request itu; sesi admin tidak ikut dihapus.` },
      { text: `Data tersimpan dua kali di database`, correct: false, why: `Request ditolak sebelum menyentuh database, jadi tidak ada simpan.` }
    ]
  },
  {
    q: `Kenapa webhook dikecualikan dari pemeriksaan CSRF?`,
    options: [
      { text: `Pemanggilnya bukan browser, tapi layanan`, correct: true, why: `Penyedia layanan memverifikasi keaslian lewat tanda tangan sendiri.` },
      { text: `Webhook tidak mengubah data apa pun di app`, correct: false, why: `Webhook justru sering mengubah data; yang beda adalah pemanggilnya.` },
      { text: `Webhook tidak memakai koneksi HTTPS sama sekali`, correct: false, why: `Pengecualian berlaku karena pemanggil non-browser, bukan soal HTTPS.` },
      { text: `Cookie admin tidak berlaku di request webhook`, correct: false, why: `Alasannya bukan soal cookie; browser memang tidak terlibat di sini.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["07"] = [
  {
    q: `Kamu membuka URL halaman admin langsung di browser. Respons seperti apa yang kamu terima?`,
    options: [
      { text: `Halaman penuh dengan layout dan &lt;html&gt;`, correct: true, why: `Navigasi biasa dapat halaman utuh karena browser butuh layout lengkap.` },
      { text: `Fragmen HTML potongan kecil tanpa layout`, correct: false, why: `Itu jawaban untuk request HTMX, bukan untuk buka URL langsung.` },
      { text: `Data JSON berisi daftar course dan batch aktif`, correct: false, why: `Halaman admin dirender sebagai HTML, bukan dikirim sebagai JSON.` },
      { text: `Halaman penuh tanpa layout dan tanpa isi`, correct: false, why: `Halaman penuh justru memakai layout dan mengisi bagian content.` }
    ]
  },
  {
    q: `Request yang dikirim HTMX ke rute yang sama sebaiknya dijawab dengan apa?`,
    options: [
      { text: `Fragmen HTML berupa potongan tanpa layout`, correct: true, why: `HTMX cuma menukar target kecil, jadi kirim potongan HTML saja.` },
      { text: `Halaman penuh lengkap dengan layout dan isi`, correct: false, why: `Kalau dikirim utuh, layout ikut masuk ke dalam target kecil itu.` },
      { text: `Berkas CSS baru untuk mengganti tampilan`, correct: false, why: `Respons HTMX berisi HTML pengganti, bukan stylesheet baru.` },
      { text: `JSON berisi baris tabel yang sudah dihapus`, correct: false, why: `HTMX memasang HTML ke target, jadi JSON tidak akan tampil.` }
    ]
  },
  {
    q: `Header apa yang ditambahkan HTMX otomatis agar handler tahu ini request HTMX?`,
    options: [
      { text: `Header HX-Request yang dikirim otomatis`, correct: true, why: `HX-Request dipakai handler untuk memilih fragmen atau halaman penuh.` },
      { text: `Header HX-Redirect yang dikirim otomatis`, correct: false, why: `HX-Redirect itu header respons dari server, bukan penanda request.` },
      { text: `Header HX-Trigger yang dikirim otomatis`, correct: false, why: `HX-Trigger dikirim server untuk memicu event di browser klien.` },
      { text: `Header Location yang dikirim otomatis`, correct: false, why: `Location dipakai pada redirect biasa, bukan penanda request HTMX.` }
    ]
  },
  {
    q: `Apa fungsi {{define "content"}} di dalam berkas template halaman?`,
    options: [
      { text: `Mendefinisikan potongan bernama content`, correct: true, why: `Layout nanti memanggil potongan itu lewat aksi template content.` },
      { text: `Memanggil potongan content dari layout`, correct: false, why: `Pemanggilan dilakukan aksi template content, bukan define.` },
      { text: `Menutup definisi template yang sedang dibuka`, correct: false, why: `Yang menutup definisi adalah aksi end di akhir blok template.` },
      { text: `Mengirim data halaman ke potongan content`, correct: false, why: `Pengiriman data terjadi saat aksi template dipanggil dengan titik.` }
    ]
  },
  {
    q: `Di layout, aksi {{template "content" .}} dipakai untuk apa?`,
    options: [
      { text: `Memanggil potongan content sambil memberi data`, correct: true, why: `Tanda titik meneruskan data halaman ke potongan yang dipanggil.` },
      { text: `Mendefinisikan potongan content yang baru di sini`, correct: false, why: `Definisi potongan memakai aksi define, bukan aksi template.` },
      { text: `Menghapus potongan content dari memori`, correct: false, why: `Aksi template tidak menghapus apa pun, ia merender potongan.` },
      { text: `Membuat berkas template content yang baru`, correct: false, why: `Template tidak membuat berkas; berkas dibuat di luar template.` }
    ]
  },
  {
    q: `Kenapa nama template memakai path penuh seperti templates/admin/course/index.html?`,
    options: [
      { text: `Agar content halaman lain tidak saling menimpa`, correct: true, why: `Nama unik mencegah definisi content satu halaman menimpa halaman lain.` },
      { text: `Agar browser bisa menemukan berkas template itu`, correct: false, why: `Browser tidak membaca berkas template; server yang merendernya.` },
      { text: `Agar Go bisa mengompilasi template jauh lebih cepat`, correct: false, why: `Panjang nama tidak berpengaruh pada kecepatan kompilasi template.` },
      { text: `Agar folder template bisa dipindah tanpa diubah`, correct: false, why: `Path penuh justru ikut berubah kalau foldernya dipindahkan.` }
    ]
  },
  {
    q: `RedirectOrHX dipanggil untuk request biasa. Respons apa yang keluar dari server?`,
    options: [
      { text: `Status 303 dengan header Location tujuan`, correct: true, why: `Request biasa mendapat 303, lalu browser mengikuti header Location.` },
      { text: `Status 200 dengan header HX-Redirect tujuan`, correct: false, why: `Kombinasi itu untuk request HTMX, bukan untuk request biasa.` },
      { text: `Status 302 dengan body berisi halaman penuh`, correct: false, why: `Repo memakai 303 dan mengirim body kosong, bukan halaman penuh.` },
      { text: `Status 204 dengan header HX-Trigger tujuan`, correct: false, why: `204 dipakai untuk respons tanpa isi, bukan untuk redirect biasa.` }
    ]
  },
  {
    q: `RedirectOrHX dipanggil untuk request HTMX. Respons apa yang keluar dari server?`,
    options: [
      { text: `Status 200 tanpa body plus header HX-Redirect`, correct: true, why: `HTMX membaca HX-Redirect lalu memindahkan browser ke URL tujuan.` },
      { text: `Status 303 dengan header Location ke halaman tujuan`, correct: false, why: `Redirect biasa akan menukar target dengan halaman penuh, bukan pindah.` },
      { text: `Status 500 dengan fragmen pesan kesalahan`, correct: false, why: `Redirect sukses bukan error, jadi tidak dikirim status 500.` },
      { text: `Status 422 dengan fragmen form validasi`, correct: false, why: `422 dipakai saat validasi gagal, bukan saat redirect berhasil.` }
    ]
  },
  {
    q: `HTMX menerima header HX-Redirect dari server. Apa yang dilakukan browser?`,
    options: [
      { text: `Seluruh browser pindah ke URL yang dituju`, correct: true, why: `HX-Redirect memindahkan halaman penuh, bukan cuma menukar target.` },
      { text: `Target kecil di halaman ditukar dengan fragmen`, correct: false, why: `Penukaran target terjadi pada respons biasa, bukan pada redirect ini.` },
      { text: `Halaman dimuat ulang di posisi yang sama persis`, correct: false, why: `Browser berpindah ke URL tujuan, bukan mengulang halaman lama.` },
      { text: `Form dikirim ulang tanpa persetujuan pengguna`, correct: false, why: `HX-Redirect hanya memindahkan alamat, tidak mengirim form lagi.` }
    ]
  },
  {
    q: `Kenapa fragmen validasi 422 butuh konfigurasi htmx-config tambahan di layout?`,
    options: [
      { text: `Karena bawaan HTMX tidak menukar respons 4xx`, correct: true, why: `Tanpa konfigurasi, fragmen error tidak dipasang ke dalam form.` },
      { text: `Karena browser memblokir seluruh respons 422 dari server`, correct: false, why: `Browser tetap menerima 422; aturan penukaran datang dari HTMX.` },
      { text: `Karena Echo menolak mengirim status 422`, correct: false, why: `Echo bisa mengirim status apa pun; masalahnya ada di sisi HTMX.` },
      { text: `Karena template Go gagal render status 422`, correct: false, why: `Template tidak peduli status HTTP; handler yang menentukan status.` }
    ]
  },
  {
    q: `Menurut konfigurasi responseHandling, bagaimana respons 204 diperlakukan?`,
    options: [
      { text: `Tidak ditukar ke halaman karena swap false`, correct: true, why: `204 berarti tanpa isi, jadi pertukaran halaman dimatikan untuk kode ini.` },
      { text: `Ditukar seperti respons sukses lainnya oleh HTMX`, correct: false, why: `Blok 204 justru diberi swap false, berbeda dari rentang 2xx lain.` },
      { text: `Dianggap error global dan ditandai merah`, correct: false, why: `Yang dianggap error global adalah kelompok kode 4xx dan 5xx lain.` },
      { text: `Memicu browser pindah ke halaman baru`, correct: false, why: `Perpindahan browser butuh header HX-Redirect dari server.` }
    ]
  },
  {
    q: `Bagaimana pesan flash berpindah dari satu request ke request berikutnya?`,
    options: [
      { text: `Disimpan di cookie lalu dihapus saat dibaca`, correct: true, why: `Cookie ikut browser, jadi pesan sampai ke halaman sesudah redirect.` },
      { text: `Disimpan di variabel global dalam server`, correct: false, why: `Variabel global hilang saat server dijalankan ulang dan tidak per-browser.` },
      { text: `Disimpan di URL sebagai query string panjang`, correct: false, why: `Pesan flash tidak ditempel di URL; ia disimpan di cookie browser.` },
      { text: `Disimpan di tabel database khusus flash`, correct: false, why: `Repo memakai cookie untuk flash, bukan tabel database terpisah.` }
    ]
  },
  {
    q: `Kenapa flash memakai cookie, bukan variabel global di dalam proses server?`,
    options: [
      { text: `HTTP tanpa state, sedangkan cookie ikut browser`, correct: true, why: `Cookie mengikuti penggunanya, jadi pesan tetap benar walau server restart.` },
      { text: `Cookie lebih cepat dibaca daripada variabel biasa`, correct: false, why: `Kecepatan bukan alasannya; yang penting pesan ikut browser pengguna.` },
      { text: `Variabel global tidak bisa diakses handler lain`, correct: false, why: `Variabel global justru bisa diakses semua handler di proses itu.` },
      { text: `Cookie bisa menyimpan teks sepanjang apa saja`, correct: false, why: `Cookie punya batas ukuran, jadi kapasitas bukan alasan pilihannya.` }
    ]
  },
  {
    q: `Kenapa cookie flash diberi MaxAge 60 detik dan dihapus saat sudah dibaca?`,
    options: [
      { text: `Agar pesan lama tidak muncul lagi di kunjungan berikut`, correct: true, why: `Umur pendek plus penghapusan saat dibaca mencegah pesan tampil dua kali.` },
      { text: `Agar pesan bisa tampil di banyak halaman sekaligus`, correct: false, why: `Justru sebaliknya: pesan tampil sekali, lalu cookie-nya dibuang.` },
      { text: `Agar browser menyimpan pesan itu selama satu hari penuh`, correct: false, why: `MaxAge 60 berarti 60 detik, jauh lebih pendek dari satu hari.` },
      { text: `Agar server bisa membaca pesan tanpa bantuan browser`, correct: false, why: `Cookie tetap dikirim browser; server tidak membaca sendiri.` }
    ]
  },
  {
    q: `BuildPage memanggil TakeFlash. Apa akibatnya untuk halaman penuh?`,
    options: [
      { text: `Halaman penuh otomatis membawa pesan yang menunggu`, correct: true, why: `Setiap halaman penuh ikut membaca flash, lalu menampilkannya sekali.` },
      { text: `Halaman penuh kehilangan pesan yang sudah tersimpan`, correct: false, why: `Pesan tidak hilang sebelum ditampilkan; ia dibaca lalu dibersihkan.` },
      { text: `Pesan flash dikirim lewat header HX-Trigger saja`, correct: false, why: `HX-Trigger dipakai untuk toast, bukan untuk flash di halaman penuh.` },
      { text: `Pesan flash disimpan ulang ke tabel course`, correct: false, why: `Flash tidak menyentuh database; ia cuma nilai di cookie browser.` }
    ]
  },
  {
    q: `Untuk aksi hapus baris, kenapa error diarahkan ke #flash lewat HX-Retarget?`,
    options: [
      { text: `Agar baris tabel tidak tertimpa pesan error`, correct: true, why: `Pertukaran dipindah ke area flash supaya baris tetap di tempatnya.` },
      { text: `Agar baris tabel ikut terhapus saat error muncul`, correct: false, why: `Saat error, baris harus tetap ada; itu sebabnya target dipindahkan.` },
      { text: `Agar form validasi muncul di dalam baris itu`, correct: false, why: `Aksi hapus tidak punya form validasi di dalam barisnya.` },
      { text: `Agar browser pindah ke halaman daftar course`, correct: false, why: `Perpindahan halaman butuh HX-Redirect, bukan retarget biasa.` }
    ]
  },
  {
    q: `Kenapa failedFragment sengaja memakai teks statis, tanpa data dari pengguna?`,
    options: [
      { text: `Fragmen dirangkai sebagai string, data mentah rawan XSS`, correct: true, why: `Data yang tidak di-escape bisa disisipi skrip saat dirangkai manual.` },
      { text: `Fragmen dikirim sebagai JSON sehingga teksnya tetap`, correct: false, why: `Fragmen error dikirim sebagai HTML, bukan sebagai muatan JSON.` },
      { text: `Template Go menolak menerima data yang bertipe string mentah`, correct: false, why: `Template Go bisa menerima string; itu bukan alasan teks statis.` },
      { text: `Pesan statis lebih mudah diterjemahkan ke bahasa lain`, correct: false, why: `Alasan utamanya keamanan escape, bukan kemudahan terjemahan.` }
    ]
  },
  {
    q: `Apa arti hx-target="closest tr" pada form hapus di dalam tabel?`,
    options: [
      { text: `Menukar baris tabel terdekat dengan respons`, correct: true, why: `Target dicari ke atas sampai elemen tr, lalu diganti respons server.` },
      { text: `Menukar seluruh tabel dengan halaman penuh`, correct: false, why: `Targetnya cuma satu baris terdekat, bukan seluruh elemen tabel.` },
      { text: `Menukar tombol hapus dengan pesan konfirmasi`, correct: false, why: `Konfirmasi datang dari hx-confirm, bukan dari target pertukaran.` },
      { text: `Menukar elemen form dengan fragmen error`, correct: false, why: `Form tetap di tempat; yang ditukar adalah baris tabelnya.` }
    ]
  },
  {
    q: `Kenapa form hapus tetap diberi method dan action padahal sudah ada hx-post?`,
    options: [
      { text: `Agar form tetap bisa dikirim tanpa JavaScript aktif`, correct: true, why: `Atribut hx hanya peningkatan; tanpa JS form tetap berjalan normal.` },
      { text: `Agar HTMX bisa membaca atribut hx tanpa error`, correct: false, why: `HTMX tidak butuh method dan action untuk membaca atribut hx.` },
      { text: `Agar browser mengirim dua request sekaligus ke server`, correct: false, why: `Satu klik mengirim satu request; ini bukan alasan atributnya ada.` },
      { text: `Agar server menolak request tanpa header HX-Request`, correct: false, why: `Server tidak menolak request biasa; ia memilih halaman penuh.` }
    ]
  },
  {
    q: `Apa efek hx-disabled-elt="find button[type=submit]" saat request berjalan?`,
    options: [
      { text: `Tombol submit dinonaktifkan selama menunggu respons`, correct: true, why: `Pengguna tidak bisa mengklik dua kali saat request masih berjalan.` },
      { text: `Tombol submit dihapus dari halaman setelah diklik sekali`, correct: false, why: `Tombol hanya dinonaktifkan sementara, lalu aktif kembali setelahnya.` },
      { text: `Tombol submit berubah warna jadi merah terang`, correct: false, why: `Atribut ini mengatur status aktif tombol, bukan warna tampilannya.` },
      { text: `Tombol submit mengirim dua kali ke rute yang sama`, correct: false, why: `Justru sebaliknya, tombol dimatikan untuk mencegah kiriman ganda.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["08"] = [
  {
    q: `Tes service memakai repository palsu. Jadi database digantikan oleh apa?`,
    options: [
      { text: `Repository palsu yang mengisi data di memori`, correct: true, why: `Fake repository meniru perilaku repo asli tanpa koneksi database.` },
      { text: `PostgreSQL sungguhan yang dijalankan di lokal`, correct: false, why: `Itu bahan integration test, bukan unit test service yang cepat.` },
      { text: `Server tiruan yang menjawab lewat protokol HTTP`, correct: false, why: `Unit test service memanggil repo langsung, tidak lewat HTTP.` },
      { text: `Database SQLite kecil yang dibuat sementara`, correct: false, why: `Tes service tidak membuka database apa pun; semua data di memori.` }
    ]
  },
  {
    q: `Integration test proyek ini dijalankan terhadap apa?`,
    options: [
      { text: `PostgreSQL sungguhan yang sudah disiapkan`, correct: true, why: `Tes integrasi butuh database nyata untuk menguji SQL dan constraint.` },
      { text: `Repository palsu yang berisi data contoh`, correct: false, why: `Repository palsu dipakai di unit test, bukan di tes integrasi.` },
      { text: `Database SQLite yang dibuat di dalam memori`, correct: false, why: `Harness integrasi memakai PostgreSQL, bukan SQLite di memori.` },
      { text: `Server tiruan tanpa koneksi ke database`, correct: false, why: `Tanpa database, SQL dan transaksi tidak bisa dibuktikan bekerja.` }
    ]
  },
  {
    q: `Selain aturan bisnis, apa yang dibuktikan oleh tes integrasi?`,
    options: [
      { text: `SQL, constraint, dan transaksi bekerja bersama`, correct: true, why: `Tes integrasi menjalankan rantai utuh sampai ke database nyata.` },
      { text: `Kecepatan render template di browser milik pengguna`, correct: false, why: `Kecepatan render di browser bukan urusan tes integrasi backend.` },
      { text: `Tampilan halaman di berbagai ukuran layar`, correct: false, why: `Itu pekerjaan uji tampilan, sedangkan tes integrasi menguji data.` },
      { text: `Jumlah baris kode yang dijalankan tiap rute`, correct: false, why: `Tes integrasi tidak mengukur cakupan baris kode per rute.` }
    ]
  },
  {
    q: `Kenapa service bisa menerima fake repository tanpa mengubah kode service?`,
    options: [
      { text: `Karena NewService menerima interface, bukan struct konkret`, correct: true, why: `Selama fake memenuhi method interface itu, ia diterima apa adanya.` },
      { text: `Karena fake repository dibuat dari salinan struct asli`, correct: false, why: `Fake ditulis sendiri sebagai tipe baru, bukan salinan struct asli.` },
      { text: `Karena Go mengubah tipe fake menjadi tipe asli saat runtime`, correct: false, why: `Go tidak mengubah tipe; yang dipakai adalah kesesuaian interface.` },
      { text: `Karena repository asli tidak diimpor oleh kode service`, correct: false, why: `Service tidak mengimpor repo konkret justru karena memakai interface.` }
    ]
  },
  {
    q: `Handler test memakai paket standar apa untuk menangkap respons tanpa server?`,
    options: [
      { text: `Paket httptest dengan ResponseRecorder`, correct: true, why: `ResponseRecorder merekam status, header, dan body tanpa membuka port.` },
      { text: `Paket net/http dengan server HTTP sungguhan`, correct: false, why: `Server sungguhan butuh port dan proses, sedangkan tes cukup rekaman.` },
      { text: `Paket testing dengan berkas HTML asli`, correct: false, why: `Paket testing hanya alat dasar; perekam respons ada di httptest.` },
      { text: `Paket echo dengan middleware bawaannya`, correct: false, why: `Middleware tidak merekam respons; ia memproses request yang lewat.` }
    ]
  },
  {
    q: `Renderer palsu renderRekam menyimpan apa saja saat handler memanggilnya?`,
    options: [
      { text: `Nama template dan data yang dikirim handler`, correct: true, why: `Dua nilai itu yang diperiksa tes, tanpa merender HTML sungguhan.` },
      { text: `Status HTTP dan header respons dari handler`, correct: false, why: `Status dan header dibaca dari ResponseRecorder, bukan dari renderer.` },
      { text: `Isi HTML akhir yang siap ditampilkan ke pengguna`, correct: false, why: `Renderer palsu hanya menulis "ok", jadi HTML akhir tidak dibuat.` },
      { text: `Nilai cookie dan isi sesi pengguna yang aktif`, correct: false, why: `Cookie dan sesi tidak disentuh oleh renderer palsu ini.` }
    ]
  },
  {
    q: `Tiga hal apa yang diperiksa pada handler test menurut halaman ini?`,
    options: [
      { text: `Status, template, dan isi data respons`, correct: true, why: `Ketiganya kontrak antara handler dan tampilan yang dipakai frontend.` },
      { text: `Warna tombol, ukuran font, dan tata letaknya`, correct: false, why: `Itu urusan tampilan visual, bukan kontrak yang diuji handler.` },
      { text: `Jumlah query, indeks, dan waktu eksekusi SQL`, correct: false, why: `Soal query dan indeks diuji di lapisan repository atau integrasi.` },
      { text: `Port, nama host, dan sertifikat TLS server`, correct: false, why: `Handler test berjalan tanpa server, jadi hal itu tidak diperiksa.` }
    ]
  },
  {
    q: `Kenapa handler test tidak perlu berkas HTML template yang sungguhan?`,
    options: [
      { text: `Karena renderer palsu cuma mencatat nama template`, correct: true, why: `Tes hanya butuh tahu template mana yang dipilih dan data apa isinya.` },
      { text: `Karena handler test membaca template dari internet`, correct: false, why: `Tes berjalan lokal dan tidak mengunduh template dari mana pun.` },
      { text: `Karena template Go memang tidak dipakai oleh handler mana pun`, correct: false, why: `Di aplikasi nyata handler tetap memilih template untuk dirender.` },
      { text: `Karena berkas HTML dihapus sebelum tes dijalankan`, correct: false, why: `Berkas template tidak dihapus; tes memang tidak membutuhkannya.` }
    ]
  },
  {
    q: `Apa efek memanggil t.Fatalf di tengah sebuah tes?`,
    options: [
      { text: `Menandai tes gagal lalu menghentikannya`, correct: true, why: `Tes berhenti saat itu karena langkah berikutnya tidak bisa dipercaya.` },
      { text: `Menandai tes gagal tetapi langkah berikut tetap jalan`, correct: false, why: `Untuk melanjutkan setelah gagal, yang dipakai adalah t.Errorf.` },
      { text: `Mengulang tes dari langkah paling awal lagi`, correct: false, why: `Tidak ada pengulangan otomatis; tes langsung berhenti di titik itu.` },
      { text: `Melewati tes ini tanpa menandainya sebagai gagal`, correct: false, why: `Melewati tes tanpa gagal dilakukan t.Skip, bukan t.Fatalf.` }
    ]
  },
  {
    q: `Kenapa t.Fatalf dipakai tepat setelah pemanggilan List mengembalikan error?`,
    options: [
      { text: `Langkah berikutnya tak bisa dipercaya hasilnya`, correct: true, why: `Kalau List gagal, data hasilnya belum tentu valid untuk diperiksa.` },
      { text: `Karena error berarti kode tesnya salah tulis`, correct: false, why: `Error bisa datang dari kode aplikasi; tes justru melaporkannya.` },
      { text: `Karena hasil pemanggilan List tidak dipakai di langkah itu`, correct: false, why: `Hasil List justru dipakai, jadi harus dipastikan dulu tidak error.` },
      { text: `Karena Go berhenti sendiri setiap kali ada error`, correct: false, why: `Go tidak berhenti karena error biasa; tes harus memutuskan sendiri.` }
    ]
  },
  {
    q: `Untuk apa context.Background() dipakai di dalam tes?`,
    options: [
      { text: `Memberi context kosong untuk tes tanpa request`, correct: true, why: `Tes tidak terikat request HTTP, jadi cukup context dasar yang kosong.` },
      { text: `Membatalkan semua query yang sedang berjalan`, correct: false, why: `Pembatalan butuh context dengan cancel, bukan context kosong ini.` },
      { text: `Menyimpan nilai session pengguna selama tes`, correct: false, why: `Session disimpan di cookie atau store, bukan di context dasar.` },
      { text: `Membuka koneksi database baru setiap tes dijalankan`, correct: false, why: `Context hanya membawa sinyal dan nilai, bukan koneksi database.` }
    ]
  },
  {
    q: `Harness integration test menyiapkan database dengan cara apa?`,
    options: [
      { text: `Membuat ulang database dan menerapkan migrasi`, correct: true, why: `Database test dibuat bersih, lalu semua migrasi dijalankan dari awal.` },
      { text: `Membaca salinan database development yang sudah ada`, correct: false, why: `Harness tidak menyalin database development; ia membuat yang baru.` },
      { text: `Membiarkan tabel terisi data dari tes sebelumnya`, correct: false, why: `Tabel dikosongkan dulu supaya tiap tes mulai dari keadaan bersih.` },
      { text: `Memakai database produksi supaya datanya nyata`, correct: false, why: `Database produksi tidak boleh dipakai; risikonya data asli terhapus.` }
    ]
  },
  {
    q: `Kenapa harness menolak nama database yang tidak mengandung "_test"?`,
    options: [
      { text: `Karena harness menghapus dan membuat database`, correct: true, why: `Tanpa pengaman nama, konfigurasi salah bisa menghapus DB development.` },
      { text: `Karena PostgreSQL menolak nama tanpa akhiran itu`, correct: false, why: `PostgreSQL menerima nama apa pun; aturan ini datang dari harness.` },
      { text: `Karena nama yang panjang membuat query jadi lambat`, correct: false, why: `Panjang nama database tidak memengaruhi kecepatan query SQL.` },
      { text: `Karena sqlc butuh akhiran test saat generate kode`, correct: false, why: `sqlc membaca query dan skema, tidak peduli nama database test.` }
    ]
  },
  {
    q: `Setelah error kuota muncul, kenapa tes membaca ulang tabel batches?`,
    options: [
      { text: `Untuk memastikan isi tabel quota tidak ikut berubah`, correct: true, why: `Tes membuktikan janji "tanpa mengubah data", bukan cuma ada error.` },
      { text: `Untuk memastikan jenis error yang muncul memang sudah benar`, correct: false, why: `Jenis error sudah dicek errors.Is; pembacaan ulang untuk data.` },
      { text: `Untuk mengisi ulang data batch yang terhapus`, correct: false, why: `Tes hanya membaca; ia tidak menulis ulang data yang hilang.` },
      { text: `Untuk mengukur berapa lama query itu berjalan`, correct: false, why: `Waktu eksekusi query tidak diukur oleh tes aturan bisnis ini.` }
    ]
  },
  {
    q: `Kenapa tes integrasi dilewati saat TEST_DATABASE_URL masih kosong?`,
    options: [
      { text: `Agar go test ./... tetap hijau di mesin tanpa DB`, correct: true, why: `needDB melewati tesnya, jadi mesin tanpa PostgreSQL tidak gagal.` },
      { text: `Agar tes unit ikut dilewati saat mesin sedang sibuk`, correct: false, why: `Tes unit tetap jalan; yang dilewati hanya tes yang butuh DB.` },
      { text: `Agar CI tidak perlu menyiapkan database sama sekali`, correct: false, why: `Job CI khusus justru menyiapkan database lalu menjalankan tesnya.` },
      { text: `Agar developer tidak perlu memasang Go di laptop`, correct: false, why: `Go tetap dibutuhkan; yang bisa tidak ada hanyalah database.` }
    ]
  },
  {
    q: `Kalau tes cuma memeriksa "ada error", apa yang sebenarnya terlewat?`,
    options: [
      { text: `Jenis error dan pesan yang dilihat pengguna`, correct: true, why: `Jenis dan pesan error juga bagian dari kontrak dengan pengguna.` },
      { text: `Jumlah baris kode yang dieksekusi oleh tiap tes`, correct: false, why: `Cakupan baris kode bukan pengganti pemeriksaan jenis error.` },
      { text: `Nama variabel yang dipakai di dalam tes`, correct: false, why: `Nama variabel tidak berpengaruh pada benar atau salahnya tes.` },
      { text: `Waktu tunggu server saat menjalankan tes`, correct: false, why: `Durasi tes bukan hal yang diperiksa saat memvalidasi error.` }
    ]
  },
  {
    q: `Kenapa satu tes sebaiknya menjawab satu pertanyaan saja?`,
    options: [
      { text: `Agar pesan gagalnya jelas saat tes memerah`, correct: true, why: `Kalau tes sempit, penyebab gagal langsung terbaca dari pesannya.` },
      { text: `Agar tesnya selesai lebih cepat di mesin yang lambat`, correct: false, why: `Kecepatan bukan alasan utamanya; kejelasan pesan gagal yang utama.` },
      { text: `Agar Go tidak perlu mengompilasi paket tes itu lagi`, correct: false, why: `Go tetap mengompilasi paket tes, berapa pun jumlah tes di dalamnya.` },
      { text: `Agar kode tes jadi lebih panjang dan lebih rinci`, correct: false, why: `Tes yang sempit biasanya lebih pendek, bukan lebih panjang.` }
    ]
  },
  {
    q: `Fungsi apa yang dipakai untuk memastikan error bertipe ValidationError?`,
    options: [
      { text: `errors.As lalu periksa isi variabel target`, correct: true, why: `errors.As mengisi variabel target kalau jenis error-nya cocok.` },
      { text: `errors.Is dengan nilai error pembanding yang sama`, correct: false, why: `errors.Is membandingkan nilai error, bukan mengambil jenisnya.` },
      { text: `t.Fatalf dengan pesan error yang sudah jelas`, correct: false, why: `t.Fatalf hanya menghentikan tes; ia tidak memeriksa jenis error.` },
      { text: `fmt.Errorf dengan format persen v dan persen w`, correct: false, why: `fmt.Errorf membungkus error baru, bukan memeriksa jenisnya.` }
    ]
  },
  {
    q: `Apa yang dibuktikan repository test dan tidak disentuh unit test service?`,
    options: [
      { text: `Pemetaan error driver ke error apperr`, correct: true, why: `Repo menerjemahkan error driver database menjadi error aplikasi.` },
      { text: `Aturan validasi judul dan level pada course`, correct: false, why: `Validasi judul dan level adalah tugas service, diuji di unit test.` },
      { text: `Pemilihan template dan status di handler`, correct: false, why: `Pemilihan template dan status diperiksa oleh handler test.` },
      { text: `Penghitungan kuota di dalam service`, correct: false, why: `Penghitungan kuota ada di service dan diuji tanpa database.` }
    ]
  },
  {
    q: `Di folder mana kumpulan integration test proyek ini disimpan?`,
    options: [
      { text: `Folder tests/integration di akar repo`, correct: true, why: `Halaman ini menyebut tests/integration sebagai lokasi tes integrasi.` },
      { text: `Folder internal/course berisi tes service`, correct: false, why: `Folder itu untuk unit test dan handler test per modul.` },
      { text: `Folder generated/db hasil generate sqlc`, correct: false, why: `Folder itu berisi kode hasil generate, bukan berkas tes.` },
      { text: `Folder queries berisi berkas SQL mentah`, correct: false, why: `Folder queries menyimpan query sqlc, bukan tes integrasi.` }
    ]
  }
];

window.PAHAM_BANKS = window.PAHAM_BANKS || {};
window.PAHAM_BANKS["09"] = [
  {
    q: `Perintah mana yang menyalakan seluruh stack dan membangun ulang image bila perlu?`,
    options: [
      { text: `docker compose up -d --build`, correct: true, why: `Perintah ini menyalakan semua layanan di latar belakang sambil build.` },
      { text: `docker compose start -d --build`, correct: false, why: `start hanya menjalankan container yang sudah ada, tanpa build.` },
      { text: `docker run up -d --build app`, correct: false, why: `docker run menjalankan satu container, bukan seluruh stack.` },
      { text: `docker compose down -d --build`, correct: false, why: `down justru menghentikan stack, bukan menyalakannya.` }
    ]
  },
  {
    q: `Apa arti flag -d pada perintah docker compose up -d?`,
    options: [
      { text: `Berjalan di latar belakang, terminal bebas`, correct: true, why: `Dengan -d container hidup di background dan terminal bisa dipakai lagi.` },
      { text: `Berjalan di depan sehingga terminal ikut tertahan`, correct: false, why: `Itu perilaku tanpa -d; terminal akan menempel pada log container.` },
      { text: `Membangun ulang image dari Dockerfile`, correct: false, why: `Itu tugas flag --build, bukan flag -d yang dipakai di sini.` },
      { text: `Menghapus container lama sebelum mulai`, correct: false, why: `Penghapusan container dilakukan perintah down, bukan flag -d.` }
    ]
  },
  {
    q: `Apa arti flag --build saat menyalakan stack?`,
    options: [
      { text: `Membangun ulang image bila ada perubahan`, correct: true, why: `Image dibangun lagi kalau Dockerfile atau dependency ikut berubah.` },
      { text: `Menjalankan build Go tanpa menjalankan server`, correct: false, why: `Server tetap jalan; --build hanya soal membangun image container.` },
      { text: `Mengunduh image terbaru dari registry pusat`, correct: false, why: `Itu pull, sedangkan --build menyusun image dari Dockerfile lokal.` },
      { text: `Membuat database baru berisi data contoh`, correct: false, why: `Pengisian data contoh dilakukan task seed, bukan flag ini.` }
    ]
  },
  {
    q: `Perintah mana yang dipakai untuk mengecek apakah server sudah hidup?`,
    options: [
      { text: `curl -s http://localhost:8080/health`, correct: true, why: `Rute /health mengembalikan JSON status server dan database.` },
      { text: `curl -s http://localhost:8080/templates`, correct: false, why: `Rute itu tidak ada di daftar; pemeriksaan memakai /health.` },
      { text: `curl -s http://localhost:5432/health`, correct: false, why: `Port 5432 milik PostgreSQL, bukan server aplikasi Go.` },
      { text: `curl -s http://localhost:3000/health`, correct: false, why: `Aplikasi berjalan di port 8080, bukan di port 3000.` }
    ]
  },
  {
    q: `Langkah pertama apa yang dijalankan container saat start?`,
    options: [
      { text: `go mod tidy memastikan dependency sesuai`, correct: true, why: `Dependency dirapikan dulu sebelum kode di-generate dan dijalankan.` },
      { text: `go tool sqlc generate membuat kode query`, correct: false, why: `sqlc jalan setelah go mod tidy, karena butuh dependency siap.` },
      { text: `go tool goose up menerapkan semua migrasi`, correct: false, why: `Migrasi jalan setelah kode hasil sqlc selesai dibuat.` },
      { text: `go tool air menyalakan server dengan reload`, correct: false, why: `Server dinyalakan paling akhir, setelah migrasi diterapkan.` }
    ]
  },
  {
    q: `Apa yang dihasilkan perintah go tool sqlc generate?`,
    options: [
      { text: `Folder generated/db dari query dan skema`, correct: true, why: `Kode Go dibuat dari berkas query dan skema database proyek.` },
      { text: `Folder migrations dari berkas migrasi`, correct: false, why: `Folder migrasi dibuat goose, bukan oleh generate sqlc.` },
      { text: `Berkas Dockerfile baru untuk image app`, correct: false, why: `Dockerfile ditulis manual, tidak dihasilkan sqlc.` },
      { text: `Berkas tes integrasi di dalam tests/integration`, correct: false, why: `Tes integrasi ditulis manusia, bukan hasil generate sqlc.` }
    ]
  },
  {
    q: `Apa fungsi perintah go tool goose ... up saat start?`,
    options: [
      { text: `Menerapkan migrasi yang belum dijalankan`, correct: true, why: `Migrasi yang masih tertunda dijalankan supaya skema database terbaru.` },
      { text: `Membuat berkas migrasi baru dari skema database`, correct: false, why: `Pembuatan berkas migrasi memakai task goose:create, bukan up.` },
      { text: `Mengembalikan migrasi terakhir ke keadaan bawah`, correct: false, why: `Itu arah down, sedangkan up justru menerapkan migrasi ke atas.` },
      { text: `Menghapus seluruh tabel yang sudah ada di database`, correct: false, why: `goose up tidak menghapus tabel; ia hanya menerapkan perubahan.` }
    ]
  },
  {
    q: `Apa itu hot reload yang diberikan go tool air?`,
    options: [
      { text: `Server restart otomatis saat kode berubah`, correct: true, why: `Air memantau berkas lalu menyalakan ulang server tanpa kamu sentuh.` },
      { text: `Database ikut terisi ulang setiap kali start`, correct: false, why: `Pengisian data contoh pakai task seed, bukan efek hot reload.` },
      { text: `Browser memuat ulang halaman tiap detik`, correct: false, why: `Air bekerja di sisi server Go, bukan mengatur browser kamu.` },
      { text: `Template dirender ulang tanpa proses server`, correct: false, why: `Server tetap berjalan; air hanya memicu restart saat kode berubah.` }
    ]
  },
  {
    q: `Kalau salah satu langkah start gagal, apa yang terjadi pada container?`,
    options: [
      { text: `Container berhenti, log tunjukkan langkahnya`, correct: true, why: `Container berhenti di langkah yang gagal, jadi log menunjukkan sebabnya.` },
      { text: `Container tetap hidup dan langkah itu dilewati`, correct: false, why: `Langkah tidak dilewati; kegagalan menghentikan rangkaian start.` },
      { text: `Server tetap jalan dengan memakai data lama`, correct: false, why: `Server belum sempat jalan kalau langkah sebelumnya gagal.` },
      { text: `Docker mengulang langkah itu tanpa henti`, correct: false, why: `Container berhenti, bukan mengulang langkah yang gagal terus.` }
    ]
  },
  {
    q: `Health check mengembalikan 503. Isi responsnya seperti apa?`,
    options: [
      { text: `503 dengan nilai database disconnected`, correct: true, why: `Server hidup tetapi database tidak terjangkau, jadi status jadi 503.` },
      { text: `200 dengan nilai database connected`, correct: false, why: `Itu respons sehat; 503 justru menandakan database bermasalah.` },
      { text: `404 karena rute health tidak ditemukan`, correct: false, why: `Rute /health ada; 404 berarti alamatnya salah ketik.` },
      { text: `500 karena server gagal menyusun JSON respons`, correct: false, why: `Server masih bisa menyusun JSON; masalahnya di koneksi database.` }
    ]
  },
  {
    q: `Apa aturan soal berkas .env di repo ini?`,
    options: [
      { text: `Jangan dibaca, diubah, atau ditampilkan isinya`, correct: true, why: `Berkas itu milik pemilik repo dan isinya berisi rahasia.` },
      { text: `Boleh dibuka untuk melihat contoh nilainya`, correct: false, why: `Berkas itu tidak boleh dibaca, walau cuma untuk melihat isinya.` },
      { text: `Harus di-commit agar seluruh tim memakai nilai yang sama`, correct: false, why: `Nilai rahasia tidak di-commit; tiap orang menyiapkan sendiri.` },
      { text: `Boleh ditampilkan selama tokennya disensor`, correct: false, why: `Menampilkan isinya tetap dilarang, walau sebagian disensor.` }
    ]
  },
  {
    q: `Perintah mana yang dipakai untuk mengisi data contoh development?`,
    options: [
      { text: `task seed untuk mengisi data contoh`, correct: true, why: `task seed mengisi database development dengan data contoh.` },
      { text: `task up untuk mengisi data contoh`, correct: false, why: `task up menyalakan stack, bukan mengisi data contoh.` },
      { text: `task test untuk mengisi data contoh`, correct: false, why: `task test menjalankan tes, bukan menyiapkan data contoh.` },
      { text: `task sqlc untuk mengisi data contoh awal`, correct: false, why: `task sqlc menghasilkan kode query, bukan mengisi data.` }
    ]
  },
  {
    q: `Perintah mana yang dipakai untuk membuat akun admin baru?`,
    options: [
      { text: `task seed:admin plus flag username password`, correct: true, why: `task seed:admin menerima username dan password lewat flag.` },
      { text: `task seed:user plus flag username dan password`, correct: false, why: `Nama perintahnya seed:admin, bukan seed:user.` },
      { text: `task admin:seed plus flag username password`, correct: false, why: `Urutan katanya terbalik; perintah yang benar seed:admin.` },
      { text: `task seed plus flag username password`, correct: false, why: `task seed mengisi data contoh, bukan membuat akun admin.` }
    ]
  },
  {
    q: `Apa efek perintah task down?`,
    options: [
      { text: `Stack berhenti, tetapi data tetap tersimpan`, correct: true, why: `Container dimatikan, sedangkan data di volume tetap ada.` },
      { text: `Stack berhenti lalu semua isi database ikut hilang`, correct: false, why: `Data tidak ikut terhapus; task down hanya menghentikan stack.` },
      { text: `Stack nyala ulang dengan image yang baru dibangun`, correct: false, why: `Itu efek task up atau up dengan --build, bukan task down.` },
      { text: `Stack tetap jalan tetapi tanpa layanan database`, correct: false, why: `task down menghentikan seluruh stack, bukan mematikan satu bagian.` }
    ]
  },
  {
    q: `Apa kegunaan perintah task sqlc:diff?`,
    options: [
      { text: `Memastikan generated tidak ketinggalan`, correct: true, why: `Perintah ini gagal kalau hasil generate beda dengan yang tersimpan.` },
      { text: `Membandingkan dua versi skema database`, correct: false, why: `Pembanding skema bukan tugasnya; ia memeriksa hasil generate.` },
      { text: `Menampilkan perbedaan kode Go antar cabang`, correct: false, why: `Perbandingan antar cabang dilakukan git, bukan task ini.` },
      { text: `Menjalankan ulang generate lalu commit`, correct: false, why: `Perintah ini hanya memeriksa; generate dijalankan task sqlc.` }
    ]
  },
  {
    q: `Perintah mana yang membuat berkas migrasi baru?`,
    options: [
      { text: `task goose:create -- create_nama_tabel`, correct: true, why: `Perintah ini membuat berkas migrasi kosong untuk tabel baru.` },
      { text: `task goose:up -- create_nama_tabel`, correct: false, why: `goose:up menerapkan migrasi, bukan membuat berkas baru.` },
      { text: `task migrasi:baru -- create_nama_tabel baru`, correct: false, why: `Nama task itu tidak ada di daftar perintah harian proyek.` },
      { text: `task goose:new -- create_nama_tabel`, correct: false, why: `Nama task yang benar goose:create, bukan goose:new.` }
    ]
  },
  {
    q: `Apa saja isi gate lengkap yang dijalankan task ci?`,
    options: [
      { text: `gofmt, vet, test, sqlc diff, dan build`, correct: true, why: `Gate CI memeriksa format, analisis statis, tes, diff, dan build.` },
      { text: `gofmt, seed, down, sqlc diff, dan build`, correct: false, why: `seed dan down bukan bagian gate CI; keduanya perintah harian.` },
      { text: `gofmt, vet, docker, sqlc diff, dan run`, correct: false, why: `Gate memakai test dan build, bukan docker dan run.` },
      { text: `goose, vet, test, sqlc diff, dan air`, correct: false, why: `Gate memakai gofmt dan build, bukan goose dan air.` }
    ]
  },
  {
    q: `Perintah mana yang membuka psql di dalam container database?`,
    options: [
      { text: `docker compose exec db psql -U app`, correct: true, why: `exec db menjalankan psql di container database yang sedang hidup.` },
      { text: `docker compose run db psql -U app`, correct: false, why: `run membuat container baru; psql tidak masuk ke container yang ada.` },
      { text: `docker compose exec app psql -U db`, correct: false, why: `Container app bukan database, jadi psql tidak ada di sana.` },
      { text: `docker run db psql -U app tanpa compose`, correct: false, why: `Perintah ini tidak memakai compose, jadi layanan db tidak dikenali.` }
    ]
  },
  {
    q: `Di dalam psql, perintah daftar tabel dipakai untuk apa?`,
    options: [
      { text: `Daftar tabel yang ada di database itu`, correct: true, why: `Perintah ini menampilkan daftar tabel, cukup untuk melihat isi skema.` },
      { text: `Struktur kolom dari satu tabel tertentu`, correct: false, why: `Struktur satu tabel ditampilkan perintah lain, bukan daftar tabel.` },
      { text: `Isi seluruh baris di dalam tabel itu`, correct: false, why: `Isi baris dibaca lewat query SELECT, bukan perintah daftar tabel.` },
      { text: `Daftar pengguna yang sedang terkoneksi`, correct: false, why: `Daftar koneksi aktif dilihat dari tampilan psql yang berbeda.` }
    ]
  },
  {
    q: `Port 8080 atau 5432 sudah dipakai saat menyalakan stack. Apa tindakannya?`,
    options: [
      { text: `Matikan stack lain atau ubah port lokal`, correct: true, why: `Port bentrok diselesaikan dengan menghentikan proyek lain atau ganti port.` },
      { text: `Restart laptop supaya port lama ikut dilepas`, correct: false, why: `Restart tidak menyelesaikan sebabnya; stack lain akan jalan lagi.` },
      { text: `Ubah port database menjadi acak setiap start`, correct: false, why: `Port acak membingungkan koneksi; konfigurasi harus tetap jelas.` },
      { text: `Hapus container lama tanpa memeriksa prosesnya`, correct: false, why: `Menghapus container lain bisa merusak proyek yang sedang dipakai.` }
    ]
  }
];
