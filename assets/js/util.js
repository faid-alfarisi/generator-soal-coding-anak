/*
 * Fungsi bantu yang dipakai semua jenis lembar kerja.
 * Semua disimpan di objek global LK supaya file jenis/*.js bisa memakainya.
 */
window.LK = {
  jenis: {},          // diisi oleh assets/js/jenis/*.js lewat LK.daftar()
  data: { kata: {}, gambar: {} },   // diisi app.js dari assets/data/
  RED: '#d6262f',

  // 12 warna yang mudah dibedakan (untuk kode huruf / angka)
  PAL: ['#E23744', '#FFD43B', '#4CBF5E', '#3A8FDB', '#9B5FD0', '#FF6FC8',
        '#FF7A1A', '#0B3FA8', '#ABABAB', '#8B5A2B', '#1FC2B4', '#2B2B2B'],
  // 8 warna tegas (untuk arah, garis, persegi)
  BOLD: ['#E23744', '#FFD43B', '#4CBF5E', '#3A8FDB', '#9B5FD0', '#FF6FC8', '#FF7A1A', '#8B5A2B'],

  daftar(id, def) { this.jenis[id] = def },

  esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),

  // Pengacak dengan "kode acak" (seed): kode yang sama = soal yang sama.
  rng(seed) {
    let a = seed >>> 0;
    const f = () => {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = arr => arr[Math.floor(f() * arr.length)];
    f.shuf = arr => { arr = [...arr]; for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]] } return arr };
    return f;
  },

  // Urutan acak di mana sesedikit mungkin item tetap di posisinya (untuk soal menjodohkan)
  derange(n, r) {
    let best = null, bf = 1e9;
    for (let t = 0; t < 60; t++) {
      const p = r.shuf([...Array(n).keys()]);
      const fx = p.filter((v, i) => v === i).length;
      if (fx < bf) { bf = fx; best = p }
      if (!fx) break;
    }
    return best;
  },

  // Kotak / lingkaran warna
  sw: (c, s, cls = '') => `<span class="sw ${cls}" style="--c:${c};--s:${s}mm"></span>`,

  // Gambar dari gambar.json: pakai file di assets/images/ kalau ada, kalau tidak pakai emoji
  gbr(item, s) {
    if (item.gambar) return `<img class="gb" src="assets/images/${LK.esc(item.gambar)}" alt="${LK.esc(item.nama)}" style="width:${s}mm;height:${s}mm">`;
    return `<span class="em" style="font-size:${s}mm" title="${LK.esc(item.nama)}">${item.emoji}</span>`;
  },

  // ===== Kata =====
  PANJANG: { '3': [3, 3], '4': [4, 4], '5': [5, 5], '6': [6, 7], '34': [3, 4], '45': [4, 5], '36': [3, 7] },

  // Pilih n kata secara acak, dengan total huruf berbeda <= maxL, lalu beri tiap huruf satu warna.
  pilihKata(o, r, n) {
    const sendiri = (o.kata || '').toLowerCase().split(/[\s,;]+/).map(w => w.replace(/[^a-z]/g, '')).filter(w => w.length > 1 && w.length <= 8);
    const [lo, hi] = this.PANJANG[o.len] || [4, 4];
    let pool;
    if (sendiri.length) pool = [...new Set(sendiri)];
    else {
      const K = this.data.kata;
      const semua = o.tema && o.tema !== 'semua' ? (K[o.tema] || []) : Object.values(K).flat();
      pool = [...new Set(semua)].filter(w => w.length >= lo && w.length <= hi);
    }
    const maxL = sendiri.length ? 12 : Math.min(12, +o.maxL || 9);
    let best = { w: [], L: new Set() };
    for (let t = 0; t < 500; t++) {
      const w = [], L = new Set();
      for (const x of r.shuf(pool)) {
        if (w.length >= n) break;
        const baru = [...new Set(x)].filter(c => !L.has(c));
        if (L.size + baru.length <= maxL) { w.push(x); baru.forEach(c => L.add(c)) }
      }
      if (w.length > best.w.length) best = { w, L };
      if (w.length >= n) break;
    }
    const letters = r.shuf([...best.L]), cols = r.shuf(this.PAL), col = {};
    letters.forEach((l, i) => col[l] = cols[i]);
    return { words: best.w, letters, col };
  },

  // Daftar tema dari kata.txt, untuk pilihan di panel
  opsiTema() { return [['semua', 'Semua tema'], ...Object.keys(LK.data.kata).map(k => [k, k[0].toUpperCase() + k.slice(1)])] },

  // ===== Potongan tampilan =====
  legendaHuruf: (d, cls, s = 11) => `<div class="legend">${d.letters.map(l => `<div class="lg">${LK.sw(d.col[l], s, cls)}<span>${l}</span></div>`).join('')}</div>`,
  legendaAngka: cols => `<div class="legend">${cols.map((c, i) => `<div class="nb" style="background:${c}">${i + 1}</div>`).join('')}</div>`,

  // Dua kolom dengan titik; kunci jawaban menarik garis merah. perm[j] = indeks kiri yang ada di baris kanan j.
  jodohkan(n, kiri, kanan, perm, kunci) {
    const garis = kunci ? perm.map((li, j) => `<line x1="0" y1="${li * 10 + 5}" x2="100" y2="${j * 10 + 5}"/>`).join('') : '';
    return `<div class="match" style="grid-template-rows:repeat(${n},1fr)">` +
      kiri.map((h, i) => `<div class="ml" style="grid-row:${i + 1}">${h}<span class="dot"></span></div>`).join('') +
      `<svg class="ms" style="grid-row:1/${n + 1}" viewBox="0 0 100 ${n * 10}" preserveAspectRatio="none">${garis}</svg>` +
      perm.map((li, j) => `<div class="mr" style="grid-row:${j + 1}"><span class="dot"></span>${kanan[li]}</div>`).join('') +
      `</div>`;
  },
};
