// Data & helper kampus Pelajarin XI — semua lokal, tanpa backend.
import {KURIKULUM} from './kurikulum.js'
export const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
export const SEMESTERS=[1,2,3,4,5,6,7,8]
const KODE_PRODI={1:'TI',2:'MB',3:'AK',4:'PS',5:'HK'}

// Cari mata kuliah di kurikulum. Urutan: semester yang diminta di prodi itu,
// lalu semua semester prodi itu, lalu prodi lain. Return null bila tidak ketemu.
export function infoMatkul(matkul,prodiId,semester){
  const cari=(pid,sem)=>{
    const daftar=KURIKULUM[pid]?.[sem]||[]
    const index=daftar.findIndex(m=>m.nama===matkul)
    return index<0?null:{...daftar[index],prodiId:Number(pid),semester:Number(sem),index}
  }
  if(prodiId&&semester){const r=cari(prodiId,semester);if(r)return r}
  if(prodiId)for(const sem of SEMESTERS){const r=cari(prodiId,sem);if(r)return r}
  for(const pid of Object.keys(KURIKULUM))for(const sem of SEMESTERS){const r=cari(pid,sem);if(r)return r}
  return null
}
// SKS asli dari kurikulum; hash hanya cadangan untuk nama di luar kurikulum.
export const sksOf=(m,prodiId,semester)=>infoMatkul(m,prodiId,semester)?.sks??(2+hash(m)%3)
export const buatNIM=(nama,prodiId,tahun=new Date().getFullYear())=>
  `${String(tahun).slice(2)}${String(prodiId).padStart(2,'0')}${String(1000+hash(nama.toLowerCase().trim())%9000)}`
export const gradeOf=skor=>skor>=85?['A',4]:skor>=78?['AB',3.5]:skor>=70?['B',3]:skor>=63?['BC',2.5]:skor>=55?['C',2]:skor>=40?['D',1]:['E',0]
export const HARI=['Senin','Selasa','Rabu','Kamis','Jumat']
const JAM=['08.00–09.40','10.00–11.40','13.00–14.40','15.00–16.40','19.00–20.40']
// Slot anti-bentrok: posisi matkul dalam daftar semester kurikulum menentukan
// slotnya, jadi dalam satu semester tidak ada dua matkul hari+jam sama
// (maks 6 matkul/semester, slot di bawah 6 unik; cadangan rumus unik s.d. 25).
const SLOT=[['Senin',0],['Selasa',1],['Rabu',0],['Kamis',2],['Jumat',1],['Senin',2]]
const slotOf=index=>{
  const [hari,j]=SLOT[index]||[HARI[index%5],Math.floor(index/5)%JAM.length]
  return{hari,jam:JAM[j]}
}
// jadwalOf(matkul, prodiId, semester) — deterministik dari posisi kurikulum.
// semester boleh kosong (dicari semester asalnya). Nama di luar kurikulum:
// slot cadangan dari hash, tetap stabil.
export function jadwalOf(matkul,prodiId,semester){
  const info=infoMatkul(matkul,prodiId,semester)
  if(!info){
    const index=hash(matkul)%6
    return{...slotOf(index),ruang:'Ruang '+(101+hash(matkul)%20),dosen:'Mbak You, M.Pd.',
      slot:index,semester:semester||null,sks:sksOf(matkul),jenis:'wajib'}
  }
  const kode=KODE_PRODI[info.prodiId]||'XI'
  return{...slotOf(info.index),
    ruang:`Ruang ${kode}-${info.semester}0${info.index+1}`,
    dosen:'Mbak You, M.Pd.',slot:info.index,semester:info.semester,
    sks:info.sks,jenis:info.jenis}
}
// Pasangan bentrok dari daftar matkul terpilih (nama string atau {nama}).
// Matkul campuran dari semester lain memakai slot semester asalnya, jadi
// bentrok data lama/campuran tetap ketahuan. Return [] bila aman.
export function cekBentrok(daftar,prodiId,semester){
  const items=(daftar||[]).map(m=>{
    const nama=typeof m==='string'?m:m.nama
    return{nama,...jadwalOf(nama,prodiId,semester)}
  })
  const bentrok=[]
  for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
    const a=items[i],b=items[j]
    if(a.nama!==b.nama&&a.hari===b.hari&&a.jam===b.jam)
      bentrok.push({a:a.nama,b:b.nama,hari:a.hari,jam:a.jam,ruangA:a.ruang,ruangB:b.ruang,
        pesan:`${a.nama} bentrok dengan ${b.nama}: sama-sama ${a.hari} ${a.jam}.`})
  }
  return bentrok
}
const JENIS_TUGAS=[
 ['Rangkuman bab acuan','Baca bab pertama buku acuan mata kuliah ini, lalu tulis rangkuman 150-250 kata dengan bahasamu sendiri: konsep inti, istilah penting, dan satu contoh nyata.'],
 ['Studi kasus','Ambil satu contoh nyata di sekitarmu yang berkaitan dengan mata kuliah ini. Jelaskan kasusnya, konsep apa yang bekerja di dalamnya, dan kesimpulanmu. Minimal 150 kata.'],
 ['Esai konsep dasar','Jelaskan satu konsep paling dasar mata kuliah ini seolah mengajari teman yang belum tahu apa-apa. Sertakan definisi, contoh, dan kesalahan umum pemula. Minimal 150 kata.'],
 ['Analisis kritis','Pilih satu topik mata kuliah ini, bandingkan dua sudut pandang atau dua cara penyelesaian, lalu tulis pendapatmu mana yang lebih baik dan alasannya. Minimal 150 kata.']]
export const tugasOf=matkul=>[0,1].map(k=>{
  const h=hash(matkul+k),d=new Date();d.setDate(d.getDate()+2+h%12)
  const [jenis,detail]=JENIS_TUGAS[(h+k)%4]
  return{id:matkul+'#'+k,matkul,judul:`${jenis}: ${matkul}`,
    tenggat:d.toISOString().slice(0,10),detail}})
export const PENGUMUMAN=[
 {judul:'Kampus digital gratis untuk semua',isi:'Pelajarin XI terbuka gratis bagi siapa pun yang ingin kuliah tapi terkendala biaya. Tidak ada SPP, tidak ada uang pangkal, cukup perangkat dan semangat belajar.',tag:'Rektorat'},
 {judul:'Kelas bersama Mbak You 24/7',isi:'Dosen AI Mbak You siap mengajar kapan saja. Masuk ke mata kuliah, tanya apa pun, dan dengarkan penjelasannya dengan suara.',tag:'Akademik'},
 {judul:'Kuis menentukan nilai akhir',isi:'Nilai tiap mata kuliah diambil dari skor kuis terbaikmu. Ulangi kuis untuk memperbaiki nilai dan menaikkan IPK.',tag:'Akademik'},
 {judul:'KTM digital sudah bisa diunduh',isi:'Kartu Tanda Mahasiswa digitalmu ada di menu Profil. Unduh sebagai gambar PNG dan simpan di galeri.',tag:'Kemahasiswaan'}]
export const kalenderAkademik=(tahun=new Date().getFullYear())=>[
 ['Pendaftaran mahasiswa baru','Sepanjang tahun, gratis'],
 ['Perkuliahan semester ganjil',`September ${tahun} – Januari ${tahun+1}`],
 ['Ujian tengah semester',`November ${tahun}`],
 ['Ujian akhir semester',`Januari ${tahun+1}`],
 ['Perkuliahan semester genap',`Februari – Juni ${tahun+1}`],
 ['Wisuda daring',`Juli ${tahun+1}`]]
export const fmtTanggal=iso=>new Date(iso+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
export const hariIni=()=>new Date().toISOString().slice(0,10)
