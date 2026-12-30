export function pasangJurusan() {
// Halaman jurusan: pilih pelajaran, soal singkat, dan tautan ke sumber yang terlipat.
(function () {
  document.querySelectorAll('[data-suka]').forEach(function (kotak) {
    var tombol = [].slice.call(kotak.querySelectorAll('.pj-pilih button'));
    function pilih(t) {
      tombol.forEach(function (b) {
        var on = b === t;
        b.setAttribute('aria-pressed', on);
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tombol.forEach(function (b) { b.addEventListener('click', function () { pilih(b); }); });
    kotak.querySelector('.pj-pilih').hidden = false;
    pilih(tombol[0]);
  });

  // Jawaban salah hanya ditandai: jawaban benar tidak dibuka dan pilihan lain tetap bisa dicoba.
  document.querySelectorAll('.pj-soal').forEach(function (s) {
    var benar = +s.getAttribute('data-jawab'), balas = s.querySelector('.pj-balas'), b = [].slice.call(s.querySelectorAll('button'));
    b.forEach(function (t, i) {
      t.addEventListener('click', function () {
        if (i === benar) {
          t.classList.add('ok');
          b.forEach(function (x) { x.disabled = true; });
          balas.textContent = 'Benar. ' + s.querySelector('template').content.textContent;
        } else {
          t.classList.add('salah');
          balas.textContent = 'Belum tepat. Lihat lagi ceritanya, lalu pilih yang lain.';
        }
      });
    });
  });

  // Tautan ke isi yang terlipat (nomor sumber) membuka lipatannya dulu.
  function buka() {
    var t = location.hash && document.getElementById(location.hash.slice(1)), d = t && t.closest('details');
    if (d && !d.open) { d.open = true; t.scrollIntoView(); }
  }
  // Di HP, bagian yang sedang dibuka digeser supaya terlihat di menu.
  var kini = document.querySelector('.pj-nav [aria-current]');
  if (kini) kini.parentNode.scrollLeft = kini.offsetLeft - 16;
})();

}
export function pasangAwal() {
/* Kunjungan pertama: tawaran tes dulu, daftar jurusan muncul setelah dilewati atau tes selesai. */
(function(){var k='spt-tes-jurusan',t=document.getElementById('tawar'),p=document.getElementById('pintu'),h=t.querySelector('h2'),s=null,l=false;
try{s=JSON.parse(localStorage.getItem(k));l=localStorage.getItem(k+'-lewati')==='1'}catch(e){}
var m=t.querySelector('.ts-utama'),w=t.querySelector('.ts-tipis'),i=t.querySelector('p');
if(s&&s.v!==3&&s.v!==4)s=null;
if(s&&s.selesai){h.textContent='Kamu sudah mengerjakan tes';i.textContent='Lihat lagi jurusan yang disarankan untukmu.';m.textContent='Lihat hasilku';w.hidden=true;return}
if(s&&s.i){h.textContent='Tesmu belum selesai';i.textContent=(s.no?'Sudah sampai soal '+s.no+' dari 120. ':'')+'Jawabanmu masih tersimpan di perangkat ini.';m.textContent='Lanjutkan tes'}
if(l){w.hidden=true;return}
p.hidden=true;w.addEventListener('click',function(){try{localStorage.setItem(k+'-lewati','1')}catch(e){}p.hidden=false;w.hidden=true;p.querySelector('a').focus()})})();
}
