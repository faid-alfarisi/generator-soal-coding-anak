// Coding Arah: tiap warna mewakili satu arah panah.
(() => {
  const SUDUT = [0, 90, 180, 270, 225, 315, 45, 135];   // →, ↓, ←, ↑, ↖, ↗, ↘, ↙
  const panah = (a, c = '#111') => `<svg viewBox="-12 -12 24 24"><g transform="rotate(${a})"><path d="M-8 0H8M2.5-5.5L8 0L2.5 5.5" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;

  LK.daftar('arah', {
    nama: 'Coding Arah (warna → panah)',
    warna: '#CDEBEA',
    judul: () => 'Coding Arah',
    petunjuk: () => 'Gambarlah arah panah di setiap kotak sesuai dengan kode warnanya.',
    opsi: [
      { id: 'n', l: 'Jumlah baris', t: 'sel', v: [4, 5, 6, 7, 8, 9, 10], d: 8 },
      { id: 'c', l: 'Kotak per baris', t: 'sel', v: [3, 4, 5, 6], d: 5 },
      { id: 'k', l: 'Banyak arah', t: 'sel', v: [[4, '4 (atas, bawah, kiri, kanan)'], [5, '5'], [6, '6'], [8, '8 (semua arah)']], d: 5 },
    ],
    buat(o, r) {
      const k = +o.k;
      const dirs = [...r.shuf(SUDUT.slice(0, 4)), ...r.shuf(SUDUT.slice(4))].slice(0, k); // 4 arah utama dulu
      const cols = r.shuf(LK.BOLD).slice(0, k);
      const rows = Array.from({ length: +o.n }, () => {
        let a;
        do a = Array.from({ length: +o.c }, () => r.int(0, k - 1)); while (new Set(a).size < Math.min(3, k));
        return a;
      });
      return { dirs, cols, rows };
    },
    tampil(d, kunci) {
      const c = d.rows[0].length, cs = Math.min(16, 78 / c).toFixed(1);
      const legenda = `<div class="legend">${d.dirs.map((a, i) => `<div class="ac" style="background:${d.cols[i]}">${panah(a)}</div>`).join('')}</div>`;
      const baris = d.rows.map(row => `<div class="ar">
          <div class="cells">${row.map(i => `<div class="cl">${LK.sw(d.cols[i], (cs * .72).toFixed(1))}</div>`).join('')}</div>
          <div class="cells">${row.map(i => `<div class="cl">${kunci ? panah(d.dirs[i], LK.RED) : ''}</div>`).join('')}</div>
        </div>`);
      return legenda + `<div class="body" style="--cs:${cs}mm">${baris.join('')}</div>`;
    },
  });
})();
