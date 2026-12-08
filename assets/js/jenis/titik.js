// Tantangan Titik dan Garis: salin pola garis dari kotak kiri ke kotak kanan.
(() => {
  const titik = g => { const p = g === 2 ? [25, 75] : [20, 50, 80], a = []; for (const y of p) for (const x of p) a.push([x, y]); return a };
  const svg = (g, edges, gambar, warna) => {
    const P = titik(g);
    const garis = gambar ? edges.map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${warna}" stroke-width="3" stroke-linecap="round"/>`).join('') : '';
    return `<svg viewBox="0 0 100 100">${garis}${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#111"/>`).join('')}</svg>`;
  };

  LK.daftar('titik', {
    nama: 'Tantangan Titik dan Garis (salin pola)',
    warna: '#FFD84D',
    judul: () => 'Tantangan Titik dan Garis',
    petunjuk: () => 'Perhatikan gambar garis di sebelah kiri, lalu salin garis yang sama ke kotak kosong di sebelah kanan!',
    opsi: [
      { id: 'n', l: 'Jumlah soal', t: 'sel', v: [4, 6, 8, 10, 12], d: 10 },
      { id: 'g', l: 'Titik', t: 'sel', v: [['2', '2 × 2 (mudah)'], ['3', '3 × 3 (sulit)']], d: '2' },
      { id: 'contoh', l: 'Soal pertama sebagai contoh', t: 'chk', d: true },
    ],
    buat(o, r) {
      const g = +o.g, P = titik(g), items = [], sudah = new Set();
      // Pada 3x3 garis hanya ke titik tetangga, supaya tidak melewati titik lain
      const tetangga = (a, b) => g === 2 || (Math.abs(P[a][0] - P[b][0]) <= 30 && Math.abs(P[a][1] - P[b][1]) <= 30);
      for (let t = 0; items.length < +o.n && t < 3000; t++) {
        const L = g === 2 ? r.int(2, 4) : r.int(3, 6);
        let cur = r.int(0, P.length - 1);
        const E = new Set(), edges = [];
        for (let s = 0; s < L; s++) {   // jalan acak tanpa mengulang garis
          const pil = [...P.keys()].filter(b => b !== cur && tetangga(cur, b) && !E.has([cur, b].sort().join()));
          if (!pil.length) break;
          const b = r.pick(pil);
          E.add([cur, b].sort().join()); edges.push([cur, b]); cur = b;
        }
        const key = [...E].sort().join('|');
        if (edges.length < 2 || sudah.has(key)) continue;
        sudah.add(key); items.push(edges);
      }
      return { g, items };
    },
    tampil(d, kunci, o) {
      const b = d.items.length > 10 ? 27 : d.g === 3 ? 33 : 31;
      const soal = d.items.map((e, i) => {
        const contoh = o.contoh && i === 0;
        return `<div class="tp"><div class="tb">${svg(d.g, e, true, '#111')}</div><div class="tb">${svg(d.g, e, contoh || kunci, contoh ? '#111' : LK.RED)}</div></div>`;
      });
      return `<div class="tg" style="--b:${b}mm">${soal.join('')}</div>`;
    },
  });
})();
