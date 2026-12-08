// Koding Warna / Coding Huruf: tulis huruf sesuai warna sampai membentuk kata.
LK.daftar('tulis', {
  nama: 'Koding Warna / Coding Huruf (tulis kata)',
  warna: '#FFC870',
  judul: o => o.bentuk === 'sq' ? 'Koding Warna' : 'Coding Huruf',
  petunjuk: o => o.contoh
    ? 'Tuliskan huruf yang mewakili setiap warna seperti contoh, lalu bacalah kata yang terbentuk!'
    : 'Tuliskan huruf yang mewakili setiap warna, lalu bacalah kata yang terbentuk!',
  opsi: [
    { id: 'n', l: 'Jumlah soal', t: 'sel', v: [3, 4, 5, 6, 7, 8], d: 5 },
    { id: 'tema', l: 'Tema kata', t: 'sel', v: () => LK.opsiTema(), d: 'semua' },
    { id: 'len', l: 'Panjang kata', t: 'sel', v: [['3', '3 huruf'], ['4', '4 huruf'], ['5', '5 huruf'], ['6', '6–7 huruf'], ['34', '3–4 huruf'], ['45', '4–5 huruf'], ['36', 'campur']], d: '4' },
    { id: 'maxL', l: 'Banyak warna/huruf maksimal', t: 'sel', v: [5, 6, 7, 8, 9, 10, 11, 12], d: 7 },
    { id: 'bentuk', l: 'Bentuk kode', t: 'sel', v: [['sq', 'Kotak'], ['ci', 'Lingkaran'], ['pa', 'Lingkaran pastel']], d: 'sq' },
    { id: 'isian', l: 'Tempat jawaban', t: 'sel', v: [['kotak', 'Kotak'], ['garis', 'Garis']], d: 'kotak' },
    { id: 'contoh', l: 'Baris pertama sebagai contoh', t: 'chk', d: true },
    { id: 'kata', l: 'Kata sendiri (opsional)', t: 'txt' },
  ],
  buat: (o, r) => LK.pilihKata(o, r, +o.n),
  tampil(d, kunci, o) {
    if (!d.words.length) return '<p class="ins">Tidak ada kata yang cocok. Ganti tema atau panjang kata.</p>';
    const ml = Math.max(...d.words.map(w => w.length)), s = Math.min(19, 96 / ml).toFixed(1);
    const cls = o.bentuk === 'sq' ? '' : o.bentuk;
    const baris = d.words.map((w, i) => {
      const contoh = o.contoh && i === 0;
      const isi = contoh ? w : kunci ? `<span class="ans">${w}</span>` : '';
      return `<div class="tr"><div class="sws">${[...w].map(c => LK.sw(d.col[c], s, cls)).join('')}</div>
        <span class="eq">=</span><div class="ab ${o.isian}">${isi}</div></div>`;
    });
    return LK.legendaHuruf(d, cls, o.bentuk === 'sq' ? 16 : 14) + `<div class="body">${baris.join('')}</div>`;
  },
});
