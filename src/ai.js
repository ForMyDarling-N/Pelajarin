import {REFERENSI} from './references.js'
const ENDPOINT='https://api.siputzx.my.id/api/ai/glm47flash';
// Buku referensi matkul jadi acuan mengajar Mbak You.
export const bukuOf=matkul=>REFERENSI[matkul]?.buku||null
export const videoOf=matkul=>REFERENSI[matkul]?.video||null
const system=matkul=>{
  const b=bukuOf(matkul)
  const acuan=b?` Buku acuan kelas ini: "${b.judul}" karya ${b.penulis} (${b.tahun}). Mengajarlah mengikuti acuan buku itu, sebut bab/topik bukunya bila relevan, dan arahkan mahasiswa membaca buku tersebut.`:''
  return `Kamu Mbak You, dosen muda hangat di kampus digital Pelajarin XI, sedang mengajar di ruang kuliah. Mata kuliah ${matkul}.${acuan} Bahasa Indonesia santai, jelas, bertahap dari dasar, beri contoh nyata, akhiri satu pertanyaan cek pemahaman. Maksimal 320 kata. Tanpa markdown heading.`
}
async function once(prompt,matkul,ms,sys){
  const url=`${ENDPOINT}?prompt=${encodeURIComponent(prompt.slice(0,1400))}&system=${encodeURIComponent(sys||system(matkul))}&temperature=0.4`;
  const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);
  try{
    const r=await fetch(url,{signal:c.signal});
    if(!r.ok)throw new Error(`Server AI menjawab HTTP ${r.status}`);
    const j=await r.json().catch(()=>{throw new Error('Respons AI bukan JSON valid')});
    const out=j?.data?.response??j?.result??j?.response??j?.text;
    if(!j?.status||!out)throw new Error('Format respons AI tidak dikenal');
    return String(out).replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
  }finally{clearTimeout(t)}
}
export async function tanyaAI(prompt,matkul,sys){
  let last;
  for(let i=0;i<2;i++){
    try{return await once(prompt,matkul,i?45000:30000,sys)}
    catch(e){last=e;if(i===0)await new Promise(r=>setTimeout(r,1200))}
  }
  throw new Error(last?.name==='AbortError'?'AI kelamaan menjawab (timeout). Coba lagi, pertanyaan lebih singkat lebih cepat.':`AI belum bisa dihubungi: ${last?.message||'koneksi gagal'}. Cek internet lalu coba lagi.`);
}
export async function buatKuis(matkul){
  const b=bukuOf(matkul)
  const raw=await tanyaAI(`Buat tepat 5 soal pilihan ganda ${matkul} tingkat dasar${b?` berdasarkan buku "${b.judul}" karya ${b.penulis}`:''}. Balas HANYA JSON valid tanpa markdown: [{"soal":"...","pilihan":["A","B","C","D"],"jawaban":0,"penjelasan":"..."}] jawaban adalah indeks 0-3 yang benar.`,matkul);
  const m=raw.match(/\[[\s\S]*\]/);if(!m)throw new Error('Kuis dari AI tidak terbaca, coba buat lagi.');
  const arr=JSON.parse(m[0]);
  if(!Array.isArray(arr)||!arr.length||arr.some(q=>!q.soal||!Array.isArray(q.pilihan)||q.pilihan.length<2))throw new Error('Format kuis AI rusak, coba buat lagi.');
  return arr.slice(0,5);
}
// Penilaian tugas oleh Mbak You: skor + umpan balik, bukan centang manual.
export async function nilaiTugas(tugas,jawaban){
  const b=bukuOf(tugas.matkul)
  const sys=`Kamu Mbak You, dosen ${tugas.matkul} di Pelajarin XI yang menilai tugas mahasiswa dengan adil dan membangun.${b?` Acuan penilaianmu buku "${b.judul}" karya ${b.penulis}.`:''} Balas HANYA JSON valid tanpa markdown.`
  const raw=await tanyaAI(`Nilai tugas ini. Judul tugas: ${tugas.judul}. Instruksi: ${tugas.detail} Jawaban mahasiswa: """${jawaban.slice(0,1200)}""" Beri skor 0-100 berdasarkan ketepatan konsep, kelengkapan, dan contoh. Jawaban kosong/asalan skor di bawah 40. Balas HANYA JSON: {"skor":75,"umpanBalik":"2-3 kalimat: yang sudah bagus, yang kurang, saran perbaikan konkret"}`,tugas.matkul,sys)
  const m=raw.match(/\{[\s\S]*\}/);if(!m)throw new Error('Penilaian Mbak You tidak terbaca, coba kirim lagi.')
  const j=JSON.parse(m[0])
  const skor=Math.max(0,Math.min(100,Math.round(Number(j.skor))))
  if(Number.isNaN(skor)||!j.umpanBalik)throw new Error('Format penilaian rusak, coba kirim lagi.')
  return {skor,umpanBalik:String(j.umpanBalik)}
}
