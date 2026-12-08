// Coding Berhitung: tiap gambar punya kode angka; tulis angkanya lalu hitung.
// Gambar diambil dari assets/data/gambar.json (emoji, atau file di assets/images/).
LK.daftar('hitung', {
  nama: 'Coding Berhitung (kode gambar)',
  warna: '#DCE8B0',
  judul: o => ({ tambah: 'Coding Penjumlahan', kurang: 'Coding Pengurangan', campur: 'Coding Berhitung' })[o.op],
  petunjuk: () => 'Isilah kotak di bawah ini sesuai dengan kode pada tabel!',
  opsi: [
    { id: 'kategori', l: 'Gambar', t: 'sel', d: 'buah',
      v: () => [...Object.entries(LK.data.gambar).map(([k, g]) => [k, g.label || k]), ['campur', 'Campur semua']] },
    { id: 'n', l: 'Jumlah soal', t: 'sel', v: [4, 6, 8, 10], d: 6 },
    { id: 'op', l: 'Operasi', t: 'sel', v: [['tambah', 'Penjumlahan (+)'], ['kurang', 'Pengurangan (−)'], ['campur', 'Campur (+ dan −)']], d: 'tambah' },
    { id: 'm', l: 'Gambar per soal', t: 'sel', v: [['2', '2 gambar'], ['3', '3 gambar']], d: '2' },
    { id: 'acak', l: 'Acak angka kode (bukan 1–9 berurutan)', t: 'chk', d: false },
  ],
  buat(o, r) {
    const G = LK.data.gambar;
    const kat = G[o.kategori] ? [o.kategori] : Object.keys(G);
    const semua = kat.flatMap(k => G[k].item);
    const wadah = kat.length === 1 ? (G[kat[0]].wadah || 'kartu') : 'kartu';
    const gb = r.shuf(semua).slice(0, 9);
    const val = o.acak ? r.shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, gb.length) : gb.map((_, i) => i + 1);
    const m = Math.min(+o.m, gb.length), soal = [], sudah = new Set();
    const jumlah = idx => idx.reduce((s, i) => s + val[i], 0);

    for (let t = 0; soal.length < +o.n && t < 2000; t++) {
      const op = o.op === 'campur' ? r.pick(['+', '−']) : o.op === 'tambah' ? '+' : '−';
      const idx = r.shuf([...gb.keys()]).slice(0, m);
      if (op === '−') idx.sort((a, b) => val[b] - val[a]);   // angka terbesar di depan
      const hasil = op === '+' ? jumlah(idx) : val[idx[0]] - jumlah(idx.slice(1));
      if (hasil < 0) continue;                                // hasil pengurangan tidak boleh minus
      const key = [...idx].sort().join();                     // 🐘+🐔 dianggap sama dengan 🐔+🐘
      if (sudah.has(key)) continue;
      sudah.add(key);
      soal.push({ idx, op, hasil });
    }
    return { gb, val, soal, wadah };
  },
  tampil(d, kunci) {
    const n = d.soal.length;
    const s = (n > 8 ? 10 : n > 6 ? 12 : 15) - (d.soal[0]?.idx.length > 2 ? 1 : 0);
    const tabel = `<table class="ft"><tr>${d.gb.map(g => `<td>${LK.gbr(g, 12)}</td>`).join('')}</tr>
      <tr>${d.val.map(v => `<td>${v}</td>`).join('')}</tr></table>`;
    const soal = d.soal.map(p => `<div class="bq">
        <div class="wadah ${d.wadah}">${p.idx.map(i => LK.gbr(d.gb[i], s)).join('')}</div>
        <div class="eqn">${p.idx.map(i => `<b class="ans">${kunci ? d.val[i] : ''}</b>`).join(`<span>${p.op}</span>`)}
          <span>=</span><b class="ans">${kunci ? p.hasil : ''}</b></div>
      </div>`);
    return tabel + `<div class="bg2 ${n > 8 ? 'cp' : ''}">${soal.join('')}</div>`;
  },
});
