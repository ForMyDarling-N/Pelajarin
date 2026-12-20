import {useEffect,useMemo,useRef,useState} from 'react'
import {PRODI,JADWAL,VIDEO} from './data.js'
import {tanyaAI,buatKuis} from './ai.js'
import Avatar from './Avatar.jsx'
import Ktm from './Ktm.jsx'
import {useTTS,splitSentences} from './tts.js'
import {muatData,simpanData} from './db.js'
import {sksOf,buatNIM,gradeOf,jadwalOf,tugasOf,PENGUMUMAN,kalenderAkademik,fmtTanggal,hariIni,HARI} from './campus.js'

const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const ytId=u=>u?.match(/v=([\w-]+)/)?.[1]
const NAV=[['dashboard','🏠 Dashboard'],['krs','📝 KRS'],['jadwal','🗓 Jadwal'],['tugas','📌 Tugas'],
  ['nilai','🎓 Nilai'],['perpus','📚 Perpustakaan'],['info','📢 Info Kampus'],['profil','🪪 Profil & KTM']]
const kosong={student:null,krs:{},absen:[],tugas:{},progress:{}}

export default function App(){
  const [data,setData]=useState(null);const [mode,setMode]=useState('demo')
  const [view,setView]=useState('dashboard');const [matkul,setMatkul]=useState(null);const [tab,setTab]=useState('kelas')
  const [dark,setDark]=useState(()=>load('pxi_dark',false))
  useEffect(()=>{muatData().then(({data:d,mode:m})=>{setMode(m);setData({...kosong,...(d||{})})})},[])
  useEffect(()=>{if(data)simpanData(data)},[data])
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('pxi_dark',JSON.stringify(dark))},[dark])
  const upd=fn=>setData(d=>({...d,...fn(d)}))
  if(!data)return <div className="page center" style={{paddingTop:80}}><div className="score">PXI</div><p>Memuat kampus…</p></div>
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

  const bukaMatkul=m=>{setMatkul(m);setTab('kelas');window.scrollTo({top:0})}
  return <div className="page">
    <header className="top sticky">
      <div className="logo">P<span>XI</span></div>
      <nav className="crumb"><b>{student.nama.split(' ')[0]}</b><span>·</span><span>{student.nim}</span><span className="hide-sm">· {prodi.nama} · Semester {sem}</span></nav>
      <button className="ghost" onClick={()=>setDark(!dark)}>{dark?'☀':'☾'}</button>
    </header>
    {mode==='demo'&&<p className="demo-bar">Mode demo lokal — data tersimpan di perangkat ini. Hubungkan Firestore (env VITE_FIREBASE_*) agar data tersimpan di cloud.</p>}
    <nav className="seg nav-seg">{NAV.map(([k,l])=><button key={k} className={!matkul&&view===k?'on':''}
      onClick={()=>{setView(k);setMatkul(null)}}>{l}</button>)}</nav>

    {matkul?<main key={matkul} className="fade">
      <button className="back" onClick={()=>setMatkul(null)}>← Kembali</button>
      <h2 className="course-title">{matkul}</h2>
      <div className="seg">{[['kelas','💬 Kelas Mbak You'],['materi','▶ Materi'],['kuis','✎ Kuis']].map(([k,l])=>
        <button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{l}</button>)}</div>
      {tab==='kelas'&&<Kelas matkul={matkul}/>}
      {tab==='materi'&&<Materi matkul={matkul}/>}
      {tab==='kuis'&&<Kuis matkul={matkul} onDone={skor=>upd(d=>({progress:{...d.progress,[matkul]:Math.max(d.progress[matkul]||0,skor)}}))}/>}
    </main>
    :view==='dashboard'?<main className="fade">
      <section className="banner" style={{'--c':prodi.warna}}>
        <div><p className="eyebrow light">MAHASISWA AKTIF · {prodi.kode} · SEMESTER {sem}</p>
          <h2>Halo, {student.nama.split(' ')[0]}!</h2><p>{prodi.nama} · NIM {student.nim} · Angkatan {student.angkatan}. Kuliah gratis, diajari Mbak You kapan saja.</p>
          <div className="banner-btns">
            <button className="btn" disabled={data.absen.includes(hariIni())}
              onClick={()=>upd(d=>({absen:[...d.absen,hariIni()]}))}>
              {data.absen.includes(hariIni())?'✓ Sudah absen hari ini':'👆 Absen hari ini'}</button>
            <button className="btn alt" onClick={()=>upd(d=>({student:{...d.student,semester:sem===1?2:1}}))}>⇄ Ganti semester</button>
          </div></div>
        <div className="ring" style={{"--p":`${Math.min(100,sksLulus/144*100)}%`}}><b>{sksLulus}</b><span>SKS lulus<br/>dari 144</span></div>
      </section>
      <section className="stat-grid">
        {[['IPK Kumulatif',ipk?ipk.toFixed(2):'0.00','skala 4.00'],['Total SKS diambil',sksTotal,'dari 144 SKS'],
          ['Beban semester',krsSem.length+' MK',krsSem.reduce((a,m)=>a+sksOf(m),0)+' SKS'],
          ['Presensi',presensi+'%',data.absen.length+' hari absen']].map(([l,v,s])=>
          <div key={l} className="panel stat-card reveal"><small>{l}</small><b>{v}</b><span>{s}</span></div>)}
      </section>
      <h3 className="sec-title">Mata kuliah semester {sem} (KRS)</h3>
      {krsSem.length?<section className="grid course-grid">{krsSem.map((c,i)=>
        <button key={c} className="card course reveal" style={{'--c':prodi.warna,animationDelay:`${i*60}ms`}} onClick={()=>bukaMatkul(c)}>
          <span className="num">{String(i+1).padStart(2,'0')}</span><h3>{c}</h3>
          <p>{sksOf(c)} SKS · {jadwalOf(c,i).hari} {jadwalOf(c,i).jam}</p>
          {progress[c]!=null&&<span className="badge">Nilai {gradeOf(progress[c])[0]} · skor {progress[c]}</span>}
          <span className="masuk">Masuk kelas →</span></button>)}</section>
      :<p className="hint">KRS semester ini kosong. Ambil mata kuliah di menu KRS dulu ya.</p>}
    </main>
    :view==='krs'?<main className="fade"><h3 className="sec-title">Kartu Rencana Studi — Semester {sem}</h3>
      <p className="hint">Centang mata kuliah yang kamu ambil semester ini. Total beban: <b>{krsSem.reduce((a,m)=>a+sksOf(m),0)} SKS</b>.</p>
      <section className="list">{JADWAL[prodi.id][sem].map(m=>{const ambil=krsSem.includes(m);return <label key={m} className={'row'+(ambil?' on':'')}>
        <input type="checkbox" checked={ambil} onChange={()=>upd(d=>({krs:{...d.krs,[sem]:ambil?krsSem.filter(x=>x!==m):[...krsSem,m]}}))}/>
        <span className="grow"><b>{m}</b><small>{sksOf(m)} SKS</small></span>
        {progress[m]!=null&&<span className="badge">{gradeOf(progress[m])[0]}</span>}</label>})}</section></main>
    :view==='jadwal'?<main className="fade"><h3 className="sec-title">Jadwal kuliah mingguan</h3>
      {HARI.map(h=>{const items=krsSem.map((m,i)=>({m,...jadwalOf(m,i)})).filter(x=>x.hari===h)
        return <section key={h} className="panel day"><h4>{h}</h4>{items.length?items.map(x=>
          <button key={x.m} className="row btn-row" onClick={()=>bukaMatkul(x.m)}>
            <span className="grow"><b>{x.m}</b><small>{x.jam} · {x.ruang} · {x.dosen}</small></span><span>→</span></button>)
          :<p className="hint">Tidak ada kuliah.</p>}</section>})}</main>
    :view==='tugas'?<Tugas data={data} krsSem={krsSem} upd={upd}/>
    :view==='nilai'?<main className="fade"><h3 className="sec-title">Transkrip nilai</h3>
      <section className="stat-grid">{[['IPK',ipk?ipk.toFixed(2):'—'],['SKS lulus',sksLulus],['Matkul dinilai',dinilai.length]]
        .map(([l,v])=><div key={l} className="panel stat-card"><small>{l}</small><b>{v}</b></div>)}</section>
      <section className="list">{semuaKrs.map(m=><div key={m} className="row">
        <span className="grow"><b>{m}</b><small>{sksOf(m)} SKS</small></span>
        {progress[m]!=null?<span className="badge big-badge">{gradeOf(progress[m])[0]} · {progress[m]}</span>
          :<button className="ghost" onClick={()=>{bukaMatkul(m);setTab('kuis')}}>Ikut kuis</button>}</div>)}</section>
      <p className="hint">Nilai diambil dari skor kuis terbaik tiap mata kuliah. Ulangi kuis untuk memperbaiki nilai.</p></main>
    :view==='perpus'?<Perpus prodi={prodi} bukaMatkul={bukaMatkul}/>
    :view==='info'?<main className="fade"><h3 className="sec-title">Pengumuman kampus</h3>
      <section className="grid prodi-grid">{PENGUMUMAN.map((p,i)=><article key={p.judul} className="card reveal" style={{'--c':prodi.warna,animationDelay:`${i*60}ms`}}>
        <span className="badge">{p.tag}</span><h3>{p.judul}</h3><p>{p.isi}</p></article>)}</section>
      <h3 className="sec-title">Kalender akademik</h3>
      <section className="list">{kalenderAkademik(student.angkatan).map(([a,b])=>
        <div key={a} className="row"><span className="grow"><b>{a}</b></span><span>{b}</span></div>)}</section></main>
    :<main className="fade"><h3 className="sec-title">Profil mahasiswa</h3>
      <section className="panel profile">
        <div className="list plain">
          {[['Nama',student.nama],['NIM',student.nim],['Program studi',prodi.nama],['Semester',sem],
            ['Angkatan',student.angkatan],['Terdaftar sejak',fmtTanggal(student.daftar)],
            ['Penyimpanan data',mode==='firestore'?'Firestore (cloud)':'Demo lokal (perangkat ini)']]
            .map(([k,v])=><div key={k} className="row"><span className="grow"><small>{k}</small><b>{v}</b></span></div>)}
        </div>
        <Ktm student={student} prodi={prodi}/>
        <button className="ghost danger" onClick={()=>{if(confirm('Hapus semua data mahasiswa di perangkat ini?'))setData(kosong)}}>Keluar & hapus data lokal</button>
      </section></main>}
    <footer>Pelajarin XI · Kampus digital AI gratis · {prodi.nama}</footer>
  </div>
}

function Landing({dark,setDark,mode,onDaftar}){
  const [nama,setNama]=useState('');const [pilih,setPilih]=useState(null);const [sem,setSem]=useState(1)
  const total=useMemo(()=>Object.values(JADWAL).flatMap(s=>Object.values(s).flat()).length,[])
  return <div className="page hero-wrap">
    <header className="top"><div className="logo">P<span>XI</span></div>
      <button className="ghost" onClick={()=>setDark(!dark)}>{dark?'☀ Terang':'☾ Gelap'}</button></header>
    <section className="hero">
      <p className="eyebrow reveal">KAMPUS DIGITAL BERBASIS AI · GRATIS</p>
      <h1 className="reveal d1">Kuliah kapan saja,<br/><em>diajari Mbak You.</em></h1>
      <p className="lead reveal d2">Buat teman-teman yang belum bisa lanjut kuliah: daftar gratis, dapat KTM digital,
        ambil KRS, ikut kelas dosen AI, kerjakan tugas dan kuis, kumpulkan SKS sampai wisuda daring.</p>
      <div className="stats reveal d3"><div><b>5</b><span>Program studi</span></div><div><b>{total}</b><span>Mata kuliah</span></div><div><b>Rp0</b><span>Biaya kuliah</span></div></div>
    </section>
    <h3 className="sec-title">1. Pilih program studi</h3>
    <section className="grid prodi-grid">{PRODI.map((p,i)=>
      <button key={p.id} className={'card prodi reveal'+(pilih?.id===p.id?' picked':'')}
        style={{'--c':p.warna,animationDelay:`${i*70}ms`}} onClick={()=>setPilih(p)}>
        <span className="kode">{p.kode}</span><h3>{p.nama}</h3><p>{p.deskripsi}</p><small>{p.prospek}</small>
        <span className="masuk">{pilih?.id===p.id?'✓ Dipilih':'Pilih prodi ini'}</span></button>)}</section>
    <h3 className="sec-title">2. Buat KTM mahasiswa baru</h3>
    <form className="panel daftar" onSubmit={e=>{e.preventDefault();if(nama.trim()&&pilih)onDaftar(nama.trim(),pilih,sem)}}>
      <label>Nama lengkap<input value={nama} onChange={e=>setNama(e.target.value)} placeholder="Nama sesuai KTM" maxLength={60} required/></label>
      <label>Semester awal<select value={sem} onChange={e=>setSem(+e.target.value)}>
        <option value={1}>Semester 1</option><option value={2}>Semester 2</option></select></label>
      <button className="btn big" disabled={!nama.trim()||!pilih}>
        {pilih?`Daftar & buat KTM ${pilih.kode}`:'Pilih program studi dulu'}</button>
      <p className="hint">NIM dibuat otomatis. {mode==='firestore'?'Data tersimpan aman di Firestore.':'Mode demo: data tersimpan di perangkat ini.'}</p>
    </form>
    <footer>Pelajarin XI · Belajar tanpa gerbang kampus</footer>
  </div>
}

function Tugas({data,krsSem,upd}){
  const semua=krsSem.flatMap(tugasOf).sort((a,b)=>a.tenggat.localeCompare(b.tenggat))
  const selesai=semua.filter(t=>data.tugas[t.id]).length
  return <main className="fade"><h3 className="sec-title">Tugas kuliah</h3>
    <div className="bar"><i style={{width:`${semua.length?selesai/semua.length*100:0}%`}}/></div>
    <p className="hint">{selesai} dari {semua.length} tugas selesai.</p>
    <section className="list">{semua.map(t=>{const done=!!data.tugas[t.id]
      const telat=!done&&t.tenggat<hariIni()
      return <label key={t.id} className={'row'+(done?' on':'')}>
        <input type="checkbox" checked={done}
          onChange={()=>upd(d=>({tugas:{...d.tugas,[t.id]:!done}}))}/>
        <span className="grow"><b className={done?'coret':''}>{t.judul}</b>
          <small>{t.detail}</small>
          <small className={telat?'error':''}>Tenggat: {fmtTanggal(t.tenggat)}{telat?' · lewat tenggat':''}</small></span>
        {done&&<span className="badge">✓ Selesai</span>}</label>})}</section>
    {!semua.length&&<p className="hint">Ambil mata kuliah di KRS dulu, tugasnya muncul di sini.</p>}</main>
}

function Perpus({prodi,bukaMatkul}){
  const [q,setQ]=useState('')
  const semua=[...JADWAL[prodi.id][1],...JADWAL[prodi.id][2]].filter(m=>m.toLowerCase().includes(q.toLowerCase()))
  return <main className="fade"><h3 className="sec-title">Perpustakaan digital — {prodi.nama}</h3>
    <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari mata kuliah / referensi…"/>
    <section className="list">{semua.map(m=><div key={m} className="row">
      <span className="grow"><b>{m}</b><small>{sksOf(m)} SKS{VIDEO[m]?' · video materi tersedia':''}</small></span>
      {VIDEO[m]&&<a className="ghost" target="_blank" rel="noreferrer" href={VIDEO[m]}>▶ Video</a>}
      <a className="ghost" target="_blank" rel="noreferrer"
        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(m)}`}>Scholar ↗</a>
      <button className="ghost" onClick={()=>bukaMatkul(m)}>Kelas</button></div>)}</section></main>
}

function Kelas({matkul}){
  const [msgs,setMsgs]=useState(()=>load('pxi_chat_'+matkul,[{r:'ai',t:`Halo! Aku Mbak You, dosen ${matkul} kamu. Mau mulai dari konsep paling dasar, atau ada bagian yang bikin kamu bingung?`}]))
  const [input,setInput]=useState('');const [busy,setBusy]=useState(false);const end=useRef()
  const tts=useTTS();const [speakIdx,setSpeakIdx]=useState(-1)
  useEffect(()=>{localStorage.setItem('pxi_chat_'+matkul,JSON.stringify(msgs.slice(-30)));end.current?.scrollIntoView({behavior:'smooth'})},[msgs,matkul])
  useEffect(()=>()=>tts.stop(),[])
  async function send(text=input){
    const q=text.trim();if(!q||busy)return
    tts.stop();setSpeakIdx(-1)
    setInput('');setMsgs(m=>[...m,{r:'me',t:q}]);setBusy(true)
    try{const a=await tanyaAI(q,matkul);setMsgs(m=>{const n=[...m,{r:'ai',t:a}];setSpeakIdx(n.length-1);return n});tts.speak(a)}
    catch(e){setMsgs(m=>[...m,{r:'err',t:e.message}])}
    setBusy(false)
  }
  const state=busy?'thinking':tts.speaking?'speaking':'idle'
  return <section className="panel chat">
    <div className="stage">
      <Avatar state={state} size={132}/>
      <div className="stage-info"><b>Mbak You</b><small><i className="dot"/> {busy?'Sedang berpikir…':tts.speaking?'Sedang mengajar…':'Dosen AI · '+matkul}</small>
      {tts.supported&&<div className="voice-ctl">
        {tts.speaking?<button className="btn small" onClick={()=>{tts.stop();setSpeakIdx(-1)}}>■ Stop suara</button>
        :<button className="btn small" onClick={()=>{const i=msgs.map(m=>m.r).lastIndexOf('ai');if(i>=0){setSpeakIdx(i);tts.speak(msgs[i].t)}}}>▶ Dengarkan Mbak You</button>}
        {tts.voiceName&&<small className="voice-name">{tts.voiceName}</small>}
      </div>}</div>
    </div>
    <div className="msgs">{msgs.map((m,i)=><div key={i} className={'msg '+m.r}>
      {m.r==='ai'&&i===speakIdx&&tts.speaking?splitSentences(m.t).map((sent,j)=><span key={j} className={j===tts.sentence?'hl':''}>{sent} </span>):m.t}
    </div>)}
      {busy&&<div className="msg ai typing"><span/><span/><span/></div>}<div ref={end}/></div>
    <div className="chips">{[`Jelaskan dasar ${matkul} dari nol`,`Beri contoh nyata ${matkul}`,`Buat peta konsep ${matkul}`].map(q=><button key={q} onClick={()=>send(q)} disabled={busy}>{q}</button>)}</div>
    <form className="composer" onSubmit={e=>{e.preventDefault();send()}}>
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder={`Tanya Mbak You soal ${matkul}…`} maxLength={800}/>
      <button disabled={busy||!input.trim()}>{busy?'…':'Kirim'}</button>
    </form>
  </section>
}

function Materi({matkul}){
  const id=ytId(VIDEO[matkul])
  return <section className="panel fade">
    {id?<><div className="video"><iframe src={`https://www.youtube.com/embed/${id}`} title={'Video '+matkul} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy"/></div>
    <p className="hint">Tonton dulu, lalu balik ke tab Kelas dan tanya Mbak You bagian yang belum jelas.</p></>
    :<p className="hint">Video khusus mata kuliah ini belum ada. Minta Mbak You menjelaskan materinya di tab Kelas.</p>}
    <a className="btn" target="_blank" rel="noreferrer" href={`https://scholar.google.com/scholar?q=${encodeURIComponent(matkul)}`}>Cari referensi di Google Scholar ↗</a>
  </section>
}

function Kuis({matkul,onDone}){
  const [qs,setQs]=useState(null);const [idx,setIdx]=useState(0);const [pick,setPick]=useState(null);const [score,setScore]=useState(0);const [busy,setBusy]=useState(false);const [err,setErr]=useState('')
  async function start(){setBusy(true);setErr('');try{setQs(await buatKuis(matkul));setIdx(0);setPick(null);setScore(0)}catch(e){setErr(e.message)}setBusy(false)}
  if(!qs)return <section className="panel center fade"><h3>Kuis {matkul}</h3><p>5 soal pilihan ganda dibuatkan Mbak You. Skor terbaikmu tersimpan sebagai progres.</p>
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
      <button className="btn" onClick={()=>{if(idx+1>=qs.length)onDone(Math.round((score)/qs.length*100));setIdx(idx+1);setPick(null)}}>{idx+1>=qs.length?'Lihat skor':'Soal berikutnya →'}</button></div>}
  </section>
}
