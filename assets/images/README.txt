Taruh gambar sendiri di folder ini (PNG / JPG / SVG / WEBP), boleh dalam subfolder, misalnya:

  assets/images/hewan/kucing.png
  assets/images/buah/apel.png

Lalu isi kolom "gambar" di assets/data/gambar.js dengan path relatif dari folder ini:

  { "nama": "kucing", "emoji": "🐱", "gambar": "hewan/kucing.png" }

Kalau "gambar" kosong (""), generator memakai emoji.
Kategori baru juga bisa ditambah di gambar.js (minimal 9 item per kategori agar tabel kode penuh).
"wadah": "piring" untuk makanan, "kartu" untuk lainnya.
