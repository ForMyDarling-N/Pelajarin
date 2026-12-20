import {useEffect,useRef,useState} from 'react'
// TTS anti-mati-di-tengah: chunk pendek (<=110 karakter) diucapkan SATU PER
// SATU lewat antrean manual, watchdog resume berkala, onerror/onend lanjut
// chunk berikutnya, guard timeout bila onend tak datang, token generasi
// memastikan Stop benar-benar menghentikan antrean.
function pickVoice(){
  const vs=speechSynthesis.getVoices();if(!vs.length)return null
  const id=vs.filter(v=>/^id/i.test(v.lang))
  const female=/female|perempuan|gadis|siti|damayanti|google bahasa indonesia/i
  return id.find(v=>female.test(v.name))||id[0]||vs.find(v=>female.test(v.name))||null
}
export const splitSentences=t=>(t||'').replace(/\s+/g,' ').trim()
  .match(/[^.!?…]+[.!?…]*/g)?.map(s=>s.trim()).filter(Boolean)||[]
function chunkText(text){
  const out=[]
  for(const sent of splitSentences((text||'').replace(/[*_#`>]/g,''))){
    if(sent.length<=110){out.push(sent);continue}
    let cur=''
    for(const part of sent.split(/(?<=[,;:])\s+/)){
      if((cur+' '+part).trim().length>110&&cur){out.push(cur.trim());cur=part}
      else cur=(cur+' '+part).trim()
      while(cur.length>110){const cut=cur.lastIndexOf(' ',110);out.push(cur.slice(0,cut>40?cut:110).trim());cur=cur.slice(cut>40?cut+1:110).trim()}
    }
    if(cur)out.push(cur)
  }
  return out.filter(Boolean)
}
export function useTTS(){
  const [speaking,setSpeaking]=useState(false)
  const [chunk,setChunk]=useState('') // teks chunk yang sedang dibacakan (subtitle)
  const [voiceName,setVoiceName]=useState('')
  const gen=useRef(0);const watchdog=useRef()
  useEffect(()=>{const f=()=>setVoiceName(pickVoice()?.name||'');f()
    speechSynthesis.addEventListener?.('voiceschanged',f)
    return()=>{speechSynthesis.removeEventListener?.('voiceschanged',f);gen.current++;speechSynthesis.cancel();clearInterval(watchdog.current)}},[])
  function stop(){
    gen.current++;clearInterval(watchdog.current)
    speechSynthesis.cancel();setSpeaking(false);setChunk('')
  }
  function speak(text){
    stop()
    const chunks=chunkText(text);if(!chunks.length)return
    const my=++gen.current
    setSpeaking(true)
    watchdog.current=setInterval(()=>{
      if(gen.current!==my){clearInterval(watchdog.current);return}
      if(speechSynthesis.speaking){speechSynthesis.pause();speechSynthesis.resume()}
    },5000)
    let i=0
    const next=()=>{
      if(gen.current!==my)return
      if(i>=chunks.length){clearInterval(watchdog.current);setSpeaking(false);setChunk('');return}
      const idx=i++
      const u=new SpeechSynthesisUtterance(chunks[idx])
      const v=pickVoice();if(v)u.voice=v
      u.lang='id-ID';u.rate=0.98;u.pitch=1.12
      let done=false
      const advance=()=>{if(done)return;done=true;clearTimeout(guard);next()}
      const guard=setTimeout(()=>{if(gen.current===my){speechSynthesis.cancel();advance()}},Math.max(7000,chunks[idx].length*150))
      u.onstart=()=>{if(gen.current===my)setChunk(chunks[idx])}
      u.onend=advance
      u.onerror=advance
      speechSynthesis.speak(u)
    }
    next()
  }
  return {speaking,chunk,voiceName,speak,stop,supported:'speechSynthesis'in window}
}
