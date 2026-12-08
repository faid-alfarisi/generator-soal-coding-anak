/*
 * Panel pengaturan + pembuat halaman.
 * 1. Baca data kata (data/kata.js) dan gambar (data/gambar.js)
 * 2. Bangun pilihan sesuai jenis lembar kerja
 * 3. Buat halaman soal (+ halaman kunci jawaban)
 */
(() => {
  const $ = id => document.getElementById(id);
  const SIMPAN = 'lkCoding2';
  let simpan = {};
  try { simpan = JSON.parse(localStorage.getItem(SIMPAN) || '{}') } catch (e) { }

  // ---------- Data ----------
  // kata.txt: "## tema" memulai tema baru, "#" komentar, sisanya kata dipisah spasi/baris.
  function bacaKata(teks) {
    const hasil = {};
    let tema = 'umum';
    for (const baris of teks.split(/\r?\n/)) {
      const b = baris.trim();
      if (b.startsWith('##')) { tema = b.slice(2).trim().toLowerCase() || 'umum'; continue }
      if (!b || b.startsWith('#')) continue;
      const kata = b.toLowerCase().split(/\s+/).filter(w => /^[a-z]+$/.test(w));
      (hasil[tema] = hasil[tema] || []).push(...kata);
    }
    return hasil;
  }

  // Data dimuat lewat <script src="assets/data/*.js"> di index.html (bisa tanpa webserver).
  function muatData() {
    if (typeof LK.data.kataTeks !== 'string' || !Object.keys(LK.data.gambar || {}).length) throw new Error('data');
    LK.data.kata = bacaKata(LK.data.kataTeks);
  }

  // ---------- Panel pilihan ----------
  const KEYS = Object.keys(LK.jenis);
  const sel = $('type');

  const nilaiSimpan = (k, op) => { const v = (simpan.o || {})[k]?.[op.id]; return v === undefined ? op.d : v };
  const daftarNilai = op => typeof op.v === 'function' ? op.v() : op.v;

  function bangunOpsi() {
    const k = sel.value;
    if (k === 'mix') { $('opts').innerHTML = '<p class="hint">Setiap halaman memakai pengaturan bawaan jenisnya.</p>'; return }
    $('opts').innerHTML = LK.jenis[k].opsi.map(op => {
      const v = nilaiSimpan(k, op), id = 'o_' + op.id;
      if (op.t === 'chk') return `<div class="ck"><input type="checkbox" id="${id}" ${v ? 'checked' : ''}><label for="${id}">${op.l}</label></div>`;
      if (op.t === 'txt') return `<label for="${id}">${op.l}</label><textarea id="${id}" placeholder="mis. bola buku kaki">${LK.esc(v || '')}</textarea>`;
      const pil = daftarNilai(op).map(x => {
        const [val, lab] = Array.isArray(x) ? x : [x, x];
        return `<option value="${LK.esc(val)}" ${String(val) === String(v) ? 'selected' : ''}>${LK.esc(lab)}</option>`;
      });
      return `<label for="${id}">${op.l}</label><select id="${id}">${pil.join('')}</select>`;
    }).join('');
  }

  function bacaOpsi(k) {
    const o = {};
    for (const op of LK.jenis[k].opsi) {
      const el = $('o_' + op.id);
      o[op.id] = el ? (op.t === 'chk' ? el.checked : el.value) : op.d;
    }
    return o;
  }
  const opsiBawaan = k => Object.fromEntries(LK.jenis[k].opsi.map(op => [op.id, op.d]));

  // ---------- Halaman ----------
  function halaman(k, o, d, kunci, bingkai, judul) {
    const j = LK.jenis[k];
    return `<section class="page ${bingkai ? 'framed' : ''}" style="--acc:${j.warna}"><div class="card">
      <div class="hdr"><div>Nama: <i></i></div><div class="k">Kelas: <i></i></div></div>
      <h1>${LK.esc(judul || j.judul(o))}</h1>
      <p class="ins">${j.petunjuk(o)}</p>
      ${kunci ? '<div class="kb">KUNCI JAWABAN</div>' : ''}
      ${j.tampil(d, kunci, o)}
    </div></section>`;
  }

  function tampilkan() {
    const k = sel.value;
    const n = Math.max(1, Math.min(30, +$('pages').value || 1));
    const seed = +$('seed').value || 1;
    const bingkai = $('frame').checked, judul = $('title').value.trim();
    const daftar = [];

    if (k === 'mix') {
      KEYS.forEach((kk, i) => { const o = opsiBawaan(kk); daftar.push([kk, o, LK.jenis[kk].buat(o, LK.rng(seed * 1000 + i))]) });
    } else {
      const o = bacaOpsi(k);
      (simpan.o = simpan.o || {})[k] = o;
      for (let p = 0; p < n; p++) daftar.push([k, o, LK.jenis[k].buat(o, LK.rng(seed * 1000 + p))]);
    }

    const jdl = k === 'mix' ? '' : judul;
    let html = daftar.map(([kk, o, d]) => halaman(kk, o, d, false, bingkai, jdl)).join('');
    if ($('key').checked) html += daftar.map(([kk, o, d]) => halaman(kk, o, d, true, bingkai, jdl)).join('');
    $('out').innerHTML = html;

    Object.assign(simpan, { type: k, pages: n, frame: bingkai, key: $('key').checked });
    try { localStorage.setItem(SIMPAN, JSON.stringify(simpan)) } catch (e) { }
  }

  const acakSeed = () => { $('seed').value = Math.floor(Math.random() * 999999) + 1 };

  // ---------- Mulai ----------
  function mulai() {
    try { muatData() }
    catch (e) {
      $('out').innerHTML = `<div class="pesan"><b>Data soal tidak bisa dimuat.</b><br>
        Pastikan <code>assets/data/kata.js</code> dan <code>assets/data/gambar.js</code> ada,
        dan baris pembuka/penutupnya tidak terhapus. Buka Console browser (F12) untuk melihat
        baris yang salah.</div>`;
      return;
    }
    sel.innerHTML = KEYS.map(k => `<option value="${k}">${LK.jenis[k].nama}</option>`).join('') +
      `<option value="mix">Semua jenis (1 halaman per jenis)</option>`;
    if (simpan.type && (LK.jenis[simpan.type] || simpan.type === 'mix')) sel.value = simpan.type;
    if (simpan.pages) $('pages').value = simpan.pages;
    if (simpan.frame === false) $('frame').checked = false;
    if (simpan.key === false) $('key').checked = false;
    acakSeed();          // soal selalu baru setiap halaman dibuka
    bangunOpsi();
    tampilkan();

    sel.addEventListener('change', () => { bangunOpsi(); tampilkan() });
    document.querySelector('aside').addEventListener('input', e => { if (e.target !== sel) tampilkan() });
    $('dice').addEventListener('click', () => { acakSeed(); tampilkan() });
    $('print').addEventListener('click', () => window.print());
  }
  mulai();
})();
