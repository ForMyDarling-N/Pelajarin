// Data & helper kampus Pelajarin XI — semua lokal, tanpa backend.
export const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
export const sksOf=m=>2+hash(m)%3 // 2-4 SKS, stabil per mata kuliah
export const buatNIM=(nama,prodiId,tahun=new Date().getFullYear())=>
  `${String(tahun).slice(2)}${String(prodiId).padStart(2,'0')}${String(1000+hash(nama.toLowerCase().trim())%9000)}`
export const gradeOf=skor=>skor>=85?['A',4]:skor>=78?['AB',3.5]:skor>=70?['B',3]:skor>=63?['BC',2.5]:skor>=55?['C',2]:skor>=40?['D',1]:['E',0]
export const HARI=['Senin','Selasa','Rabu','Kamis','Jumat']
const JAM=['08.00–09.40','10.00–11.40','13.00–14.40','15.00–16.40','19.00–20.40']
export const jadwalOf=(matkul,i)=>({hari:HARI[(i+hash(matkul))%5],jam:JAM[(i*2+hash(matkul))%5],
  ruang:'Ruang '+(101+hash(matkul)%20),dosen:'Mbak You, M.Pd.'})
const JENIS_TUGAS=['Rangkuman materi','Studi kasus','Kuis mandiri','Presentasi singkat','Latihan soal']
export const tugasOf=matkul=>[0,1].map(k=>{
  const h=hash(matkul+k),d=new Date();d.setDate(d.getDate()+2+h%12)
  return{id:matkul+'#'+k,matkul,judul:`${JENIS_TUGAS[h%5]}: ${matkul}`,
    tenggat:d.toISOString().slice(0,10),
    detail:'Kerjakan setelah sesi kelas bersama Mbak You, lalu tandai selesai di sini.'}})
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
