import {REFERENSI} from './references.js'
import {kunciCache,bacaCache,simpanCache,hapusCacheAI,infoCacheAI} from './ai-cache.js'
export {hapusCacheAI,infoCacheAI}
const ENDPOINT='https://api.siputzx.my.id/api/ai/glm47flash';
// Buku referensi matkul jadi acuan mengajar Mbak You.
export const bukuOf=matkul=>REFERENSI[matkul]?.buku||null
export const videoOf=matkul=>REFERENSI[matkul]?.video||null

// Terukur 2026-12-20 dari VM: tanya pendek 16,6 dtk, penjelasan topik 15,1 dtk,
// kuis JSON 29,1 dtk. Endpoint tidak mendukung streaming (stream=true diabaikan,
// tetap JSON utuh), jadi progres dilaporkan jujur per tahap, bukan token palsu.
// Jawaban terstruktur lebih panjang dari jawaban lama (±120 kata), jadi timeout
// ajar 32 dtk: percobaan 24 dtk terbukti timeout dua kali pada uji 2026-12-20.
const TIMEOUT={ajar:[32000,38000],panjang:[38000,42000]} // kuis & penilaian
const TEMP={ajar:0.45,kuis:0.25,nilai:0.2}

const system=matkul=>{
  const b=bukuOf(matkul)
  const acuan=b?` Acuan: "${b.judul}" (${b.penulis}, ${b.tahun}); sebut bab/topiknya yang relevan dan arahkan membaca buku itu.`:''
  return `Kamu Mbak You, dosen Pelajarin XI, mengajar ${matkul}.${acuan} Bahasa Indonesia santai dan jelas. Struktur wajib, tanpa heading markdown: (1) inti konsep 1-2 kalimat; (2) penjelasan bertahap poin-poin singkat; (3) satu contoh nyata sehari-hari;${b?' (4) kaitan bab buku acuan 1 kalimat;':''} terakhir tutup dengan tepat 1 pertanyaan cek pemahaman. Total 220-280 kata. DILARANG: salam pembuka, basa-basi, memuji atau mengulang pertanyaan, penutup generik. Langsung ke inti.`
}

class GalatAI extends Error{constructor(pesan,bolehUlang){super(pesan);this.bolehUlang=bolehUlang}}

async function once(prompt,matkul,ms,sys,temp,onTahap){
  const url=`${ENDPOINT}?prompt=${encodeURIComponent(prompt.slice(0,1400))}&system=${encodeURIComponent(sys||system(matkul))}&temperature=${temp}`;
  const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);
  try{
    let r
    try{r=await fetch(url,{signal:c.signal})}
    catch(e){throw e.name==='AbortError'?new GalatAI('timeout',true):new GalatAI(e.message||'koneksi gagal',true)}
    onTahap?.('menerima')
    // 4xx (selain 408/429) pasti gagal lagi, jangan retry buang 15+ detik.
    if(!r.ok)throw new GalatAI(`Server AI menjawab HTTP ${r.status}`,r.status>=500||r.status===408||r.status===429)
    const j=await r.json().catch(()=>{throw new GalatAI('Respons AI bukan JSON valid',false)})
    const out=j?.data?.response??j?.result??j?.response??j?.text;
    if(!j?.status||!out)throw new GalatAI('Format respons AI tidak dikenal',false);
    return String(out).replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
  }finally{clearTimeout(t)}
}

// opts: {onProgress({tahap,detik,percobaan}), cache, bypassCache, temperature, timeoutMs}
// tahap: 'cache' | 'mengirim' | 'menunggu' (tiap 1 dtk) | 'mengulang' | 'menerima' | 'selesai' | 'gagal'
// cache default aktif hanya untuk mengajar (tanpa system khusus); kuis/penilaian
// tidak pernah di-cache. Pertanyaan bebas yang mau jawaban segar: {bypassCache:true}.
export async function tanyaAIDetail(prompt,matkul,sys,opts={}){
  if(sys&&typeof sys==='object'){opts=sys;sys=null}
  const mulai=Date.now()
  const lapor=(tahap,percobaan=1)=>{try{opts.onProgress?.({tahap,detik:Math.round((Date.now()-mulai)/100)/10,percobaan})}catch{/* callback UI tidak boleh menggagalkan AI */}}
  const pakaiCache=!sys&&opts.cache!==false&&!opts.bypassCache
  const kunci=pakaiCache?kunciCache(prompt,matkul):null
  if(kunci){
    const hit=bacaCache(kunci)
    if(hit){lapor('cache');return{teks:hit,dariCache:true,ms:Date.now()-mulai,percobaan:0}}
  }
  const batas=opts.timeoutMs?[opts.timeoutMs,Math.round(opts.timeoutMs*1.25)]:(opts.panjang?TIMEOUT.panjang:TIMEOUT.ajar)
  const temp=opts.temperature??TEMP.ajar
  const detak=setInterval(()=>lapor('menunggu',percobaan),1000)
  let percobaan=1,last
  try{
    for(let i=0;i<2;i++){
      percobaan=i+1
      lapor(i?'mengulang':'mengirim',percobaan)
      try{
        const teks=await once(prompt,matkul,batas[i],sys,temp,t=>lapor(t,percobaan))
        if(kunci&&teks.length>40)simpanCache(kunci,teks) // hanya jawaban sukses yang layak
        lapor('selesai',percobaan)
        return{teks,dariCache:false,ms:Date.now()-mulai,percobaan}
      }catch(e){
        last=e
        if(!e.bolehUlang||i===1)break
        await new Promise(r=>setTimeout(r,800))
      }
    }
  }finally{clearInterval(detak)}
  lapor('gagal',percobaan)
  throw new Error(last?.message==='timeout'?'AI kelamaan menjawab (timeout). Coba lagi, pertanyaan lebih singkat lebih cepat.':`AI belum bisa dihubungi: ${last?.message||'koneksi gagal'}. Cek internet lalu coba lagi.`);
}

// API lama: tetap return string.
export async function tanyaAI(prompt,matkul,sys,opts){
  return (await tanyaAIDetail(prompt,matkul,sys,opts)).teks
}

export async function buatKuis(matkul,opts={}){
  const b=bukuOf(matkul)
  const raw=await tanyaAI(`Buat tepat 5 soal pilihan ganda ${matkul} tingkat dasar-menengah${b?` berdasarkan buku "${b.judul}" karya ${b.penulis}`:''}. Soal menguji pemahaman dan penerapan (studi kasus mini), BUKAN hafalan definisi; topik kelimanya berbeda. Pengecoh masuk akal dan sejajar panjangnya, posisi jawaban benar tersebar. Penjelasan 1 kalimat kenapa jawaban benar. Balas HANYA JSON valid tanpa markdown: [{"soal":"...","pilihan":["A","B","C","D"],"jawaban":0,"penjelasan":"..."}] jawaban indeks 0-3.`,matkul,null,{...opts,cache:false,panjang:true,temperature:TEMP.kuis});
  const m=raw.match(/\[[\s\S]*\]/);if(!m)throw new Error('Kuis dari AI tidak terbaca, coba buat lagi.');
  let arr;try{arr=JSON.parse(m[0])}catch{throw new Error('Kuis dari AI tidak terbaca, coba buat lagi.')}
  if(!Array.isArray(arr)||!arr.length||arr.some(q=>!q.soal||!Array.isArray(q.pilihan)||q.pilihan.length<2))throw new Error('Format kuis AI rusak, coba buat lagi.');
  return arr.slice(0,5).map(q=>({...q,jawaban:Math.max(0,Math.min(q.pilihan.length-1,Number(q.jawaban)||0)),penjelasan:String(q.penjelasan||'')}));
}
// Penilaian tugas oleh Mbak You: skor + umpan balik, bukan centang manual.
export async function nilaiTugas(tugas,jawaban,opts={}){
  const b=bukuOf(tugas.matkul)
  const sys=`Kamu Mbak You, dosen ${tugas.matkul} di Pelajarin XI, menilai adil dan membangun.${b?` Acuan: buku "${b.judul}" karya ${b.penulis}.`:''} Balas HANYA JSON valid tanpa markdown.`
  const raw=await tanyaAI(`Nilai tugas "${tugas.judul}". Instruksi: ${String(tugas.detail||'').slice(0,500)} Jawaban mahasiswa: """${String(jawaban||'').slice(0,1200)}""" Rubrik 0-100: ketepatan konsep 50, kelengkapan sesuai instruksi 30, contoh/analisis sendiri 20. Panduan: kosong/asalan/salah konsep inti <40; benar tapi dangkal 55-70; lengkap dan tepat 75-90; istimewa dengan analisis tajam >90. Umpan balik 2-3 kalimat menyebut isi jawaban mahasiswa secara spesifik: yang sudah bagus, yang kurang, saran perbaikan konkret. Balas HANYA JSON: {"skor":75,"umpanBalik":"..."}`,tugas.matkul,sys,{...opts,cache:false,panjang:true,temperature:TEMP.nilai})
  const m=raw.match(/\{[\s\S]*\}/);if(!m)throw new Error('Penilaian Mbak You tidak terbaca, coba kirim lagi.')
  let j;try{j=JSON.parse(m[0])}catch{throw new Error('Penilaian Mbak You tidak terbaca, coba kirim lagi.')}
  const skor=Math.max(0,Math.min(100,Math.round(Number(j.skor))))
  if(Number.isNaN(skor)||!j.umpanBalik)throw new Error('Format penilaian rusak, coba kirim lagi.')
  return {skor,umpanBalik:String(j.umpanBalik)}
}
