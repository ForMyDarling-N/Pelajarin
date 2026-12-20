import {useEffect,useRef,useState} from 'react'
// Pilih voice id-ID perempuan terbaik yang tersedia di browser.
function pickVoice(){
  const vs=speechSynthesis.getVoices();if(!vs.length)return null
  const id=vs.filter(v=>/^id/i.test(v.lang))
  const female=/female|perempuan|gadis|zira|siti|damayanti|google bahasa indonesia/i
  return id.find(v=>female.test(v.name))||id[0]||vs.find(v=>female.test(v.name))||null
}
export function useTTS(){
  const [speaking,setSpeaking]=useState(false)
  const [sentence,setSentence]=useState(-1) // indeks kalimat yang sedang dibacakan
  const [voiceName,setVoiceName]=useState('')
  const timer=useRef()
  useEffect(()=>{const f=()=>setVoiceName(pickVoice()?.name||'');f();speechSynthesis.addEventListener?.('voiceschanged',f);return()=>{speechSynthesis.removeEventListener?.('voiceschanged',f);speechSynthesis.cancel()}},[])
  function stop(){speechSynthesis.cancel();clearTimeout(timer.current);setSpeaking(false);setSentence(-1)}
  function speak(text){
    stop()
    const clean=text.replace(/[*_#`>]/g,'').replace(/\s+/g,' ').trim();if(!clean)return
    const parts=clean.match(/[^.!?…]+[.!?…]*/g)?.map(s=>s.trim()).filter(Boolean)||[clean]
    setSpeaking(true)
    parts.forEach((part,i)=>{
      const u=new SpeechSynthesisUtterance(part)
      const v=pickVoice();if(v)u.voice=v
      u.lang='id-ID';u.rate=0.98;u.pitch=1.12
      u.onstart=()=>setSentence(i)
      if(i===parts.length-1)u.onend=()=>{setSpeaking(false);setSentence(-1)}
      u.onerror=()=>{setSpeaking(false);setSentence(-1)}
      speechSynthesis.speak(u)
    })
    // jaga-jaga: Chrome kadang berhenti di utterance panjang
    const keep=()=>{if(speechSynthesis.speaking){speechSynthesis.pause();speechSynthesis.resume();timer.current=setTimeout(keep,8000)}}
    timer.current=setTimeout(keep,8000)
  }
  return {speaking,sentence,voiceName,speak,stop,supported:'speechSynthesis'in window}
}
export const splitSentences=t=>t.match(/[^.!?…]+[.!?…]*/g)?.map(s=>s.trim()).filter(Boolean)||[t]
