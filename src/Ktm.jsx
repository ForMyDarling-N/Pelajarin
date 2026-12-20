import{useEffect,useRef}from 'react'
import{hash}from './campus.js'

// KTM digital digambar di canvas (rasio kartu CR80), bisa diunduh PNG.
function gambarKTM(cv,student,prodi){
  const W=1012,H=638,c=cv.getContext('2d');cv.width=W;cv.height=H
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0c2b26');g.addColorStop(1,prodi.warna)
  c.fillStyle=g
  c.beginPath();c.roundRect(0,0,W,H,42);c.fill()
  c.fillStyle='rgba(217,164,65,.16)'
  for(let i=0;i<5;i++){c.beginPath();c.arc(W-60-i*70,-40+i*26,150-i*16,0,7);c.fill()}
  c.fillStyle='#d9a441';c.fillRect(0,118,W,6)
  c.fillStyle='#fff';c.font='900 44px Georgia,serif';c.fillText('PELAJARIN XI',56,72)
  c.font='700 21px Georgia,serif';c.fillStyle='#ffe9b8'
  c.fillText('KAMPUS DIGITAL BERBASIS AI · KARTU TANDA MAHASISWA',56,104)
  // foto inisial
  const inisial=student.nama.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()
  c.fillStyle='#f6f1e7';c.beginPath();c.roundRect(56,168,212,272,22);c.fill()
  c.fillStyle=prodi.warna;c.beginPath();c.arc(162,272,66,0,7);c.fill()
  c.fillStyle='#fff';c.font='900 58px Georgia,serif';c.textAlign='center';c.fillText(inisial,162,292);c.textAlign='left'
  c.fillStyle='#5d6b66';c.font='700 19px Georgia,serif';c.textAlign='center'
  c.fillText('MAHASISWA AKTIF',162,402);c.textAlign='left'
  // data
  const rows=[['Nama',student.nama],['NIM',student.nim],['Program Studi',prodi.nama],
    ['Angkatan',String(student.angkatan)],['Berlaku s.d.',String(student.angkatan+4)]]
  let y=206
  for(const[k,v]of rows){
    c.fillStyle='#ffe9b8';c.font='700 20px Georgia,serif';c.fillText(k.toUpperCase(),312,y)
    c.fillStyle='#fff';c.font='900 '+(k==='Nama'?40:33)+'px Georgia,serif'
    c.fillText(v.length>30?v.slice(0,30)+'…':v,312,y+42);y+=86
  }
  // QR dekoratif dari NIM (pola stabil, bukan QR terdaftar)
  const qx=W-196,qy=H-196,n=21,cell=7,h=hash(student.nim)
  c.fillStyle='#fff';c.beginPath();c.roundRect(qx-14,qy-14,n*cell+28,n*cell+28,16);c.fill()
  c.fillStyle='#14231f'
  let seed=h;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296}
  for(let r=0;r<n;r++)for(let col=0;col<n;col++){
    const finder=(r<7&&col<7)||(r<7&&col>=n-7)||(r>=n-7&&col<7)
    if(finder){const fr=r<7?r:r-(n-7),fc=col<7?col:col-(n-7)
      if(fr===0||fr===6||fc===0||fc===6||(fr>=2&&fr<=4&&fc>=2&&fc<=4))c.fillRect(qx+col*cell,qy+r*cell,cell,cell)}
    else if(rnd()>.52)c.fillRect(qx+col*cell,qy+r*cell,cell,cell)
  }
  c.fillStyle='rgba(255,255,255,.75)';c.font='19px Georgia,serif'
  c.fillText('Kuliah gratis untuk semua · pelajarin-xi.vercel.app',56,H-42)
}
export default function Ktm({student,prodi}){
  const ref=useRef()
  useEffect(()=>{gambarKTM(ref.current,student,prodi)},[student,prodi])
  const unduh=()=>{const a=document.createElement('a')
    a.download=`KTM-${student.nim}.png`;a.href=ref.current.toDataURL('image/png');a.click()}
  return <div className="ktm-wrap">
    <canvas ref={ref} className="ktm" aria-label={'KTM '+student.nama}/>
    <button className="btn big" onClick={unduh}>⬇ Unduh KTM (PNG)</button>
    <p className="hint">Kode di kartu bersifat dekoratif dari NIM-mu. KTM ini tanda keanggotaan kampus digital Pelajarin XI.</p>
  </div>
}
