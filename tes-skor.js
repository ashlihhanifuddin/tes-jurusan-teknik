// Dibuat oleh frontend/tools/bangun-tes.mjs. Jangan diubah langsung.
// Penilaian tes jurusan 28. Masukan: jawaban per bagian. Keluaran: urutan jurusan dan sebutan hasil.
import {J} from './tes-data.js';
export const BOBOT={minat:.25,objek:.45,gaya:.15,mampu:.15};
export const BAGIAN=Object.keys(BOBOT);
const rata=a=>a.reduce((x,y)=>x+y,0)/a.length;
const pola=(a,b)=>{const p=rata(a),q=rata(b);let x=0,y=0,z=0;for(let i=0;i<a.length;i++){const u=a[i]-p,v=b[i]-q;x+=u*v;y+=u*u;z+=v*v}return y&&z?x/Math.sqrt(y*z):0};
// Kemiripan mentah: minat, objek, mampu = bentuk pola (naik turunnya), gaya = jarak
const MIRIP={minat:pola,objek:pola,mampu:pola,gaya:(a,b)=>1-rata(a.map((x,i)=>Math.abs(x-b[i])))/4};
export const mentah=s=>Object.fromEntries(BAGIAN.map(b=>[b,J.map(j=>MIRIP[b](s[b],j[b]))]));
// Tabel tebakan: rata-rata dan sebaran kemiripan kalau dijawab asal
export const buatTebakan=(acak,n=4000)=>{const S=Array.from({length:n},()=>mentah(acak()));return Object.fromEntries(BAGIAN.map(b=>[b,J.map((_,k)=>{const x=S.map(s=>s[b][k]),m=rata(x);return{m,s:Math.sqrt(rata(x.map(v=>(v-m)**2)))}})]))};
export const skor=(s,teb,w=BOBOT)=>{const m=mentah(s),n=Math.sqrt(BAGIAN.reduce((a,b)=>a+w[b]**2,0));return J.map((j,k)=>({id:j.id,skor:BAGIAN.reduce((a,b)=>a+w[b]*(m[b][k]-teb[b][k].m)/teb[b][k].s,0)/n})).sort((a,b)=>b.skor-a.skor)};
// Sebutan hasil. AMBANG = nilai teratas yang hanya dilewati 10% jawaban asal (lihat simulasi.mjs bagian 1)
export const AMBANG=2.5,SERI=.5;
export const sebutan=h=>{const seri=h.filter(x=>h[0].skor-x.skor<SERI).length;return h[0].skor<AMBANG||seri>=4?'belum mengerucut':seri>1?'beberapa arah':'satu arah'};
