// Kode Kotak Warna: jodohkan kotak angka dengan kotak warna yang sesuai.
LK.daftar('kode', {
  nama: 'Kode Kotak Warna (angka ↔ warna)',
  warna: '#D9DDEB',
  judul: () => 'Kode Kotak Warna',
  petunjuk: () => 'Pasangkan kotak angka dengan kotak warna sesuai dengan kode warna!',
  opsi: [
    { id: 'n', l: 'Jumlah soal', t: 'sel', v: [3, 4, 5, 6, 7], d: 6 },
    { id: 'g', l: 'Ukuran kotak', t: 'sel', v: [['2', '2 × 2'], ['3', '3 × 3']], d: '2' },
    { id: 'k', l: 'Banyak kode warna', t: 'sel', v: [4, 5, 6, 7, 8, 9, 10], d: 8 },
  ],
  buat(o, r) {
    const k = +o.k, g = +o.g, cols = r.shuf(LK.PAL).slice(0, k), sudah = new Set(), grids = [];
    for (let t = 0; grids.length < +o.n && t < 500; t++) {
      const nums = g * g <= k
        ? r.shuf([...Array(k).keys()]).slice(0, g * g)          // angka tidak berulang
        : Array.from({ length: g * g }, () => r.int(0, k - 1)); // kalau kotak lebih banyak dari kode
      const key = nums.join();
      if (!sudah.has(key)) { sudah.add(key); grids.push(nums) }
    }
    return { cols, g, grids, perm: LK.derange(grids.length, r) };
  },
  tampil(d, kunci) {
    const cs = d.g === 2 ? 13 : 9.5, n = d.grids.length;
    const st = `grid-template-columns:repeat(${d.g},${cs}mm);grid-auto-rows:${cs}mm`;
    const kiri = d.grids.map(a => `<div class="ng" style="${st}">${a.map(i => `<div>${i + 1}</div>`).join('')}</div>`);
    const kanan = d.grids.map(a => `<div class="ng" style="${st}">${a.map(i => `<div style="background:${d.cols[i]}"></div>`).join('')}</div>`);
    return LK.legendaAngka(d.cols) + LK.jodohkan(n, kiri, kanan, d.perm, kunci);
  },
});
