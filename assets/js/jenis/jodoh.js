// Coding Warna & Huruf: susun huruf dari warna, lalu jodohkan dengan kata yang benar.
LK.daftar('jodoh', {
  nama: 'Coding Warna & Huruf (jodohkan)',
  warna: '#FBD9D0',
  judul: () => 'Coding Warna & Huruf',
  petunjuk: () => 'Susunlah huruf-huruf dari kombinasi warna, lalu hubungkan hasilnya dengan kata yang tepat.',
  opsi: [
    { id: 'n', l: 'Jumlah soal', t: 'sel', v: [4, 5, 6, 7, 8], d: 7 },
    { id: 'tema', l: 'Tema kata', t: 'sel', v: () => LK.opsiTema(), d: 'semua' },
    { id: 'len', l: 'Panjang kata', t: 'sel', v: [['3', '3 huruf'], ['4', '4 huruf'], ['5', '5 huruf'], ['34', '3–4 huruf'], ['45', '4–5 huruf']], d: '4' },
    { id: 'maxL', l: 'Banyak warna/huruf maksimal', t: 'sel', v: [6, 7, 8, 9, 10, 11, 12], d: 9 },
    { id: 'kata', l: 'Kata sendiri (opsional, pisahkan dengan spasi)', t: 'txt' },
  ],
  buat(o, r) {
    const d = LK.pilihKata(o, r, +o.n);
    d.perm = LK.derange(d.words.length, r);
    return d;
  },
  tampil(d, kunci) {
    const n = d.words.length;
    if (!n) return '<p class="ins">Tidak ada kata yang cocok. Ganti tema atau panjang kata.</p>';
    const ml = Math.max(...d.words.map(w => w.length)), s = Math.min(13, 60 / ml).toFixed(1);
    const kiri = d.words.map(w => `<div class="bx">${[...w].map(c => LK.sw(d.col[c], s)).join('')}</div>`);
    const kanan = d.words.map(w => `<div class="bx wd">${w}</div>`);
    return LK.legendaHuruf(d, 'ci') + LK.jodohkan(n, kiri, kanan, d.perm, kunci);
  },
});
