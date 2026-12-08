# Generator Lembar Kerja Coding

Generator lembar kerja (worksheet/LKS) **coding tanpa komputer (unplugged coding)** untuk anak TK dan SD kelas awal. Kamu cukup memilih jenis soal dan mengatur tingkat kesulitannya. Generator lalu membuat halaman A4 siap cetak beserta **kunci jawaban**. Soal diacak ulang setiap kali dibuat.

Generator ini **portable**: berupa HTML, CSS, dan JavaScript biasa, tanpa webserver, tanpa instalasi, dan tanpa build. Buka `index.html` dengan dobel-klik dan generator langsung bisa dipakai, juga saat offline.

## Jenis lembar kerja

| Jenis | Tugas anak | Yang bisa diatur |
|---|---|---|
| **Coding Warna & Huruf** | Menerjemahkan warna menjadi huruf, lalu menjodohkannya dengan kata yang benar | jumlah soal, tema kata, panjang kata, banyak huruf, kata sendiri |
| **Koding Warna / Coding Huruf** | Menulis huruf sesuai warna sampai membentuk kata | bentuk kode (kotak, lingkaran, pastel), tempat jawaban (kotak/garis), baris contoh |
| **Kode Kotak Warna** | Menjodohkan kotak angka dengan kotak warna | ukuran 2×2 atau 3×3, banyak kode warna |
| **Kode Warna Persegi** | Menghubungkan kotak warna sesuai urutan nomor | 6, 9, atau 12 kotak, 3–6 warna, kotak contoh |
| **Coding Berhitung** | Mengganti gambar dengan kode angka, lalu menghitung | kategori gambar, operasi + / − / campur, 2–3 gambar per soal, kode angka acak |
| **Coding Arah** | Menggambar panah sesuai kode warna | jumlah baris dan kolom, 4, 5, 6, atau 8 arah |
| **Tantangan Titik dan Garis** | Menyalin pola garis ke kotak kosong | titik 2×2 (mudah) atau 3×3 (sulit), jumlah soal, soal contoh |
| **Menggambar Garis** | Menggambar garis (—, \|, /, \\, +, ×) sesuai warna kotak | ukuran petak, 4 atau 6 jenis garis |

Selain itu tersedia pilihan **"Semua jenis"** yang membuat satu halaman untuk setiap jenis. Pilihan ini cocok untuk melihat semua contoh sekaligus.

## Fitur

- **Soal selalu baru:** soal diacak setiap kali halaman dibuka atau tombol *Buat soal baru* diklik.
- **Kode acak (seed):** catat kodenya untuk membuat ulang soal yang persis sama.
- **Banyak halaman sekaligus** (maksimal 30), dengan soal berbeda di setiap halaman.
- **Kunci jawaban** di halaman terpisah, jawabannya ditandai merah.
- **Judul bisa diganti**, dan **bingkai warna** bisa dimatikan agar hemat tinta.
- **Data mudah diedit:** daftar kata dan gambar ada di file terpisah.
- Pengaturan terakhir diingat browser (localStorage).

## Cara pakai

1. Download atau clone repositori ini.
2. Buka `index.html` dengan dobel-klik (Chrome, Edge, atau Firefox).
3. Pilih jenis lembar kerja dan atur pilihannya di panel kiri.
4. Klik **Cetak / Simpan PDF**. Di jendela cetak:
   - Kertas: **A4**
   - Margin: **None**
   - Centang **Background graphics**. Kalau tidak dicentang, warna tidak ikut tercetak.
   - Pilih **Save as PDF** untuk menyimpan sebagai PDF.

> Font judul (Fredoka dan Andika) diambil dari Google Fonts. Kalau tidak ada internet, generator tetap berjalan tapi memakai font standar.

## Struktur folder

```
lembar-kerja/
├── index.html              # kerangka halaman & urutan pemuatan script
└── assets/
    ├── css/style.css       # tampilan panel & kertas A4
    ├── data/
    │   ├── kata.js         # daftar kata per tema
    │   └── gambar.js       # daftar gambar per kategori (emoji / file gambar)
    ├── images/             # gambar milik sendiri (opsional)
    └── js/
        ├── util.js         # fungsi bantu bersama (pengacak, warna, pemilih kata, dll.)
        ├── app.js          # panel pengaturan & pembuat halaman
        └── jenis/          # satu file per jenis lembar kerja
            ├── jodoh.js    ├── tulis.js   ├── kode.js     ├── persegi.js
            ├── hitung.js   ├── arah.js    ├── titik.js    └── garis.js
```

### Kenapa data berbentuk `.js`, bukan `.json` / `.txt`?

Kalau HTML dibuka langsung dari file (`file://`), browser **memblokir JavaScript yang membaca isi file** dengan `fetch`/`XMLHttpRequest` demi keamanan. File yang dimuat **lewat tag** seperti `<script src>`, `<img>`, dan `<link>` tetap boleh. Karena itu data disimpan sebagai `.js` dan dimuat lewat `<script src>`, sehingga generator bisa dipakai tanpa webserver.

## Mengedit data

### Menambah kata — `assets/data/kata.js`

```text
## hewan
sapi kuda ikan rusa ayam bebek
...

## tema-baru
kata satu kata dua
```

- Tulis satu kata per baris, atau beberapa kata dipisah spasi. Hanya huruf `a–z` yang dipakai.
- `## nama` memulai tema baru, yang otomatis muncul di pilihan **Tema kata**.
- Baris yang diawali `#` adalah komentar.
- ⚠️ Jangan hapus baris paling atas (`` LK.data.kataTeks = ` ``) dan paling bawah (`` `; ``), dan jangan memakai tanda backtick (`` ` ``) di dalam daftar.

> Tema dengan sedikit kata bisa menghasilkan soal lebih sedikit dari yang diminta, karena jumlah warna kode dibatasi. Tambah kata di tema itu, atau naikkan *Banyak warna/huruf maksimal*.

### Menambah gambar — `assets/data/gambar.js`

```js
"hewan": {
  "label": "Hewan",          // nama di pilihan "Gambar"
  "wadah": "kartu",          // "piring" untuk makanan, "kartu" untuk lainnya
  "item": [
    { "nama": "kucing", "emoji": "🐱", "gambar": "" },
    { "nama": "anjing", "emoji": "🐶", "gambar": "hewan/anjing.png" }
  ]
}
```

- Kategori bawaan: buah, hewan, sayuran, makanan, kendaraan, alat sekolah, alam.
- Setiap kategori butuh **minimal 9 item** agar tabel kode terisi penuh.
- `"gambar": ""` berarti memakai emoji. Untuk memakai gambar sendiri, simpan file di `assets/images/` (misalnya `assets/images/hewan/anjing.png`) lalu isi path-nya **relatif terhadap folder `images/`**.
- ⚠️ Jangan hapus baris `LK.data.gambar = {` di atas dan `};` di bawah.

## Menambah jenis lembar kerja baru

1. Buat file baru di `assets/js/jenis/`, misalnya `contoh.js`:

```js
LK.daftar('contoh', {
  nama: 'Nama di daftar pilihan',
  warna: '#FBD9D0',                         // warna bingkai halaman
  judul: o => 'Judul Lembar Kerja',
  petunjuk: o => 'Kalimat petunjuk untuk anak.',
  opsi: [                                   // pilihan di panel kiri
    { id: 'n', l: 'Jumlah soal', t: 'sel', v: [4, 6, 8], d: 6 },   // sel = dropdown
    { id: 'contoh', l: 'Pakai contoh', t: 'chk', d: true },        // chk = centang
    { id: 'kata', l: 'Kata sendiri', t: 'txt' },                   // txt = teks bebas
  ],
  buat(o, r) {          // o = pilihan, r = pengacak (r(), r.int(a,b), r.pick(arr), r.shuf(arr))
    return { /* data soal */ };
  },
  tampil(d, kunci, o) { // kunci = true untuk halaman kunci jawaban
    return '<div class="body">...</div>';  // HTML isi halaman (di bawah judul)
  },
});
```

2. Tambahkan `<script src="assets/js/jenis/contoh.js"></script>` di `index.html`, sebelum `app.js`.

Fungsi bantu yang tersedia di `LK` (lihat `util.js`) antara lain `LK.sw()` (kotak warna), `LK.gbr()` (gambar/emoji), `LK.pilihKata()`, `LK.jodohkan()` (dua kolom dengan garis penghubung), `LK.legendaHuruf()`, `LK.legendaAngka()`, `LK.PAL`, dan `LK.BOLD`.

## Teknologi

HTML, CSS, dan JavaScript biasa (tanpa framework atau library), dengan ukuran halaman memakai satuan `mm` dan `@page { size: A4 }` agar hasil cetak pas di kertas A4.
