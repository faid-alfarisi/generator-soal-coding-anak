// Kode Warna Persegi: hubungkan kotak warna sesuai urutan nomor 1, 2, 3, ...
LK.daftar('persegi', {
  nama: 'Kode Warna Persegi (hubungkan urutan)',
  warna: '#E6DCF7',
  judul: () => 'Kode Warna Persegi',
  petunjuk: () => 'Gambarlah garis penghubung warna sesuai urutan kode nomornya!',
  opsi: [
    { id: 'n', l: 'Jumlah kotak', t: 'sel', v: [6, 9, 12], d: 9 },
    { id: 'k', l: 'Banyak kode warna', t: 'sel', v: [3, 4, 5, 6], d: 5 },
    { id: 'contoh', l: 'Kotak pertama sebagai contoh', t: 'chk', d: true },
  ],
  buat(o, r) {
    const k = +o.k, cols = r.shuf(LK.BOLD).slice(0, k), c = [14, 38, 62, 86];
    // Tiap kotak: k posisi acak di petak 4x4 (sedikit digeser supaya tidak kaku)
    const boxes = Array.from({ length: +o.n }, () =>
      r.shuf([...Array(16).keys()]).slice(0, k).map(i => [c[i % 4] + r.int(-4, 4), c[i >> 2] + r.int(-4, 4)]));
    return { cols, boxes };
  },
  tampil(d, kunci, o) {
    const kol = d.boxes.length === 12 ? 4 : 3;
    const kotak = d.boxes.map((b, bi) => {
      const contoh = o.contoh && bi === 0, gambarGaris = kunci || contoh;
      const garis = gambarGaris ? `<path d="M${b.map(p => p.join(' ')).join('L')}" fill="none" stroke="${contoh ? '#222' : LK.RED}" stroke-width="1.3" stroke-linejoin="round"/>` : '';
      const sq = b.map((p, i) => `<rect x="${p[0] - 7.5}" y="${p[1] - 7.5}" width="15" height="15" rx="2.5" fill="${d.cols[i]}" stroke="#0002" stroke-width=".5"/>`).join('');
      return `<div class="pb"><svg viewBox="0 0 100 100">${garis}${sq}</svg></div>`;
    });
    return LK.legendaAngka(d.cols) + `<div class="pg" style="grid-template-columns:repeat(${kol},${kol === 4 ? 40 : 52}mm)">${kotak.join('')}</div>`;
  },
});
