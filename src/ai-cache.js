// Cache jawaban topik Mbak You: localStorage di browser, memori di node.
// Hanya jawaban sukses yang disimpan (diatur pemanggil di ai.js).
const PREFIX = 'pelajarin-ai-v2:' // naikkan versi bila prompt mengajar berubah gaya
export const TTL_CACHE_MS = 7 * 24 * 60 * 60 * 1000 // topik kuliah standar stabil: 7 hari
const MAKS_ENTRI = 80
const memori = new Map() // fallback node / localStorage tidak tersedia

function storage() {
  try {
    const s = globalThis.localStorage
    if (!s) return null
    s.getItem(PREFIX + '__cek') // Safari private mode bisa throw saat akses
    return s
  } catch { return null }
}

// Kunci: matkul + prompt ternormalisasi (huruf kecil, spasi rapat, tanpa tanda baca).
export function kunciCache(prompt, matkul) {
  const norm = String(prompt || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim()
  return `${String(matkul || '').toLowerCase().trim()}|${norm}`
}

export function bacaCache(kunci) {
  const s = storage()
  let entri = null
  if (s) {
    try { entri = JSON.parse(s.getItem(PREFIX + kunci) || 'null') } catch { entri = null }
  } else entri = memori.get(kunci) || null
  if (!entri?.teks || !entri?.t) return null
  if (Date.now() - entri.t > TTL_CACHE_MS) { hapusSatu(kunci); return null }
  return entri.teks
}

function hapusSatu(kunci) {
  const s = storage()
  if (s) { try { s.removeItem(PREFIX + kunci) } catch { /* abaikan */ } }
  memori.delete(kunci)
}

export function simpanCache(kunci, teks) {
  const entri = { t: Date.now(), teks }
  const s = storage()
  if (!s) { memori.set(kunci, entri); pangkasMemori(); return }
  try {
    s.setItem(PREFIX + kunci, JSON.stringify(entri))
    pangkasStorage(s)
  } catch { // kuota penuh: buang yang tertua lalu coba sekali lagi, gagal pun tidak fatal
    try { pangkasStorage(s, true); s.setItem(PREFIX + kunci, JSON.stringify(entri)) } catch { /* abaikan */ }
  }
}

function daftarStorage(s) {
  const out = []
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i)
    if (k?.startsWith(PREFIX)) {
      let t = 0
      try { t = JSON.parse(s.getItem(k))?.t || 0 } catch { /* entri rusak, t=0 = dibuang duluan */ }
      out.push({ k, t })
    }
  }
  return out.sort((a, b) => a.t - b.t)
}

function pangkasStorage(s, paksa = false) {
  const daftar = daftarStorage(s)
  const buang = paksa ? Math.max(daftar.length - MAKS_ENTRI, Math.ceil(daftar.length / 4)) : daftar.length - MAKS_ENTRI
  for (let i = 0; i < buang; i++) s.removeItem(daftar[i].k)
}

function pangkasMemori() {
  while (memori.size > MAKS_ENTRI) memori.delete(memori.keys().next().value)
}

export function hapusCacheAI() {
  const s = storage()
  if (s) for (const { k } of daftarStorage(s)) s.removeItem(k)
  memori.clear()
}

export function infoCacheAI() {
  const s = storage()
  return { jumlah: s ? daftarStorage(s).length : memori.size, ttlHari: TTL_CACHE_MS / 86400000, penyimpanan: s ? 'localStorage' : 'memori' }
}
