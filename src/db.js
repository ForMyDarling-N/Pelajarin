// Lapisan data Pelajarin XI.
// Mode Firestore: bila env VITE_FIREBASE_* terisi, data mahasiswa disimpan di
// Firestore koleksi `students`, satu dokumen per pengguna (id = uid Firebase Auth
// anonim): {student, krs, absen, tugas, progress, updatedAt}.
// Mode demo lokal: env kosong -> localStorage, situs tetap jalan penuh.
const cfg={
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId:import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:import.meta.env.VITE_FIREBASE_APP_ID}
export const firestoreSiap=Boolean(cfg.apiKey&&cfg.projectId&&cfg.appId)
const KEY='pxi_data_v2'
const bacaLokal=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}}

let ref=null,timer=null
export async function muatData(){
  if(!firestoreSiap)return{data:bacaLokal(),mode:'demo'}
  try{
    const[{initializeApp},{getAuth,signInAnonymously},{getFirestore,doc,getDoc}]=await Promise.all([
      import('firebase/app'),import('firebase/auth'),import('firebase/firestore')])
    const app=initializeApp(cfg)
    const {user}=await signInAnonymously(getAuth(app))
    ref=doc(getFirestore(app),'students',user.uid)
    const snap=await getDoc(ref)
    return{data:snap.exists()?snap.data():bacaLokal(),mode:'firestore'}
  }catch(e){console.warn('Firestore gagal, fallback demo lokal:',e);return{data:bacaLokal(),mode:'demo'}}
}
export function simpanData(data){
  localStorage.setItem(KEY,JSON.stringify(data)) // cache lokal selalu
  if(!ref)return
  clearTimeout(timer)
  timer=setTimeout(async()=>{
    try{const{setDoc,serverTimestamp}=await import('firebase/firestore')
      await setDoc(ref,{...data,updatedAt:serverTimestamp()},{merge:true})}
    catch(e){console.warn('Gagal simpan ke Firestore:',e)}
  },600)
}
