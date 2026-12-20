import {useEffect,useMemo,useRef,useState} from 'react'
import {PRODI,JADWAL} from './data.js'
import {REFERENSI} from './references.js'
import {tanyaAI,buatKuis,nilaiTugas,bukuOf,videoOf} from './ai.js'
import Avatar from './Avatar.jsx'
import Ktm from './Ktm.jsx'
import {useTTS} from './tts.js'
import {muatData,simpanData} from './db.js'
import {sksOf,buatNIM,gradeOf,jadwalOf,tugasOf,PENGUMUMAN,kalenderAkademik,fmtTanggal,hariIni,HARI} from './campus.js'

const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const ytId=u=>u?.match(/v=([\w-]+)/)?.[1]
const kosong={student:null,krs:{},absen:[],tugas:{},progress:{}}
// Ikon SVG konsisten (stroke, gaya app modern), bukan emoji acak.
const I=({d,fill})=> <svg viewBox="0 0 24 24" className="ic" fill={fill?'currentColor':'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
const ICON={
 home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
 book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
 task:'M9 6h11M9 12h11M9 18h11M4 5l1 1 2-2M4 11l1 1 2-2M4 17l1 1 2-2',
 lib:'M4 3v18M8 3v18M12 4l5 17M4 21h16',
 user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5',
 cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
 chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',
 mega:'M3 11v3l4 1 2 5h2l-1.8-5L21 18V5L7 10H3z',
 card:'M3 6h18v12H3zM3 10h18M7 15h4',
 play:'M6 4l14 8-14 8z',
 send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',
 check:'M4 12.5 9.5 18 20 6.5',
 sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5 18 6M6 18l-1.5 1.5',
 moon:'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
 grad:'M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5',
 clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
 fire:'M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1-.5-2-1-3 2 1.5 3 3.5 3 6a8 8 0 1 1-16 0c0-5 6-7 8-10z',
 search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
 arrow:'M5 12h14M13 6l6 6-6 6',
 back:'M19 12H5M11 6l-6 6 6 6',
 vol:'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
 stop:'M7 7h10v10H7z',
 pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
}
const BOTTOM=[['dashboard','Beranda','home'],['kelas','Kelas','book'],['tugas','Tugas','task'],['perpus','Perpus','lib'],['profil','Profil','user']]

export default function App(){
  const [data,setData]=useState(null);const [mode,setMode]=useState('demo')
  const [view,setView]=useState('dashboard');const [matkul,setMatkul]=useState(null);const [tab,setTab]=useState('kelas')
  const [dark,setDark]=useState(()=>load('pxi_dark',false))
  useEffect(()=>{muatData().then(({data:d,mode:m})=>{setMode(m);setData({...kosong,...(d||{})})})},[])
  useEffect(()=>{if(data)simpanData(data)},[data])
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('pxi_dark',JSON.stringify(dark))},[dark])
  const upd=fn=>setData(d=>({...d,...fn(d)}))
  if(!data)return <div className="splash"><div className="splash-logo">P<span>XI</span></div><div className="loadbar"><i/></div><p>Memuat kampus…</p></div>
  const {student,progress}=data
  const prodi=student?PRODI.find(p=>p.id===student.prodiId):null
  const sem=student?.semester||1
  const krsSem=data.krs[sem]||[]
  const semuaKrs=Object.values(data.krs).flat()
  const dinilai=semuaKrs.filter(m=>progress[m]!=null)
  const sksTotal=semuaKrs.reduce((a,m)=>a+sksOf(m),0)
  const sksLulus=dinilai.filter(m=>progress[m]>=55).reduce((a,m)=>a+sksOf(m),0)
  const ipk=dinilai.length?(dinilai.reduce((a,m)=>a+gradeOf(progress[m])[1]*sksOf(m),0)/dinilai.reduce((a,m)=>a+sksOf(m),0)):0
  const presensi=data.absen.length?Math.min(100,Math.round(data.absen.length/Math.max(1,Math.ceil((Date.now()-new Date(student?.daftar||Date.now()))/864e5)*5/7)*100)):0

  if(!student)return <Landing dark={dark} setDark={setDark} mode={mode} onDaftar={(nama,p,semester)=>{
    const angkatan=new Date().getFullYear()
    upd(()=>({student:{nama,prodiId:p.id,semester,angkatan,nim:buatNIM(nama,p.id,angkatan),daftar:hariIni()},
      krs:{[semester]:JADWAL[p.id][semester]}}))}}/>

  const bukaMatkul=(m,t='kelas')=>{setMatkul(m);setTab(t);window.scrollTo({top:0})}
  const go=v=>{setView(v);setMatkul(null);window.scrollTo({top:0})}
  const tugasSemua=krsSem.flatMap(tugasOf)
  const tugasSelesai=tugasSemua.filter(t=>data.tugas[t.id]?.skor>=60).length

  return <div className="app">
    <header className="appbar">
      <div className="appbar-in">
        <div className="brand"><span className="brand-mark">P</span><div><b>Pelajarin XI</b><small>Kampus Digital AI</small></div></div>
        <button className="icon-btn" aria-label="Ganti tema" onClick={()=>setDark(!dark)}><I d={dark?ICON.sun:ICON.moon}/></button>
      </div>
    </header>
    <main className="shell">
    {mode==='demo'&&!matkul&&<p className="demo-bar">Mode demo lokal — data di perangkat ini. Hubungkan Firestore agar tersimpan di cloud.</p>}

    {matkul?<Course key={matkul} matkul={matkul} tab={tab} setTab={setTab} prodi={prodi}
        onBack={()=>setMatkul(null)}
        onKuisDone={skor=>upd(d=>({progress:{...d.progress,[matkul]:Math.max(d.progress[matkul]||0,skor)}}))}/>
    :view==='dashboard'?<div className="fade">
      <section className="hero-card" style={{'--c':prodi.warna}}>
        <div className="hero-top">
          <div><small>MAHASISWA AKTIF · {prodi.kode} · SEMESTER {sem}</small>
            <h2>Halo, {student.nama.split(' ')[0]}!</h2>
            <p>{prodi.nama} · NIM {student.nim}</p></div>
          <div className="ring" style={{"--p":`${Math.min(100,sksLulus/144*100)}%`}}><b>{sksLulus}</b><span>SKS lulus</span></div>
        </div>
        <div className="hero-actions">
          <button className="btn white" disabled={data.absen.includes(hariIni())}
            onClick={()=>upd(d=>({absen:[...d.absen,hariIni()]}))}>
            <I d={ICON.check}/>{data.absen.includes(hariIni())?'Sudah absen hari ini':'Absen hari ini'}</button>
          <button className="btn glass" onClick={()=>upd(d=>({student:{...d.student,semester:sem===1?2:1}}))}>Semester {sem===1?2:1}</button>
        </div>
      </section>

      <section className="menu-grid">
        {[['krs','KRS','card','#f97316'],['jadwal','Jadwal','cal','#0ea5e9'],['nilai','Nilai & IPK','chart','#8b5cf6'],
          ['info','Info Kampus','mega','#ec4899'],['tugas','Tugas','task','#00b14f'],['perpus','Perpustakaan','lib','#eab308']]
          .map(([v,l,ic,c])=><button key={v} className="menu-item" onClick={()=>go(v)}>
            <span className="menu-ic" style={{background:c}}><I d={ICON[ic]}/></span>{l}
            {v==='tugas'&&tugasSemua.length>tugasSelesai&&<em className="dot-badge">{tugasSemua.length-tugasSelesai}</em>}
          </button>)}
      </section>

      <section className="stat-row">
        {[['IPK',ipk?ipk.toFixed(2):'0.00','dari 4.00'],['SKS diambil',sksTotal,'dari 144'],['Presensi',presensi+'%',data.absen.length+' hari'],['Tugas',`${tugasSelesai}/${tugasSemua.length}`,'selesai dinilai']]
          .map(([l,v,s])=><div key={l} className="stat"><small>{l}</small><b>{v}</b><span>{s}</span></div>)}
      </section>

      <div className="sec-head"><h3>Kelas semester {sem}</h3><button onClick={()=>go('krs')}>Atur KRS</button></div>
      {krsSem.length?<section className="course-list">{krsSem.map((c,i)=>{const b=bukuOf(c);return (
        <button key={c} className="course-card reveal" style={{animationDelay:`${i*50}ms`}} onClick={()=>bukaMatkul(c)}>
          <span className="course-ic" style={{background:prodi.warna}}>{c.split(' ').slice(0,2).map(w=>w[0]).join('')}</span>
          <span className="grow"><b>{c}</b>
            <small>{sksOf(c)} SKS · {jadwalOf(c,i).hari} {jadwalOf(c,i).jam}</small>
            {b&&<small className="ref-line">Acuan: {b.judul} — {b.penulis}</small>}</span>
          {progress[c]!=null?<span className="grade-chip">{gradeOf(progress[c])[0]}</span>:<I d={ICON.arrow}/>}
        </button>)})}</section>
      :<p className="hint">KRS semester ini kosong. Ambil mata kuliah di menu KRS dulu ya.</p>}
    </div>

    :view==='kelas'?<div className="fade">
      <div className="sec-head"><h3>Semua kelas {prodi.nama}</h3></div>
      {[1,2].map(s=><section key={s}><p className="group-label">Semester {s}</p>
        <div className="course-list">{JADWAL[prodi.id][s].map((c,i)=>
          <button key={c} className="course-card" onClick={()=>bukaMatkul(c)}>
            <span className="course-ic" style={{background:prodi.warna}}>{c.split(' ').slice(0,2).map(w=>w[0]).join('')}</span>
            <span className="grow"><b>{c}</b><small>{sksOf(c)} SKS · dosen Mbak You</small></span>
            {progress[c]!=null?<span className="grade-chip">{gradeOf(progress[c])[0]}</span>:<I d={ICON.arrow}/>}
          </button>)}</div></section>)}
    </div>

    :view==='krs'?<div className="fade"><div className="sec-head"><h3>Kartu Rencana Studi</h3><span className="chip">{krsSem.reduce((a,m)=>a+sksOf(m),0)} SKS</span></div>
      <p className="hint">Semester {sem} · centang mata kuliah yang kamu ambil.</p>
      <section className="list">{JADWAL[prodi.id][sem].map(m=>{const ambil=krsSem.includes(m);return <label key={m} className={'row'+(ambil?' on':'')}>
        <input type="checkbox" checked={ambil} onChange={()=>upd(d=>({krs:{...d.krs,[sem]:ambil?krsSem.filter(x=>x!==m):[...krsSem,m]}}))}/>
        <span className="grow"><b>{m}</b><small>{sksOf(m)} SKS</small></span>
        {progress[m]!=null&&<span className="grade-chip">{gradeOf(progress[m])[0]}</span>}</label>})}</section></div>

    :view==='jadwal'?<div className="fade"><div className="sec-head"><h3>Jadwal kuliah</h3></div>
      {HARI.map(h=>{const items=krsSem.map((m,i)=>({m,...jadwalOf(m,i)})).filter(x=>x.hari===h)
        return <section key={h} className="day-card"><h4>{h}</h4>{items.length?items.map(x=>
          <button key={x.m} className="row btn-row" onClick={()=>bukaMatkul(x.m)}>
            <span className="time-chip">{x.jam.split('–')[0]}</span>
            <span className="grow"><b>{x.m}</b><small>{x.jam} · {x.ruang} · {x.dosen}</small></span><I d={ICON.arrow}/></button>)
          :<p className="hint">Tidak ada kuliah.</p>}</section>})}</div>

    :view==='tugas'?<Tugas data={data} krsSem={krsSem} upd={upd}/>
    :view==='nilai'?<div className="fade"><div className="sec-head"><h3>Transkrip nilai</h3></div>
      <section className="stat-row three">{[['IPK',ipk?ipk.toFixed(2):'—'],['SKS lulus',sksLulus],['Matkul dinilai',dinilai.length]]
        .map(([l,v])=><div key={l} className="stat"><small>{l}</small><b>{v}</b></div>)}</section>
      <section className="list">{semuaKrs.map(m=><div key={m} className="row">
        <span className="grow"><b>{m}</b><small>{sksOf(m)} SKS</small></span>
        {progress[m]!=null?<span className="grade-chip big">{gradeOf(progress[m])[0]} · {progress[m]}</span>
          :<button className="btn small" onClick={()=>bukaMatkul(m,'kuis')}>Ikut kuis</button>}</div>)}</section>
      <p className="hint">Nilai dari skor kuis terbaik tiap mata kuliah.</p></div>

    :view==='perpus'?<Perpus prodi={prodi} bukaMatkul={bukaMatkul}/>
    :view==='info'?<div className="fade"><div className="sec-head"><h3>Info kampus</h3></div>
      <section className="list">{PENGUMUMAN.map(p=><article key={p.judul} className="row col">
        <span className="chip">{p.tag}</span><b>{p.judul}</b><p className="hint">{p.isi}</p></article>)}</section>
      <div className="sec-head"><h3>Kalender akademik</h3></div>
      <section className="list">{kalenderAkademik(student.angkatan).map(([a,b])=>
        <div key={a} className="row"><span className="grow"><b>{a}</b></span><span className="hint">{b}</span></div>)}</section></div>

    :<div className="fade"><div className="sec-head"><h3>Profil mahasiswa</h3></div>
      <section className="profile-card">
        <div className="profile-head"><span className="avatar-init">{student.nama.trim()[0]?.toUpperCase()}</span>
          <div><b>{student.nama}</b><small>{prodi.nama} · Semester {sem}</small><small>NIM {student.nim}</small></div></div>
        <div className="list plain">
          {[['Angkatan',student.angkatan],['Terdaftar sejak',fmtTanggal(student.daftar)],
            ['Penyimpanan data',mode==='firestore'?'Firestore (cloud)':'Demo lokal (perangkat ini)'],
            ['IPK',ipk?ipk.toFixed(2):'—'],['SKS lulus',sksLulus+' / 144']]
            .map(([k,v])=><div key={k} className="row"><span className="grow"><small>{k}</small><b>{v}</b></span></div>)}
        </div>
        <Ktm student={student} prodi={prodi}/>
        <button className="btn danger-ghost" onClick={()=>{if(confirm('Hapus semua data mahasiswa di perangkat ini?'))setData(kosong)}}>Keluar & hapus data lokal</button>
      </section></div>}
    </main>

    {!matkul&&<nav className="bottom-nav">{BOTTOM.map(([v,l,ic])=>
      <button key={v} className={view===v||(v==='kelas'&&['krs','jadwal'].includes(view))?'on':''} onClick={()=>go(v)}>
        <I d={ICON[ic]}/><span>{l}</span>
        {v==='tugas'&&tugasSemua.length>tugasSelesai&&<em className="dot-badge nav">{tugasSemua.length-tugasSelesai}</em>}
      </button>)}</nav>}
  </div>
}

function Landing({dark,setDark,mode,onDaftar}){
  const [nama,setNama]=useState('');const [pilih,setPilih]=useState(null);const [sem,setSem]=useState(1)
  const total=useMemo(()=>Object.values(JADWAL).flatMap(s=>Object.values(s).flat()).length,[])
  return <div className="app landing">
    <header className="appbar"><div className="appbar-in">
      <div className="brand"><span className="brand-mark">P</span><div><b>Pelajarin XI</b><small>Kampus Digital AI</small></div></div>
      <button className="icon-btn" aria-label="Ganti tema" onClick={()=>setDark(!dark)}><I d={dark?ICON.sun:ICON.moon}/></button>
    </div></header>
    <main className="shell">
      <section className="landing-hero reveal">
        <span className="chip light">GRATIS · TANPA SPP</span>
        <h1>Kuliah kapan saja,<br/>diajari Mbak You.</h1>
        <p>Buat teman-teman yang belum bisa lanjut kuliah: daftar gratis, dapat KTM digital, ambil KRS, masuk ruang kuliah dosen AI, kerjakan tugas yang dinilai langsung, kumpulkan SKS.</p>
        <div className="landing-stats">
          <div><b>5</b><span>Program studi</span></div><div><b>{total}</b><span>Mata kuliah</span></div><div><b>Rp0</b><span>Biaya kuliah</span></div>
        </div>
      </section>
      <div className="sec-head"><h3>1. Pilih program studi</h3></div>
      <section className="prodi-list">{PRODI.map((p,i)=>
        <button key={p.id} className={'prodi-card reveal'+(pilih?.id===p.id?' picked':'')}
          style={{animationDelay:`${i*60}ms`}} onClick={()=>setPilih(p)}>
          <span className="course-ic big" style={{background:p.warna}}>{p.kode}</span>
          <span className="grow"><b>{p.nama}</b><small>{p.deskripsi}</small><small className="prospek">{p.prospek}</small></span>
          {pilih?.id===p.id?<span className="check-chip"><I d={ICON.check}/></span>:<I d={ICON.arrow}/>}
        </button>)}</section>
      <div className="sec-head"><h3>2. Buat KTM mahasiswa baru</h3></div>
      <form className="form-card" onSubmit={e=>{e.preventDefault();if(nama.trim()&&pilih)onDaftar(nama.trim(),pilih,sem)}}>
        <label>Nama lengkap<input value={nama} onChange={e=>setNama(e.target.value)} placeholder="Nama sesuai KTM" maxLength={60} required/></label>
        <label>Semester awal<select value={sem} onChange={e=>setSem(+e.target.value)}>
          <option value={1}>Semester 1</option><option value={2}>Semester 2</option></select></label>
        <button className="btn big full" disabled={!nama.trim()||!pilih}>
          {pilih?`Daftar & buat KTM ${pilih.kode}`:'Pilih program studi dulu'}</button>
        <p className="hint">NIM dibuat otomatis. {mode==='firestore'?'Data tersimpan aman di Firestore.':'Mode demo: data tersimpan di perangkat ini.'}</p>
      </form>
      <footer>Pelajarin XI · Belajar tanpa gerbang kampus</footer>
    </main>
  </div>
}

// ===== Ruang kuliah: panggung dosen + papan materi, BUKAN chat =====
function Course({matkul,tab,setTab,prodi,onBack,onKuisDone}){
  const buku=bukuOf(matkul),video=videoOf(matkul)
  return <div className="fade course-page">
    <div className="course-head">
      <button className="icon-btn plain" onClick={onBack} aria-label="Kembali"><I d={ICON.back}/></button>
      <div className="grow"><h2>{matkul}</h2><small>{sksOf(matkul)} SKS · {prodi.nama} · dosen Mbak You</small></div>
    </div>
    <div className="tabbar">{[['kelas','Ruang Kuliah'],['materi','Materi & Buku'],['kuis','Kuis']].map(([k,l])=>
      <button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{l}</button>)}</div>
    {tab==='kelas'&&<RuangKuliah matkul={matkul} buku={buku}/>}
    {tab==='materi'&&<Materi matkul={matkul} buku={buku} video={video}/>}
    {tab==='kuis'&&<Kuis matkul={matkul} onDone={onKuisDone}/>}
  </div>
}

const TOPIK=m=>[
  ['Mulai dari nol',`Mulai kuliah ${m} dari konsep paling dasar, urut dan pelan-pelan.`],
  ['Contoh nyata',`Jelaskan ${m} lewat contoh nyata kehidupan sehari-hari.`],
  ['Peta konsep',`Buat peta konsep ${m}: konsep inti dan hubungan antar konsepnya.`],
  ['Bab acuan',`Bahasa bab awal buku acuan ${m}: apa isinya dan kenapa penting.`],
  ['Latihan mini',`Beri satu latihan mini ${m} lalu bahas jawabannya langkah demi langkah.`],
]
function RuangKuliah({matkul,buku}){
  const [papan,setPapan]=useState(()=>load('pxi_papan_'+matkul,null)||{
    judul:'Selamat datang di kelas '+matkul,
    isi:`Halo, aku Mbak You, dosen ${matkul} kamu.${buku?` Kelas ini mengacu pada buku "${buku.judul}" karya ${buku.penulis} (${buku.tahun}).`:''} Pilih topik di bawah atau tulis pertanyaanmu, aku jelaskan di papan ini sambil bicara.`,
    tanya:null})
  const [riwayat,setRiwayat]=useState(()=>load('pxi_riwayat_'+matkul,[]))
  const [input,setInput]=useState('');const [busy,setBusy]=useState(false);const busyRef=useRef(false)
  const tts=useTTS()
  useEffect(()=>{localStorage.setItem('pxi_papan_'+matkul,JSON.stringify(papan))},[papan,matkul])
  useEffect(()=>{localStorage.setItem('pxi_riwayat_'+matkul,JSON.stringify(riwayat.slice(-8)))},[riwayat,matkul])
  useEffect(()=>()=>tts.stop(),[])
  async function ajar(pertanyaan,judul){
    const q=(pertanyaan||'').trim()
    if(!q||busyRef.current)return // guard anti dobel kirim
    busyRef.current=true;setBusy(true);tts.stop();setInput('')
    try{
      const a=await tanyaAI(q,matkul)
      setPapan({judul:judul||q,isi:a,tanya:q})
      setRiwayat(r=>[...r.filter(x=>x!==q),q])
      tts.speak(a)
    }catch(e){setPapan({judul:'Koneksi terganggu',isi:e.message,tanya:q})}
    busyRef.current=false;setBusy(false)
  }
  const state=busy?'thinking':tts.speaking?'speaking':'idle'
  return <section className="lecture">
    <div className="stage-card">
      <div className="stage-bg"><span/><span/><span/></div>
      <Avatar state={state} size={168}/>
      <div className="stage-name"><b>Mbak You, M.Pd.</b>
        <small><i className="dot"/> {busy?'Sedang menyiapkan materi…':tts.speaking?'Sedang mengajar':'Dosen AI · '+matkul}</small></div>
      {tts.speaking&&tts.chunk&&<p className="subtitle" key={tts.chunk}>{tts.chunk}</p>}
      <div className="voice-row">
        {tts.supported&&(tts.speaking
          ?<button className="btn small danger" onClick={tts.stop}><I d={ICON.stop}/> Stop suara</button>
          :<button className="btn small" onClick={()=>tts.speak(papan.isi)}><I d={ICON.vol}/> Dengarkan penjelasan</button>)}
        {tts.voiceName&&<small className="hint">{tts.voiceName}</small>}
      </div>
    </div>

    <article className={'board'+(busy?' loading':'')} aria-live="polite">
      <header><span className="board-tag">PAPAN MATERI</span>
        {buku&&<span className="board-ref">Acuan: {buku.judul} — {buku.penulis} ({buku.tahun})</span>}</header>
      <h3>{busy?'Mbak You sedang menulis di papan…':papan.judul}</h3>
      {busy?<div className="skeleton"><i/><i/><i/><i className="short"/></div>
        :papan.isi.split(/\n+/).filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}
    </article>

    <div className="topic-row">{TOPIK(matkul).map(([label,q])=>
      <button key={label} disabled={busy} onClick={()=>ajar(q,label+' · '+matkul)}>{label}</button>)}</div>

    <form className="ask-bar" onSubmit={e=>{e.preventDefault();ajar(input)}}>
      <input value={input} onChange={e=>setInput(e.target.value)} maxLength={800}
        placeholder={`Tanya Mbak You soal ${matkul}…`} enterKeyHint="send"/>
      <button disabled={busy||!input.trim()} aria-label="Kirim pertanyaan">{busy?'…':<I d={ICON.send}/>}</button>
    </form>

    {riwayat.length>0&&<div className="history"><small>Pernah ditanyakan</small>
      <div className="topic-row wrap">{riwayat.slice().reverse().map(q=>
        <button key={q} disabled={busy} onClick={()=>ajar(q)}>{q.length>42?q.slice(0,42)+'…':q}</button>)}</div></div>}
  </section>
}

function Materi({matkul,buku,video}){
  const id=ytId(video?.link)
  return <section className="fade">
    {buku&&<article className="book-card">
      <span className="book-cover"><I d={ICON.book}/></span>
      <div className="grow"><small>BUKU ACUAN KELAS</small><h3>{buku.judul}</h3>
        <p>{buku.penulis} · {buku.tahun}</p>
        <p className="hint">Mbak You mengajar mengikuti buku ini. Baca babnya, lalu tanya di Ruang Kuliah.</p></div>
      <a className="btn small" target="_blank" rel="noreferrer" href={buku.link}>Buka buku</a>
    </article>}
    {video&&id&&<article className="video-card">
      <div className="video"><iframe src={`https://www.youtube.com/embed/${id}`} title={video.judul}
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy"/></div>
      <div className="video-meta"><b>{video.judul}</b><small>{video.channel} · YouTube</small></div>
    </article>}
    {!buku&&!video&&<p className="hint">Referensi mata kuliah ini belum dikurasi. Minta Mbak You menjelaskan di Ruang Kuliah.</p>}
  </section>
}

function Tugas({data,krsSem,upd}){
  const semua=krsSem.flatMap(tugasOf).sort((a,b)=>a.tenggat.localeCompare(b.tenggat))
  const hasil=t=>{const v=data.tugas[t.id];return v&&typeof v==='object'?v:null}
  const selesai=semua.filter(t=>hasil(t)?.skor>=60).length
  const [buka,setBuka]=useState(null);const [jawaban,setJawaban]=useState({})
  const [menilai,setMenilai]=useState(null);const menilaiRef=useRef(false)
  async function kumpul(t){
    const j=(jawaban[t.id]||'').trim()
    if(j.length<80||menilaiRef.current)return
    menilaiRef.current=true;setMenilai(t.id)
    try{
      const r=await nilaiTugas(t,j)
      upd(d=>({tugas:{...d.tugas,[t.id]:{...r,jawaban:j,waktu:hariIni()}}}))
    }catch(e){alert(e.message)}
    menilaiRef.current=false;setMenilai(null)
  }
  return <div className="fade"><div className="sec-head"><h3>Tugas kuliah</h3><span className="chip">{selesai}/{semua.length} lulus</span></div>
    <div className="bar"><i style={{width:`${semua.length?selesai/semua.length*100:0}%`}}/></div>
    <p className="hint">Tulis jawabanmu, Mbak You yang menilai. Skor 60 ke atas = tugas lulus. Di bawah itu, perbaiki dan kumpulkan lagi.</p>
    <section className="list">{semua.map(t=>{const h=hasil(t);const lulus=h?.skor>=60
      const telat=!lulus&&t.tenggat<hariIni();const open=buka===t.id
      return <article key={t.id} className={'task-card'+(lulus?' done':'')}>
        <button className="task-head" onClick={()=>setBuka(open?null:t.id)}>
          <span className={'task-ic'+(lulus?' ok':'')}><I d={lulus?ICON.check:ICON.pen}/></span>
          <span className="grow"><b>{t.judul}</b>
            <small className={telat?'error':''}>Tenggat {fmtTanggal(t.tenggat)}{telat?' · lewat tenggat':''}</small></span>
          {h?<span className={'score-chip'+(lulus?' ok':' low')}>{h.skor}</span>:<span className="chip">Belum dikumpul</span>}
        </button>
        {open&&<div className="task-body">
          <p className="hint">{t.detail}</p>
          {bukuOf(t.matkul)&&<p className="ref-line">Acuan: {bukuOf(t.matkul).judul} — {bukuOf(t.matkul).penulis}</p>}
          {h&&<div className={'feedback'+(lulus?' ok':' low')}>
            <b>{lulus?'Lulus':'Belum lulus'} · skor {h.skor}</b><p>{h.umpanBalik}</p>
            <small>Dinilai Mbak You · {fmtTanggal(h.waktu)}</small></div>}
          <textarea rows={6} maxLength={3000} placeholder="Tulis jawaban tugasmu di sini (minimal 80 karakter)…"
            value={jawaban[t.id]??h?.jawaban??''}
            onChange={e=>setJawaban(s=>({...s,[t.id]:e.target.value}))}/>
          <div className="task-actions">
            <small className="hint">{(jawaban[t.id]??h?.jawaban??'').trim().length} karakter</small>
            <button className="btn" disabled={menilai===t.id||(jawaban[t.id]??h?.jawaban??'').trim().length<80}
              onClick={()=>kumpul(t)}>{menilai===t.id?'Mbak You menilai…':h?'Kumpulkan perbaikan':'Kumpulkan ke Mbak You'}</button>
          </div>
        </div>}
      </article>})}</section>
    {!semua.length&&<p className="hint">Ambil mata kuliah di KRS dulu, tugasnya muncul di sini.</p>}</div>
}

function Perpus({prodi,bukaMatkul}){
  const [q,setQ]=useState('')
  const semua=[...JADWAL[prodi.id][1],...JADWAL[prodi.id][2]]
    .filter(m=>(m+' '+(REFERENSI[m]?.buku.judul||'')+' '+(REFERENSI[m]?.buku.penulis||'')).toLowerCase().includes(q.toLowerCase()))
  return <div className="fade"><div className="sec-head"><h3>Perpustakaan</h3></div>
    <label className="search-bar"><I d={ICON.search}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari mata kuliah, judul buku, penulis…"/></label>
    <section className="list">{semua.map(m=>{const r=REFERENSI[m];return <article key={m} className="ref-card">
      <div className="grow"><b>{m}</b>
        {r?.buku&&<small className="ref-line">{r.buku.judul} — {r.buku.penulis} ({r.buku.tahun})</small>}
        {r?.video&&<small>Video: {r.video.judul} · {r.video.channel}</small>}</div>
      <div className="ref-actions">
        {r?.buku&&<a className="btn small ghost-btn" target="_blank" rel="noreferrer" href={r.buku.link}>Buku</a>}
        {r?.video&&<a className="btn small ghost-btn" target="_blank" rel="noreferrer" href={r.video.link}>Video</a>}
        <button className="btn small" onClick={()=>bukaMatkul(m)}>Kelas</button>
      </div></article>})}</section></div>
}

function Kuis({matkul,onDone}){
  const [qs,setQs]=useState(null);const [idx,setIdx]=useState(0);const [pick,setPick]=useState(null);const [score,setScore]=useState(0);const [busy,setBusy]=useState(false);const [err,setErr]=useState('')
  const busyRef=useRef(false)
  async function start(){if(busyRef.current)return;busyRef.current=true;setBusy(true);setErr('')
    try{setQs(await buatKuis(matkul));setIdx(0);setPick(null);setScore(0)}catch(e){setErr(e.message)}
    busyRef.current=false;setBusy(false)}
  if(!qs)return <section className="panel center fade"><span className="quiz-ic"><I d={ICON.grad}/></span><h3>Kuis {matkul}</h3>
    <p>5 soal pilihan ganda dari buku acuan, dibuatkan Mbak You. Skor terbaik tersimpan sebagai nilai.</p>
    {err&&<p className="error">{err}</p>}<button className="btn big" onClick={start} disabled={busy}>{busy?'Mbak You menyusun soal…':'Mulai kuis'}</button></section>
  if(idx>=qs.length){const pct=Math.round(score/qs.length*100);return <section className="panel center pop"><div className="score">{pct}</div><h3>{pct>=80?'Luar biasa!':pct>=60?'Bagus, lanjutkan!':'Tetap semangat!'}</h3><p>Benar {score} dari {qs.length} soal {matkul}.</p><button className="btn" onClick={start}>Kuis baru</button></section>}
  const q=qs[idx]
  return <section className="panel fade" key={idx}>
    <div className="bar"><i style={{width:`${idx/qs.length*100}%`}}/></div>
    <p className="eyebrow">SOAL {idx+1} / {qs.length}</p><h3 className="soal">{q.soal}</h3>
    <div className="opts">{q.pilihan.map((o,i)=>{
      const cls=pick===null?'':i===q.jawaban?'right':i===pick?'wrong':'dim'
      return <button key={i} className={'opt '+cls} disabled={pick!==null} onClick={()=>{setPick(i);if(i===q.jawaban)setScore(s=>s+1)}}><b>{'ABCD'[i]}</b>{o}</button>})}
    </div>
    {pick!==null&&<div className="explain pop"><b>{pick===q.jawaban?'Benar!':'Belum tepat.'}</b> {q.penjelasan||''}<br/>
      <button className="btn" onClick={()=>{if(idx+1>=qs.length)onDone(Math.round(score/qs.length*100));setIdx(idx+1);setPick(null)}}>{idx+1>=qs.length?'Lihat skor':'Soal berikutnya'}</button></div>}
  </section>
}
