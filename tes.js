import { J, TEB, SOAL, GAYA, ISTIRAHAT } from './tes-data.js';
import { MAMPU } from './tes-soal.js';
import { skor, sebutan } from './tes-skor.js';
export function pasangTes() {
// Tes eksplorasi jurusan: 52 soal minat, 8 gaya kerja, 60 soal performance, lalu hasil. Jawaban hanya disimpan di perangkat ini.



const KUNCI = 'spt-tes-jurusan', VERSI = 4, akar = document.getElementById('tes');
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const vis = (g, k = '') => `<svg class="pj-vis ${k}" viewBox="30 0 260 180" style="aspect-ratio:13/9" aria-hidden="true">${g}</svg>`;
const rata = a => a.reduce((x, y) => x + y, 0) / a.length, kecil = s => s.replace(/^./, c => c.toLowerCase());
// Dua soal dengan objek yang sama dijauhkan supaya jawabannya tidak saling mengikuti
const URUT = SOAL.map((_, i) => i * 17 % SOAL.length);
const NS = SOAL.length + GAYA.length, NM = MAMPU.flatMap(m => m[2]).length;
// Bagian 1 dipecah per 15 soal supaya ada waktu istirahat
const suka = [...URUT.map(i => ({ j: 'suka', i })), ...GAYA.map((_, i) => ({ j: 'gaya', i }))].flatMap((l, k) => k && k % 15 === 0 ? [{ j: 'buka', judul: 'Istirahat sebentar', isi: `Sudah ${k} dari ${NS} soal di bagian ini. Jawabanmu tersimpan di perangkat ini, jadi boleh dilanjutkan nanti.`, g: ISTIRAHAT[k / 15 - 1], lanjut: true }, l] : [l]);
// Halaman "Cara mengerjakan": videonya dibuat oleh tools/bangun-petunjuk.mjs. Tulisannya memuat inti petunjuk yang sama
const CARA = {
  suka: 'Lihat gambarnya, lalu ketuk pilihan yang paling relevan denganmu. Soal berikutnya muncul sendiri.',
  angka: 'Baca angka di gambar, ketuk jawabanmu, lalu tekan Lanjut. Ada juga soal yang dijawab dengan tombol kurang dan tambah.',
  ruang: 'Bayangkan bentuk dan arahnya. Kamu akan memilih gambar, mewarnai kotak, atau memutar pipa dengan mengetuknya.',
  mekanik: 'Tentukan apa yang akan terjadi, lalu ketuk hurufnya. Ada juga benda yang bisa dipindahkan dengan mengetuknya.',
  logika: 'Cocokkan setiap syaratnya. Untuk soal urutan, ketuk dari yang paling dulu.',
  teliti: 'Periksa gambarnya satu per satu. Jawabannya boleh lebih dari satu jika perintahnya berkata begitu.',
  digital: 'Baca aturan di soal sampai selesai, lalu ketuk jawabanmu. Semua aturannya sudah tertulis.'
};
const cara = (k, n) => ({ j: 'buka', video: k, judul: 'Cara mengerjakan', bagian: n, isi: CARA[k] });
const LANGKAH = [
  { j: 'buka', awal: true, judul: 'Bagian&nbsp;1: yang kamu suka', isi: `Ada ${NS} soal pendek. Tidak ada jawaban benar atau salah, jadi pilih yang paling relevan denganmu.`, g: `<image href="${new URL('./tes-sampul.webp', import.meta.url).href}" x="30" y="0" width="260" height="180"/>` },
  cara('suka', 'Bagian 1: yang kamu suka'),
  ...suka,
  { j: 'buka', judul: 'Bagian 2: tantangan', isi: `Ada ${NM} soal dalam enam bagian. Kamu akan membaca grafik, memutar, menyusun, dan mengetuk gambar. Kali ini ada jawaban benarnya. Tidak ada hitungan waktu, dan kamu boleh menekan “Belum tahu”.`, g: SOAL[24].g, lompat: true },
  ...MAMPU.flatMap(([k, n, q], b) => [...(b ? [{ j: 'buka', jeda: true, judul: `Berikutnya: ${n.toLowerCase()}`, isi: `Tersisa ${NM - b * 10} soal. Mau istirahat dulu juga boleh, jawabanmu sudah tersimpan di perangkat ini.`, g: ISTIRAHAT[(b - 1) % 3] }] : []), cara(k, n), ...q.map((s, i) => ({ j: 'mampu', id: k + i, nama: n, s, ke: i + 1, b }))])
];
// Soal panjang: ceritanya huruf biasa, kalimat tanyanya tetap tebal
const tanya = t => { const m = t.length > 80 && t.match(/^(.*[.!?]) (\S.*)$/); return m ? `<span class="ts-cerita">${e(m[1])}</span> ${e(m[2])}` : e(t); };
// Keterangan ditulis biasa, perintah menjawab ditulis menonjol dengan gambar jari mengetuk
const JARI = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14V6.5a1.5 1.5 0 0 1 3 0V12l5.2 1a2.2 2.2 0 0 1 1.8 2.5l-.6 3A3 3 0 0 1 15.500 21H12a3 3 0 0 1-2.300-1L6 15.600a1.400 1.400 0 0 1 2-2z"/><path d="M6.500 9A5 5 0 1 1 14.500 9"/></svg>';
const perintah = c => { const [k, p] = c.split('|'); return `${k ? `<p class="ts-cara">${e(k)}</p>` : ''}<p class="ts-perintah">${JARI}<span>${e(p)}</span></p>`; };
const SISI = ['Yang kiri', 'Lebih ke kiri', 'Sama saja', 'Lebih ke kanan', 'Yang kanan'];
// Gambar kartu hasil: soal objek yang paling khas untuk tiap jurusan
const KHAS = { mesin: 24, otomotif: 25, mekatronika: 24, dirgantara: 48, sipil: 30, industri: 50, arsitektur: 32, pwk: 47, lingkungan: 35, pengairan: 34, perkapalan: 36, kelautan: 37, elektro: 26, informatika: 28, komputer: 29, telekomunikasi: 27, biomedik: 44, fisika: 4, energi: 40, nuklir: 41, kimia: 43, perminyakan: 38, pertambangan: 38, geologi: 39, geofisika: 39, geomatika: 49, material: 42, pertanian: 45 };
const PANAH = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>';
const NILAI = ['Tidak suka', 'Kurang suka', 'Biasa saja', 'Suka', 'Suka sekali'];
const MUKA = [['#f3b3a8', 'M9 24q7-8 14 0'], ['#f6d3cb', 'M9 23q7-4 14 0'], ['#fff', 'M9 22h14'], ['#c9dafa', 'M9 21q7 5 14 0'], ['#9db8ee', 'M8 19q8 11 16 0z']];
let S;
const baru = () => ({ v: VERSI, i: 0, a: {}, m: {}, selesai: false });
try { S = JSON.parse(localStorage.getItem(KUNCI)); } catch { /* data rusak: mulai baru */ }
// Versi 3 belum punya halaman video: geser letaknya, jawabannya tetap
if (S && S.v === 3) { const lama = LANGKAH.map((l, i) => l.video ? -1 : i).filter(i => i >= 0); S.i = lama[Math.min(S.i, lama.length - 1)]; S.v = VERSI; }
if (!S || S.v !== VERSI) S = baru();
S.i = Math.min(S.i, LANGKAH.length - 1);
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch { /* mode privat: tes tetap jalan */ } };
const nSoal = LANGKAH.filter(l => l.j !== 'buka').length;

function maju() {
  if (S.i < LANGKAH.length - 1) S.i++; else S.selesai = true;
  simpan(); tampil(true);
}
function tampil(pindah) {
  // Saat mengerjakan soal cukup satu panah kembali, yaitu yang di sebelah garis kemajuan
  const remah = document.querySelector('.crumb'); if (remah) remah.hidden = !S.selesai;
  if (S.selesai) hasil(); else soal();
  if (pindah) { const h = akar.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo(0, 0); }
}
function soal() {
  const L = LANGKAH[S.i], no = LANGKAH.slice(0, S.i + 1).filter(l => l.j !== 'buka').length;
  const atas = `<div class="ts-atas">${S.i ? `<button type="button" class="ts-balik" data-a="mundur" aria-label="Soal sebelumnya">${PANAH}</button>` : `<a class="ts-balik" href="../" aria-label="Kembali ke halaman jurusan">${PANAH}</a>`}<div class="ts-garis" role="progressbar" aria-label="Kemajuan tes" aria-valuemin="0" aria-valuemax="${nSoal}" aria-valuenow="${no}" aria-valuetext="Soal ${no} dari ${nSoal}"><i style="width:${no / nSoal * 100}%"></i>${MAMPU.map((_, b) => `<u style="left:${(NS + b * 10) / nSoal * 100}%"></u>`).join('')}</div><span>${no} / ${nSoal}</span>${S.i ? '<a class="ts-keluar" href="../">Keluar</a>' : ''}</div>`;
  S.no = no; simpan();
  let isi;
  if (L.video) { const u = x => new URL(`./petunjuk-${L.video}.${x}`, import.meta.url).href, diam = matchMedia('(prefers-reduced-motion: reduce)').matches; isi = `<div class="ts-buka ts-video"><video src="${u('mp4')}" poster="${u('jpg')}" width="720" height="${L.video === 'suka' ? 720 : 900}" controls playsinline${diam ? '' : ' data-putar'} preload="auto" aria-label="Video cara mengerjakan, dengan suara dan tulisan."></video><div><p class="ts-nama">${L.bagian}</p><h1>${L.judul}</h1><p>${L.isi}</p><div class="ts-aksi"><button type="button" class="ts-utama" data-a="maju">Mulai mengerjakan</button><button type="button" class="ts-tipis" data-a="suara" hidden>Nyalakan suara</button></div></div></div>`; }
  else if (L.j === 'buka') isi = `<div class="ts-buka">${(L.awal ? vis(L.g).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ') : vis(L.g))}<div><h1>${L.judul}</h1><p>${L.isi}</p><div class="ts-aksi"><button type="button" class="ts-utama" data-a="maju">${L.lanjut ? 'Lanjutkan' : 'Mulai bagian ini'}</button>${L.lompat ? '<button type="button" class="ts-tipis" data-a="lompat">Lewati, lihat hasilku</button>' : L.jeda || L.lanjut ? '<a class="ts-tipis" href="../">Istirahat dulu</a>' : ''}</div></div></div>`;
  if (L.j === 'suka') { const v = S.a['s' + L.i]; isi = `${vis(SOAL[L.i].g)}<p class="ts-cara">Seberapa suka kamu melakukan kegiatan ini?</p><h1>${e(SOAL[L.i].t)}</h1><div class="ts-nilai">${NILAI.map((n, k) => `<button type="button" data-n="${k + 1}" aria-pressed="${v === k + 1}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${MUKA[k][0]}"/><path d="M11 12v2M21 12v2M${MUKA[k][1].slice(1)}"/></svg>${n}</button>`).join('')}</div>`; }
  if (L.j === 'gaya') { const g = GAYA[L.i], v = S.a['g' + L.i]; isi = `<h1>Pilihan mana yang lebih sesuai dengan dirimu?</h1><p class="ts-cara">Ketuk satu pilihan di bawah gambar.</p><div class="ts-dua"><div>${vis(g.g[0])}<b>${e(g.t[0])}</b></div><div>${vis(g.g[1])}<b>${e(g.t[1])}</b></div></div><div class="ts-nilai ts-sisi">${SISI.map((n, k) => `<button type="button" data-n="${k + 1}" aria-pressed="${v === k + 1}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="${[14, 10, 6, 10, 14][k]}" fill="${k === 2 ? '#fff' : k < 2 ? '#c9dafa' : '#ffe08a'}"/></svg>${n}</button>`).join('')}</div>`; }
  if (L.j === 'mampu') {
    const m = S.m[L.id] ||= { s: L.s.awal, ubah: false };
    isi = `<div class="ts-judul"><p class="ts-nama">${L.nama} · soal ${L.ke} dari ${MAMPU[L.b][2].length}</p><button type="button" class="ts-ulang" data-a="ulang" hidden>Atur ulang</button></div><h1>${tanya(L.s.tanya)}</h1>${perintah(L.s.cara)}<div class="ts-alat"></div><div class="ts-aksi ts-lekat"><p class="ts-pesan" role="status"></p><button type="button" class="ts-tipis" data-a="entah">Belum tahu</button><button type="button" class="ts-utama" data-a="kirim">${S.i === LANGKAH.length - 1 ? 'Lihat hasil' : 'Lanjut'}</button></div>`;
  }
  akar.innerHTML = atas + `<div class="ts-kartu ts-j-${L.j}${L.j === 'buka' && !L.jeda && !L.lompat && (!L.video || L.video === 'suka') ? ' ts-j-muat' : ''}${L.awal ? ' ts-j-awal' : ''}">${isi}</div>`;
  if (L.j === 'mampu') alat(L);
  putar(akar.querySelector('video[data-putar]'));
}
// Peramban boleh menolak suara sebelum halaman disentuh. Kalau ditolak, video berputar tanpa suara dan tombol "Nyalakan suara" muncul
function putar(v) {
  v?.play().catch(x => { if (x.name !== 'NotAllowedError' || !v.isConnected) return; v.muted = true; akar.querySelector('[data-a=suara]').hidden = false; v.play().catch(() => {}); v.addEventListener('volumechange', () => { if (!v.muted) akar.querySelector('[data-a=suara]')?.setAttribute('hidden', ''); }); });
}
function alat(L, fokus) {
  const m = S.m[L.id], q = L.s, k = akar.querySelector('.ts-alat');
  k.innerHTML = q.gambar(m.s) + (q.kendali ? `<div class="ts-kendali">${q.kendali(m.s)}</div>` : '');
  luaskan(k);
  akar.querySelector('[data-a=ulang]').hidden = !m.ubah; akar.querySelector('.ts-pesan').textContent = '';
  if (fokus) k.querySelector(`[data-k="${CSS.escape(fokus)}"]`)?.focus({ preventScroll: true });
}
// Tombol Lanjut tetap bisa ditekan; kalau jawabannya belum lengkap, sebutkan apa yang kurang
function kurang(L) {
  const m = S.m[L.id];
  if (!m.ubah || ('a' in m.s && m.s.a === '')) return 'Jawab dulu soalnya, atau tekan “Belum tahu”.';
  return L.s.siap && !L.s.siap(m.s) ? 'Masih ada yang belum kamu isi.' : '';
}
// Bagian gambar yang kecil diberi bidang ketuk sampai 44 piksel, tanpa menimpa bagian di sebelahnya
function luaskan(k) {
  const svg = k.querySelector('svg'), a = svg.getScreenCTM(); if (!a) return;
  const g = [...svg.querySelectorAll('g[data-k]')].filter(x => getComputedStyle(x).pointerEvents !== 'none').map(x => ({ x, r: x.getBoundingClientRect() })), b = svg.getBoundingClientRect();
  const kotak = g.map(({ x, r }) => {
    let mx = Math.max(0, (44 - r.width) / 2), my = Math.max(0, (44 - r.height) / 2);
    for (const { x: y, r: q } of g) if (y !== x) {
      const jx = Math.max(q.left - r.right, r.left - q.right), jy = Math.max(q.top - r.bottom, r.top - q.bottom);
      if (jx < 0 && jy < 0) return null;
      if (jx >= jy) mx = Math.min(mx, Math.max(0, jx / 2)); else my = Math.min(my, Math.max(0, jy / 2));
    }
    return mx + my > 1 ? { x, l: Math.max(b.left, r.left - mx), t: Math.max(b.top, r.top - my), w: r.width + 2 * mx, h: r.height + 2 * my } : null;
  });
  svg.insertAdjacentHTML('beforeend', kotak.filter(Boolean).map(o => `<rect class="ts-luas" data-k="${e(o.x.dataset.k)}" x="${(o.l - a.e) / a.a}" y="${(o.t - a.f) / a.d}" width="${o.w / a.a}" height="${o.h / a.d}"/>`).join(''));
}
function jalankan(kunci, v) {
  const L = LANGKAH[S.i], m = S.m[L.id];
  m.s = L.s.aksi(kunci, m.s, v); if (!(L.s.lihat || []).includes(kunci)) m.ubah = true;
  simpan();
  if (v === undefined) return alat(L, kunci);
  // Saat menggeser, cukup gambarnya yang diganti supaya geseran tidak terlepas
  akar.querySelector('.ts-alat > svg').outerHTML = L.s.gambar(m.s); luaskan(akar.querySelector('.ts-alat'));
}
let tunda;
akar.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a],[data-n],[data-k]'); if (!b || b.disabled) return;
  const L = LANGKAH[S.i], a = b.dataset.a;
  if (b.dataset.n) {
    S.a[(L.j === 'gaya' ? 'g' : 's') + L.i] = +b.dataset.n; simpan();
    akar.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b));
    clearTimeout(tunda); tunda = setTimeout(maju, 220); return;
  }
  if (b.dataset.k) { if (b.dataset.k !== 'geser') jalankan(b.dataset.k); return; }
  clearTimeout(tunda);
  if (a === 'suara') { const v = akar.querySelector('video'); v.muted = false; v.currentTime = 0; v.play(); b.hidden = true; }
  if (a === 'maju') maju();
  if (a === 'mundur') { S.i--; simpan(); tampil(true); }
  if (a === 'kirim') { const x = kurang(L); if (x) { akar.querySelector('.ts-pesan').textContent = x; return; } S.m[L.id].b = L.s.cek(S.m[L.id].s); maju(); }
  if (a === 'entah') { S.m[L.id] = { s: L.s.awal, ubah: false, b: false }; maju(); }
  if (a === 'ulang') { S.m[L.id] = { s: L.s.awal, ubah: false }; simpan(); alat(L); }
  if (a === 'lompat') { S.m = {}; S.selesai = true; simpan(); tampil(true); }
  if (a === 'kerjakan') { S.selesai = false; S.m = {}; S.i = LANGKAH.findIndex(l => l.lompat); simpan(); tampil(true); }
  if (a === 'baru') akar.querySelector('dialog').showModal();
  if (a === 'batal') akar.querySelector('dialog').close();
  if (a === 'hapus') { S = baru(); simpan(); tampil(true); }
});
akar.addEventListener('input', ev => { if (ev.target.dataset.k === 'geser') jalankan('geser', ev.target.value); });
akar.addEventListener('keydown', ev => { const g = ev.target.closest('g[data-k]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); jalankan(g.dataset.k); } });

function hitung(S) {
  const kel = (b, n) => Array.from({ length: n }, (_, d) => rata(SOAL.map((q, i) => q.b === b && q.d === d ? S.a['s' + i] ?? 3 : null).filter(x => x !== null)));
  const mampu = MAMPU.map(([k, , q]) => q.filter((_, i) => S.m[k + i]?.b).length / q.length);
  const s = { minat: kel('minat', 6), objek: kel('objek', 14), gaya: [0, 1, 2, 3].map(d => rata(GAYA.map((g, i) => g.d === d ? S.a['g' + i] ?? 3 : null).filter(x => x !== null))), mampu };
  const h = skor(s, TEB); return { s, h, sebut: sebutan(h) };
}
function hasil() {
  const { s, h, sebut } = hitung(S), dites = MAMPU.some(([k]) => S.m[k + 0] && 'b' in S.m[k + 0]);
  const satu = J.find(j => j.id === h[0].id), kira = s.mampu, puncak = Math.max(...kira);
  const judul = sebut === 'belum mengerucut' ? `Mulai jelajahi dari ${satu.lengkap}` : `Jawabanmu paling mengarah ke ${satu.lengkap}`;
  const jelas = { 'satu arah': 'Dari 28 jurusan, jurusan ini paling cocok dengan jawabanmu.', 'beberapa arah': 'Dari 28 jurusan, jurusan ini paling cocok dengan jawabanmu. Selisihnya tipis dengan jurusan lain, jadi kamu tetap boleh melihat yang lain.', 'belum mengerucut': 'Jawabanmu belum menunjuk kuat ke satu jurusan, dan itu wajar. Jurusan ini paling mendekati, jadi bisa menjadi awal untuk dijelajahi.' }[sebut];
  const alasan = j => {
    const suka = SOAL.map((q, i) => ({ q, v: S.a['s' + i] ?? 0, w: j[q.b][q.d] * (q.b === 'objek' ? 2 : 1) })).filter(x => x.v >= 4 && x.w >= (x.q.b === 'objek' ? 4 : 3)).sort((a, b) => b.w * b.v - a.w * a.v).slice(0, 3);
    const a = suka.length ? `<p>Kegiatan yang kamu sukai:</p><ul>${suka.map(x => `<li>${e(kecil(x.q.t))}</li>`).join('')}</ul>` : '<p>Pola jawabanmu mirip dengan jurusan ini, walau belum ada kegiatannya yang kamu tandai suka.</p>';
    if (!dites || !puncak) return a;
    const inti = j.mampu.map((w, i) => [w, i]).filter(x => x[0] === Math.max(...j.mampu)).map(x => x[1]);
    const kuat = inti.filter(i => kira[i] >= .6), latih = inti.filter(i => kira[i] < .6), nm = x => x.map(i => MAMPU[i][1].toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' dan $1');
    return a + `<p>${kuat.length ? `Kekuatanmu di bagian ${nm(kuat)} terpakai di sini. ` : ''}${latih.length ? `Bagian ${nm(latih)} bisa kamu latih dari sekarang.` : ''}</p>`;
  };
  const gb = j => vis(SOAL[KHAS[j.id]].g);
  akar.innerHTML = `<div class="ts-hasil"><p class="ts-nama">Hasil tesmu</p><h1>${e(judul)}</h1><p class="pj-isi">${jelas}</p>
<div class="ts-tiga vs-satu"><article>${gb(satu)}<div><small>${sebut === 'belum mengerucut' ? 'Untuk dijelajahi' : 'Paling cocok'}</small><h2>${e(satu.lengkap)}</h2><p>${e(satu.satu)}</p>${alasan(satu)}${satu.ada ? `<a class="ts-utama" href="../${satu.id}/">Kenali jurusan ini</a>` : '<p class="ts-belum">Halaman lengkapnya belum tersedia.</p>'}</div></article></div>
<section><h2>Bagian tantangan</h2>${dites ? `<p>Tiap bagian hanya 10 soal, jadi ini gambaran kasar dan bukan ukuran kepintaran.</p><dl class="ts-batang">${MAMPU.map(([, n], i) => `<div><dt>${n}</dt><dd><span class="pj-meter" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<u${k < kira[i] * 10 - .01 ? ' class="on"' : ''}></u>`).join('')}</span> ${Math.round(kira[i] * 10)} dari 10</dd></div>`).join('')}</dl>` : '<p>Kamu melewati bagian ini, jadi hasilnya hanya dari yang kamu suka.</p><button type="button" class="ts-tipis" data-a="kerjakan">Kerjakan bagian tantangan</button>'}</section>
<section class="pj-catatan"><h2>Cara membaca hasil ini</h2><p>Hasil ini saran untuk mulai menjelajah, bukan keputusan. Tes ini masih percobaan dan belum diperiksa psikolog. Jurusan yang tidak muncul tetap boleh kamu pilih.</p></section>
<details class="pj-lipat"><summary><b>Lihat 27 jurusan lainnya</b></summary><div><p>Diurutkan menurut abjad.</p><ul class="ts-lain">${J.filter(j => j !== satu).sort((a, b) => a.nama.localeCompare(b.nama)).map(j => `<li>${j.ada ? `<a href="../${j.id}/">${e(j.lengkap)}</a>` : e(j.lengkap)}</li>`).join('')}</ul></div></details>
<div class="ts-aksi"><a class="ts-utama" href="../">Buka halaman jurusan</a><button type="button" class="ts-tipis" data-a="baru">Ulangi tes</button></div>
<dialog class="ts-tanya" aria-labelledby="ts-tanya"><h2 id="ts-tanya">Hapus jawaban dan ulangi tes?</h2><p>Hasil yang sekarang ikut terhapus dan tidak bisa dikembalikan.</p><div class="ts-aksi"><button type="button" class="ts-tipis" data-a="batal" autofocus>Simpan hasil ini</button><button type="button" class="ts-utama" data-a="hapus">Hapus dan ulangi</button></div></dialog></div>`;
}
tampil(false);

}
