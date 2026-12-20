# Pelajarin XI — Kampus Digital AI
Rebuild Vite + React. 5 prodi, semester 1-2, kelas chat Mbak You (avatar animasi + suara TTS id-ID), video materi, kuis AI, progres localStorage.
Jalanin: npm install && npm run dev
Build: npm run build (output dist, vercel.json sudah disesuaikan)

## Kampus digital / LMS
Pendaftaran mahasiswa + NIM otomatis, KTM digital unduh PNG, dashboard IPK/SKS/presensi,
absensi harian, KRS, jadwal mingguan, tugas, transkrip nilai dari kuis, perpustakaan
digital (video + Google Scholar), pengumuman, kalender akademik, profil.

## Backend: Firebase Firestore
Data disimpan di koleksi `students`, satu dokumen per mahasiswa (id = uid
Firebase Auth anonim): `{student, krs, absen, tugas, progress, updatedAt}`.
Tanpa konfigurasi, aplikasi jalan mode demo lokal (localStorage) dengan banner penanda.

Langkah mengaktifkan:
1. Buat project di console.firebase.google.com (gratis, paket Spark).
2. Build > Firestore Database > Create database (mode production).
3. Build > Authentication > Sign-in method > aktifkan Anonymous.
4. Firestore > Rules: tempel isi `firestore.rules`, Publish.
5. Project settings > Your apps > tambah Web app, salin config-nya.
6. Isi env sesuai `.env.example` — lokal di `.env`, produksi di Vercel
   (Project > Settings > Environment Variables), lalu redeploy.
