// Menggambar Garis: tiap warna mewakili satu jenis garis (—, |, /, \, +, ×).
(() => {
  const BENTUK = { h: 'M-18 50H118', v: 'M50-18V118', d1: 'M-14 114L114-14', d2: 'M-14-14L114 114' };
  const JENIS = [['h'], ['v'], ['d1'], ['d2'], ['h', 'v'], ['d1', 'd2']];
  const kotak = (c, t, s, gambar) => `<svg class="ls" viewBox="0 0 100 100" style="width:${s}mm;height:${s}mm"><rect width="100" height="100" fill="${c}"/>${gambar ? t.map(k => `<path d="${BENTUK[k]}" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`).join('') : ''}</svg>`;

  LK.daftar('garis', {
    nama: 'Menggambar Garis (warna → garis)',
    warna: '#C4C4C4',
    judul: () => 'Menggambar Garis',
    petunjuk: () => 'Gambarlah garis pada setiap kotak sesuai contoh!',
    opsi: [
      { id: 'grid', l: 'Ukuran', t: 'sel', v: [['3x4', '4 kolom × 3 baris'], ['4x4', '4 × 4'], ['4x5', '4 kolom × 5 baris'], ['5x5', '5 × 5']], d: '4x4' },
      { id: 'k', l: 'Jenis garis', t: 'sel', v: [[4, '4 (—, |, /, \\)'], [6, '6 (+ dan ×)']], d: 4 },
    ],
    buat(o, r) {
      const [c, rw] = o.grid.split('x').map(Number), k = +o.k;
      const cols = r.shuf(LK.BOLD.slice(0, 6)).slice(0, k), types = JENIS.slice(0, k);
      let cells;
      do cells = Array.from({ length: c * rw }, () => r.int(0, k - 1)); while (new Set(cells).size < k); // semua jenis muncul
      return { c, rw, cols, types, cells };
    },
    tampil(d, kunci) {
      const s = d.c === 5 || d.rw === 5 ? 26 : 31;
      return `<div class="legend" style="gap:9mm;margin:3mm 0 8mm">${d.cols.map((c, i) => kotak(c, d.types[i], 19, true)).join('')}</div>` +
        `<div class="gg" style="grid-template-columns:repeat(${d.c},${s}mm)">${d.cells.map(i => kotak(d.cols[i], d.types[i], s, kunci)).join('')}</div>`;
    },
  });
})();
