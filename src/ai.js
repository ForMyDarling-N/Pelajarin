const ENDPOINT='https://api.siputzx.my.id/api/ai/glm47flash';
// Prompt ringkas: versi lama mengirim system prompt ~2.500 karakter di URL GET
// setiap request, rawan kepanjangan/timeout. Sekarang < 350 karakter.
const system=matkul=>`Kamu Mbak You, dosen muda hangat di kampus digital Pelajarin XI. Ajar mata kuliah ${matkul}. Bahasa Indonesia santai, jelas, bertahap dari dasar, beri contoh nyata dan satu pertanyaan cek pemahaman di akhir. Maksimal 350 kata. Tanpa markdown heading.`;
async function once(prompt,matkul,ms){
  const url=`${ENDPOINT}?prompt=${encodeURIComponent(prompt.slice(0,1200))}&system=${encodeURIComponent(system(matkul))}&temperature=0.4`;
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
export async function tanyaAI(prompt,matkul){
  let last;
  for(let i=0;i<2;i++){ // 1x retry otomatis
    try{return await once(prompt,matkul,i?45000:30000)}
    catch(e){last=e;if(i===0)await new Promise(r=>setTimeout(r,1200))}
  }
  throw new Error(last?.name==='AbortError'?'AI kelamaan menjawab (timeout). Coba lagi, pertanyaan lebih singkat lebih cepat.':`AI belum bisa dihubungi: ${last?.message||'koneksi gagal'}. Cek internet lalu coba lagi.`);
}
export async function buatKuis(matkul){
  const raw=await tanyaAI(`Buat tepat 5 soal pilihan ganda ${matkul} tingkat dasar. Balas HANYA JSON valid tanpa markdown: [{"soal":"...","pilihan":["A","B","C","D"],"jawaban":0,"penjelasan":"..."}] jawaban adalah indeks 0-3 yang benar.`,matkul);
  const m=raw.match(/\[[\s\S]*\]/);if(!m)throw new Error('Kuis dari AI tidak terbaca, coba buat lagi.');
  const arr=JSON.parse(m[0]);
  if(!Array.isArray(arr)||!arr.length||arr.some(q=>!q.soal||!Array.isArray(q.pilihan)||q.pilihan.length<2))throw new Error('Format kuis AI rusak, coba buat lagi.');
  return arr.slice(0,5);
}
