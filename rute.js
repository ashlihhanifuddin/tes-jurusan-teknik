// Berpindah halaman tanpa memuat ulang: tiap halaman tersimpan di <template> dan dipilih lewat #nama
import { pasangJurusan, pasangAwal } from './jurusan.js';
import { pasangTes } from './tes.js';
const main = document.querySelector('main'), DASAR = 'https://x/jurusan/';
let jalur = '';
const keKunci = p => p.replace(/\/$/, '').replaceAll('/', '-') || 'awal';
function tampilkan(pindah) {
  const t = document.getElementById('h-' + (location.hash.slice(1) || 'awal')) || document.getElementById('h-awal');
  jalur = t.dataset.jalur; main.replaceChildren(t.content.cloneNode(true));
  document.title = t.dataset.judul + ' — Si Paling Teknik';
  pasangJurusan(); if (jalur === '') pasangAwal(); if (jalur === 'tes/') pasangTes();
  if (pindah) { scrollTo(0, 0); const h = main.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href]'); if (!a || ev.defaultPrevented) return;
  const h = a.getAttribute('href');
  if (/^https?:/.test(h)) return;
  ev.preventDefault();
  if (h[0] === '#') { const x = document.getElementById(h.slice(1)), d = x?.closest('details'); if (d) d.open = true; x?.scrollIntoView(); return; }
  const u = new URL(h, DASAR + jalur), k = keKunci(u.pathname.replace('/jurusan/', ''));
  if (location.hash.slice(1) === k) tampilkan(true); else location.hash = k;
});
addEventListener('hashchange', () => tampilkan(true));
tampilkan(false);
