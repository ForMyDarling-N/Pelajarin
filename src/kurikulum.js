// Kurikulum S1 8 semester Pelajarin XI.
// Format sumber ringkas: [nama, sks, jenis?] -> diekspor sebagai {nama, sks, jenis}.
// jenis: wajib | pilihan | kkn | magang | skripsi | seminar | ujian
// Nama mata kuliah semester 1-2 dipertahankan persis dari kurikulum awal
// (referensi buku/video dan progres mahasiswa terikat nama tersebut).
const K = (rows) => rows.map(([nama, sks, jenis = "wajib"]) => ({ nama, sks, jenis }));

export const KURIKULUM = {
  // 1 = Teknik Informatika
  1: {
    1: K([["Dasar Pemrograman", 4], ["Matematika Diskrit", 3], ["Sistem Digital", 3],
          ["Algoritma & Struktur Data", 3], ["Pengantar Teknologi Informasi", 3], ["Bahasa Inggris Teknis", 2]]),
    2: K([["Pemrograman Berorientasi Objek", 3], ["Basis Data", 3], ["Jaringan Komputer", 3],
          ["Arsitektur Komputer", 3], ["Statistika & Probabilitas", 3], ["Pemrograman Web Dasar", 3]]),
    3: K([["Sistem Operasi", 3], ["Pemrograman Web Lanjut", 4], ["Basis Data Lanjut", 3],
          ["Analisis & Perancangan Sistem Informasi", 3], ["Teori Bahasa & Automata", 3], ["Interaksi Manusia & Komputer", 3]]),
    4: K([["Rekayasa Perangkat Lunak", 3], ["Kecerdasan Buatan", 3], ["Keamanan Informasi & Kriptografi", 3],
          ["Pemrograman Mobile", 4], ["Komputasi Awan", 3], ["Grafika Komputer", 3]]),
    5: K([["Pembelajaran Mesin", 4], ["Data Mining & Big Data", 3], ["Sistem Terdistribusi", 3],
          ["Pengujian & Penjaminan Kualitas Perangkat Lunak", 3], ["Manajemen Proyek TI", 3], ["Internet of Things", 3]]),
    6: K([["Metodologi Penelitian TI", 3], ["Etika Profesi & Hukum Siber", 3], ["Kewirausahaan Teknologi", 3],
          ["Pengolahan Citra Digital", 3, "pilihan"], ["Pemrosesan Bahasa Alami", 3, "pilihan"],
          ["Blockchain & Teknologi Terdesentralisasi", 3, "pilihan"]]),
    7: K([["Kuliah Kerja Nyata (KKN)", 3, "kkn"], ["Magang / Praktik Kerja Lapangan", 4, "magang"],
          ["Seminar Proposal Tugas Akhir", 2, "seminar"], ["DevOps & Otomasi Deployment", 3],
          ["Tata Kelola TI", 3], ["Pengujian Keamanan & Ethical Hacking", 3]]),
    8: K([["Skripsi / Tugas Akhir", 6, "skripsi"], ["Seminar Hasil Penelitian", 2, "seminar"],
          ["Ujian Komprehensif TI", 2, "ujian"], ["Publikasi & Portofolio Profesional", 2]]),
  },
  // 2 = Manajemen Bisnis
  2: {
    1: K([["Pengantar Bisnis", 3], ["Ekonomi Mikro", 3], ["Manajemen Umum", 3],
          ["Akuntansi Dasar", 3], ["Matematika Bisnis", 3], ["Komunikasi Bisnis", 3]]),
    2: K([["Manajemen Pemasaran", 3], ["Manajemen SDM", 3], ["Keuangan Bisnis", 3],
          ["Statistik Bisnis", 3], ["Perilaku Organisasi", 3], ["Bisnis Internasional", 3]]),
    3: K([["Ekonomi Makro", 3], ["Manajemen Operasi", 3], ["Pemasaran Digital", 4],
          ["Manajemen Keuangan Lanjut", 3], ["Hukum Bisnis", 3], ["Sistem Informasi Manajemen", 3]]),
    4: K([["Riset Pemasaran", 3], ["Manajemen Rantai Pasok", 3], ["Kewirausahaan & Inovasi Bisnis", 4],
          ["Manajemen Risiko Bisnis", 3], ["Etika Bisnis & Tanggung Jawab Sosial", 3], ["Analisis Laporan Keuangan", 3]]),
    5: K([["Manajemen Strategik", 3], ["Perilaku Konsumen", 3], ["E-Commerce & Bisnis Digital", 4],
          ["Manajemen Kualitas & Produktivitas", 3], ["Kepemimpinan & Negosiasi Bisnis", 3], ["Ekonomi Manajerial", 3]]),
    6: K([["Metodologi Penelitian Bisnis", 3], ["Studi Kelayakan Bisnis", 3], ["Manajemen Proyek", 3],
          ["Branding & Komunikasi Pemasaran Terpadu", 3], ["Manajemen UMKM & Bisnis Keluarga", 3, "pilihan"],
          ["Aspek Perpajakan Bisnis", 3]]),
    7: K([["Kuliah Kerja Nyata (KKN)", 3, "kkn"], ["Magang Bisnis", 4, "magang"],
          ["Seminar Proposal Skripsi", 2, "seminar"], ["Transformasi Digital Bisnis", 3],
          ["Tata Kelola Perusahaan", 3], ["Manajemen Perubahan", 3]]),
    8: K([["Skripsi", 6, "skripsi"], ["Seminar Hasil Penelitian", 2, "seminar"],
          ["Ujian Komprehensif Bisnis", 2, "ujian"], ["Pengembangan Karier & Profesionalisme", 2]]),
  },
  // 3 = Akuntansi
  3: {
    1: K([["Pengantar Akuntansi 1", 4], ["Ekonomi Mikro", 3], ["Manajemen Dasar", 3],
          ["Matematika Ekonomi", 3], ["Pengantar Bisnis", 3], ["Bahasa Inggris Bisnis", 2]]),
    2: K([["Akuntansi Keuangan Menengah", 3], ["Akuntansi Biaya", 3], ["Perpajakan Dasar", 3],
          ["Statistik Ekonomi", 3], ["Akuntansi Manajemen", 3], ["Sistem Informasi Akuntansi", 3]]),
    3: K([["Akuntansi Keuangan Lanjutan", 4], ["Perpajakan Lanjut", 3], ["Auditing 1", 3],
          ["Manajemen Keuangan", 3], ["Hukum Bisnis & Perusahaan", 3], ["Laboratorium Akuntansi Keuangan", 3]]),
    4: K([["Auditing 2", 4], ["Akuntansi Sektor Publik", 3], ["Akuntansi Syariah", 3, "pilihan"],
          ["Analisis Laporan Keuangan", 3], ["Penganggaran Perusahaan", 3], ["Etika Profesi & Tata Kelola Akuntan", 3]]),
    5: K([["Akuntansi Forensik & Investigatif", 4], ["Audit Internal", 3], ["Perpajakan Internasional", 3],
          ["Akuntansi Manajemen Lanjut", 3], ["Teori Akuntansi", 3], ["Pasar Modal & Investasi", 3]]),
    6: K([["Metodologi Penelitian Akuntansi", 3], ["Seminar Akuntansi Keuangan", 3],
          ["Akuntansi Lingkungan & Keberlanjutan", 3, "pilihan"], ["Sistem Pengendalian Manajemen", 3],
          ["Kewirausahaan", 2], ["Aplikasi Komputer Akuntansi", 4]]),
    7: K([["Kuliah Kerja Nyata (KKN)", 3, "kkn"], ["Magang Akuntansi", 4, "magang"],
          ["Seminar Proposal Skripsi", 2, "seminar"], ["Teknologi Audit & Data Analytics", 3],
          ["Tata Kelola & Manajemen Risiko", 3], ["Akuntansi Perpajakan Terapan", 3]]),
    8: K([["Skripsi", 6, "skripsi"], ["Seminar Hasil Penelitian", 2, "seminar"],
          ["Ujian Komprehensif Akuntansi", 2, "ujian"], ["Persiapan Sertifikasi Profesi Akuntansi", 2]]),
  },
  // 4 = Psikologi
  4: {
    1: K([["Psikologi Umum", 4], ["Biopsikologi", 3], ["Sejarah & Aliran Psikologi", 3],
          ["Metode Penelitian Psikologi", 3], ["Statistik Dasar", 3], ["Filsafat Ilmu", 2]]),
    2: K([["Psikologi Perkembangan", 3], ["Psikologi Sosial", 3], ["Psikologi Kepribadian", 3],
          ["Statistik Psikologi Lanjut", 3], ["Psikologi Kognitif", 3], ["Psikologi Pendidikan", 3]]),
    3: K([["Psikometri & Konstruksi Tes", 4], ["Psikologi Abnormal", 3], ["Psikologi Industri & Organisasi", 3],
          ["Psikologi Klinis Dasar", 3], ["Observasi & Wawancara Psikologis", 3], ["Psikologi Eksperimen", 3]]),
    4: K([["Asesmen Psikologi", 4], ["Psikologi Konseling Dasar", 3], ["Psikologi Anak & Remaja", 3],
          ["Psikologi Kesehatan", 3], ["Psikologi Positif", 3], ["Kode Etik & Hukum dalam Praktik Psikologi", 3]]),
    5: K([["Intervensi Psikologis Dasar", 4], ["Psikologi Forensik", 3, "pilihan"],
          ["Psikologi Keluarga & Perkawinan", 3], ["Psikologi Konsumen & Perilaku Ekonomi", 3],
          ["Psikologi Komunitas", 3], ["Psikologi Bencana & Krisis", 3]]),
    6: K([["Metodologi Penelitian Kualitatif", 4], ["Seminar Psikologi", 3],
          ["Psikologi Digital & Media Sosial", 3, "pilihan"], ["Evaluasi Program Psikologi", 3],
          ["Kewirausahaan & Praktik Psikologi Mandiri", 2], ["Psikologi Lintas Budaya", 3]]),
    7: K([["Kuliah Kerja Nyata (KKN)", 3, "kkn"], ["Magang Psikologi", 4, "magang"],
          ["Seminar Proposal Skripsi", 2, "seminar"], ["Asesmen & Intervensi Komunitas", 3],
          ["Psikologi Organisasi Lanjut", 3], ["Konseling Kelompok", 3]]),
    8: K([["Skripsi", 6, "skripsi"], ["Seminar Hasil Penelitian", 2, "seminar"],
          ["Ujian Komprehensif Psikologi", 2, "ujian"], ["Pengantar Profesi Psikologi Terapan", 2]]),
  },
  // 5 = Hukum
  5: {
    1: K([["Pengantar Ilmu Hukum", 3], ["Hukum Perdata Indonesia", 3], ["Hukum Pidana", 3],
          ["Hukum Tata Negara", 3], ["Logika & Penalaran Hukum", 3], ["Sosiologi Hukum", 3]]),
    2: K([["Hukum Administrasi Negara", 3], ["Hukum Internasional Publik", 3], ["Hukum Dagang & Bisnis", 3],
          ["Hukum Acara Pidana", 3], ["Hukum Agraria & Pertanahan", 3], ["Hukum Adat & Kebudayaan", 3]]),
    3: K([["Hukum Acara Perdata", 4], ["Hukum Perikatan & Perjanjian", 3], ["Hukum Pidana Khusus", 3],
          ["Hukum Konstitusi & Kelembagaan Negara", 3], ["Hukum Islam di Indonesia", 3], ["Filsafat Hukum", 3]]),
    4: K([["Hukum Perusahaan & Kepailitan", 3], ["Hukum Ketenagakerjaan", 3], ["Hukum Lingkungan", 3],
          ["Hukum Perbankan & Pasar Modal", 3], ["Hukum Acara Tata Usaha Negara", 3], ["Etika Profesi Hukum", 3]]),
    5: K([["Hukum Siber & Teknologi Informasi", 3], ["Hukum Hak Kekayaan Intelektual", 3], ["Hukum Pajak", 3],
          ["Hukum Perlindungan Konsumen", 3], ["Hukum Keluarga & Waris", 3], ["Hukum Perdata Internasional", 3]]),
    6: K([["Metodologi Penelitian Hukum", 3], ["Perancangan Peraturan Perundang-undangan", 3],
          ["Teknik Penyusunan Kontrak", 4], ["Hukum Arbitrase & Alternatif Penyelesaian Sengketa", 3],
          ["Hukum Kesehatan", 3, "pilihan"], ["Kewirausahaan & Manajemen Kantor Hukum", 3]]),
    7: K([["Kuliah Kerja Nyata (KKN)", 3, "kkn"], ["Magang Hukum", 4, "magang"],
          ["Seminar Proposal Skripsi", 2, "seminar"], ["Praktik Peradilan Semu (Moot Court)", 3],
          ["Hukum Acara Mahkamah Konstitusi", 3], ["Klinik Hukum & Bantuan Hukum", 3]]),
    8: K([["Skripsi", 6, "skripsi"], ["Seminar Hasil Penelitian", 2, "seminar"],
          ["Ujian Komprehensif Hukum", 2, "ujian"], ["Pengantar Pendidikan Khusus Profesi Advokat", 2]]),
  },
};

// JADWAL turunan untuk kompatibilitas: {prodiId: {semester: [nama, ...]}}
export const JADWAL = Object.fromEntries(
  Object.entries(KURIKULUM).map(([id, sem]) => [
    id,
    Object.fromEntries(Object.entries(sem).map(([s, mk]) => [s, mk.map((m) => m.nama)])),
  ])
);

export function totalSksProdi(id) {
  return Object.values(KURIKULUM[id] || {}).flat().reduce((a, m) => a + m.sks, 0);
}

export function sksSemester(id, semester) {
  return (KURIKULUM[id]?.[semester] || []).reduce((a, m) => a + m.sks, 0);
}

// Semua mata kuliah satu prodi, rata, dengan semesternya.
export function matkulSemua(id) {
  return Object.entries(KURIKULUM[id] || {}).flatMap(([semester, mk]) =>
    mk.map((m) => ({ ...m, semester: Number(semester) }))
  );
}

// ---- Capaian pembelajaran mata kuliah (CPMK) ----
// Aturan kata kunci: pola spesifik di atas pola umum. {nama} diganti nama mata kuliah.
const ATURAN_CPMK = [
  // Teknik Informatika
  [/algoritma & struktur data/i, ["Menganalisis kompleksitas waktu dan ruang (notasi Big-O) dari algoritma pencarian, pengurutan, dan traversal.", "Memilih struktur data yang tepat (array, linked list, stack, queue, tree, graph, hash table) untuk persoalan tertentu dan mengimplementasikannya.", "Merancang solusi rekursif dan divide-and-conquer untuk persoalan komputasi dan membuktikan kebenarannya secara informal."]],
  [/dasar pemrograman|pemrograman berorientasi objek/i, ["Menulis program terstruktur dengan variabel, percabangan, perulangan, fungsi, dan array untuk menyelesaikan persoalan sederhana.", "Menerapkan paradigma berorientasi objek: kelas, objek, enkapsulasi, pewarisan, dan polimorfisme dalam rancangan program.", "Menguji dan men-debug program secara sistematis serta menulis kode yang terbaca dan terdokumentasi."]],
  [/pemrograman web/i, ["Membangun halaman web responsif dengan HTML, CSS, dan JavaScript serta memahami cara kerja HTTP dan DOM.", "Menghubungkan antarmuka web dengan server melalui REST API, form, dan pengelolaan sesi/autentikasi pengguna.", "Men-deploy aplikasi web dan menerapkan praktik dasar keamanan web (validasi input, pencegahan XSS dan SQL injection)."]],
  [/pemrograman mobile/i, ["Merancang antarmuka aplikasi mobile yang mengikuti pedoman platform dan prinsip kegunaan layar sentuh.", "Membangun aplikasi mobile dengan navigasi, pengelolaan state, penyimpanan lokal, dan konsumsi REST API.", "Menguji aplikasi pada emulator/perangkat nyata dan menyiapkan paket rilis untuk toko aplikasi."]],
  [/basis data/i, ["Merancang skema basis data relasional dengan ERD dan normalisasi hingga bentuk normal ketiga (3NF).", "Menulis query SQL untuk definisi, manipulasi, join, agregasi, dan subquery pada data nyata.", "Menjelaskan transaksi, konkurensi, indeks, dan optimasi query serta perbedaan basis data relasional dan NoSQL."]],
  [/jaringan komputer/i, ["Menjelaskan model OSI dan TCP/IP serta peran tiap lapisan dalam pengiriman data.", "Mengonfigurasi pengalamatan IP, subnetting, routing, dan layanan dasar (DNS, DHCP, HTTP) pada jaringan lokal.", "Menganalisis lalu lintas jaringan dan mendiagnosis gangguan konektivitas dengan perangkat pemantau paket."]],
  [/sistem operasi/i, ["Menjelaskan manajemen proses, thread, penjadwalan CPU, dan sinkronisasi (race condition, deadlock).", "Menjelaskan manajemen memori (paging, virtual memory) dan sistem berkas pada sistem operasi modern.", "Menggunakan antarmuka baris perintah dan scripting shell untuk administrasi sistem dan otomasi tugas."]],
  [/arsitektur komputer|sistem digital/i, ["Menjelaskan gerbang logika, aljabar Boolean, dan rangkaian kombinasional/sekuensial sebagai fondasi perangkat keras.", "Menjelaskan organisasi CPU, siklus instruksi, pipelining, cache, dan hierarki memori.", "Menghitung representasi bilangan biner, komplemen dua, dan bilangan floating-point IEEE 754."]],
  [/matematika diskrit/i, ["Menggunakan logika proposisi dan predikat, himpunan, relasi, dan fungsi untuk memodelkan persoalan komputasi.", "Menyelesaikan persoalan kombinatorika dan peluang diskrit serta pembuktian dengan induksi matematika.", "Memodelkan persoalan dengan graf dan pohon, termasuk lintasan terpendek dan pohon rentang minimum."]],
  [/statistika|statistik/i, ["Meringkas data dengan ukuran pemusatan, penyebaran, dan visualisasi yang tepat.", "Menghitung peluang, distribusi diskrit/kontinu, dan menerapkan teorema Bayes pada persoalan nyata.", "Melakukan estimasi, uji hipotesis, dan regresi sederhana serta menafsirkan hasilnya secara benar."]],
  [/teori bahasa & automata/i, ["Menjelaskan hierarki Chomsky dan membedakan bahasa reguler, bebas konteks, dan rekursif.", "Merancang finite automata, ekspresi reguler, dan pushdown automata untuk mengenali pola bahasa.", "Menulis tata bahasa bebas konteks dan menjelaskan peran analisis leksikal/sintaksis dalam kompilator."]],
  [/interaksi manusia/i, ["Menerapkan prinsip desain antarmuka (konsistensi, umpan balik, pencegahan error) pada rancangan layar.", "Membuat prototipe antarmuka dan mengevaluasinya dengan uji kegunaan (usability testing) dan heuristik Nielsen.", "Merancang antarmuka yang aksesibel dan inklusif untuk beragam pengguna dan perangkat."]],
  [/rekayasa perangkat lunak/i, ["Menjelaskan siklus hidup pengembangan perangkat lunak dan membandingkan model waterfall, agile, dan DevOps.", "Menggali dan mendokumentasikan kebutuhan pengguna menjadi spesifikasi dan diagram UML (use case, class, sequence).", "Mengelola kode dengan Git, code review, dan integrasi berkelanjutan dalam kerja tim."]],
  [/kecerdasan buatan/i, ["Menjelaskan agen cerdas, pencarian heuristik (A*, greedy), dan penalaran berbasis pengetahuan.", "Menerapkan logika fuzzy dan sistem pakar untuk persoalan pengambilan keputusan.", "Menilai batas, bias, dan dampak etis penerapan kecerdasan buatan pada masyarakat."]],
  [/pembelajaran mesin/i, ["Menyiapkan data latih (pembersihan, fitur, pembagian train/test) dan menghindari data leakage.", "Melatih dan mengevaluasi model klasifikasi/regresi (regresi logistik, pohon keputusan, SVM, jaringan saraf) dengan metrik yang tepat.", "Menjelaskan overfitting, regularisasi, dan validasi silang serta men-deploy model sebagai layanan prediksi."]],
  [/data mining|big data/i, ["Menjelaskan tahapan penambangan data (CRISP-DM) dari pemahaman bisnis sampai evaluasi model.", "Menerapkan klasterisasi, asosiasi (association rule), dan klasifikasi untuk menemukan pola pada data besar.", "Menggunakan perkakas big data dan visualisasi untuk menyajikan temuan yang dapat ditindaklanjuti."]],
  [/keamanan informasi|kriptografi|ethical hacking/i, ["Menjelaskan triad CIA, ancaman siber umum, dan prinsip kriptografi simetris/asimetris serta fungsi hash.", "Menerapkan autentikasi, otorisasi, dan enkripsi data saat transit dan tersimpan pada aplikasi.", "Melakukan pengujian keamanan dasar secara etis dan legal, lalu menyusun rekomendasi perbaikan."]],
  [/komputasi awan/i, ["Menjelaskan model layanan IaaS, PaaS, SaaS dan arsitektur aplikasi cloud-native.", "Men-deploy aplikasi dengan kontainer (Docker) dan orkestrasi dasar serta layanan serverless.", "Menghitung biaya, skalabilitas, dan ketersediaan layanan awan untuk kebutuhan organisasi."]],
  [/grafika komputer/i, ["Menjelaskan pipeline rendering, transformasi geometri 2D/3D, dan proyeksi.", "Membuat adegan grafis interaktif dengan pencahayaan, tekstur, dan animasi dasar.", "Menjelaskan rasterisasi, anti-aliasing, dan peran GPU dalam pemrosesan grafis."]],
  [/sistem terdistribusi/i, ["Menjelaskan tantangan sistem terdistribusi: konsistensi, ketersediaan, partisi jaringan (teorema CAP).", "Merancang layanan dengan replikasi, konsensus, dan toleransi kegagalan.", "Membangun arsitektur microservices dengan komunikasi API dan message queue."]],
  [/pengujian & penjaminan kualitas/i, ["Merancang kasus uji dari kebutuhan dan menerapkan pengujian unit, integrasi, dan sistem.", "Mengotomasi pengujian dan mengukur cakupan kode (code coverage) dalam pipeline CI.", "Melaporkan dan melacak cacat perangkat lunak serta menilai kesiapan rilis."]],
  [/manajemen proyek ti/i, ["Menyusun ruang lingkup, jadwal (Gantt, critical path), dan anggaran proyek teknologi informasi.", "Mengelola risiko, perubahan, dan komunikasi pemangku kepentingan selama proyek berjalan.", "Memantau kemajuan proyek dengan indikator kinerja dan menyusun laporan penutupan proyek."]],
  [/internet of things/i, ["Menjelaskan arsitektur IoT: sensor, aktuator, mikrokontroler, dan protokol komunikasi (MQTT, HTTP).", "Merakit prototipe perangkat IoT yang membaca sensor dan mengirim data ke dasbor pemantauan.", "Menilai keamanan, daya, dan keandalan perangkat IoT untuk penerapan di rumah/industri."]],
  [/pengolahan citra/i, ["Menjelaskan representasi citra digital, ruang warna, dan operasi titik/ketetanggaan.", "Menerapkan filter, deteksi tepi, segmentasi, dan ekstraksi fitur untuk mengenali objek pada citra.", "Membangun aplikasi computer vision sederhana dan mengevaluasi akurasinya."]],
  [/bahasa alami/i, ["Menjelaskan tahapan pemrosesan teks: tokenisasi, stemming, dan representasi kata (TF-IDF, embedding).", "Membangun model klasifikasi teks/sentimen dan chatbot sederhana berbasis data bahasa Indonesia.", "Menjelaskan arsitektur transformer dan cara kerja model bahasa besar beserta batasannya."]],
  [/blockchain/i, ["Menjelaskan struktur blok, fungsi hash, konsensus, dan sifat tak-terubah pada blockchain.", "Menulis dan menguji smart contract sederhana serta menjelaskan biaya gas dan keamanannya.", "Menilai kegunaan dan batas teknologi terdesentralisasi untuk pencatatan dan transaksi digital."]],
  [/devops/i, ["Membangun pipeline CI/CD yang mengotomasi build, pengujian, dan deployment aplikasi.", "Mengelola infrastruktur sebagai kode dan memantau aplikasi dengan logging serta metrik.", "Menerapkan strategi rilis aman (blue-green, canary) dan penanganan insiden."]],
  [/tata kelola ti/i, ["Menjelaskan kerangka tata kelola TI (COBIT, ITIL) dan keselarasan TI dengan strategi organisasi.", "Menyusun kebijakan layanan TI, SLA, dan manajemen insiden/perubahan.", "Menilai risiko dan kepatuhan TI terhadap regulasi perlindungan data."]],
  [/analisis & perancangan sistem informasi/i, ["Menganalisis proses bisnis dan kebutuhan informasi organisasi dengan wawancara dan observasi.", "Memodelkan sistem dengan DFD, ERD, dan diagram UML sebagai cetak biru pembangunan.", "Menyusun dokumen spesifikasi kebutuhan perangkat lunak yang dapat diverifikasi."]],
  [/etika profesi & hukum siber/i, ["Menjelaskan kode etik profesi TI dan tanggung jawab profesional terhadap pengguna dan masyarakat.", "Menjelaskan UU ITE, perlindungan data pribadi, dan hak kekayaan intelektual perangkat lunak.", "Menganalisis dilema etis teknologi (privasi, bias AI, keamanan) dan menentukan sikap profesional yang benar."]],
  [/pengantar teknologi informasi/i, ["Menjelaskan komponen sistem komputer, perangkat lunak, dan jaringan serta perannya dalam organisasi.", "Menggunakan aplikasi perkantoran dan layanan internet secara produktif dan aman.", "Menjelaskan tren teknologi (awan, AI, IoT) dan dampaknya bagi dunia kerja."]],
  [/bahasa inggris/i, ["Memahami teks teknis/profesional berbahasa Inggris dan menemukan informasi spesifik di dalamnya.", "Menulis email, ringkasan, dan laporan singkat berbahasa Inggris dengan tata bahasa yang benar.", "Mempresentasikan topik bidangnya dalam bahasa Inggris dan menjawab pertanyaan audiens."]],
  // Manajemen Bisnis
  [/pemasaran digital/i, ["Menyusun strategi pemasaran digital berbasis corong pemasaran, persona, dan perjalanan pelanggan.", "Menjalankan kampanye media sosial, iklan berbayar, dan SEO/SEM lalu membaca metriknya (CTR, konversi, ROAS).", "Menggunakan analitik web untuk mengevaluasi kampanye dan memperbaikinya berbasis data."]],
  [/riset pemasaran/i, ["Merumuskan masalah riset pemasaran dan memilih desain riset eksploratori, deskriptif, atau kausal.", "Menyusun kuesioner, menentukan sampel, dan mengumpulkan data primer secara etis.", "Menganalisis data riset dan menyajikan rekomendasi pemasaran yang didukung bukti."]],
  [/manajemen pemasaran|branding/i, ["Menganalisis pasar dan pesaing, lalu menentukan segmentasi, target, dan positioning (STP).", "Merancang bauran pemasaran (produk, harga, distribusi, promosi) yang konsisten dengan positioning merek.", "Membangun ekuitas merek dan komunikasi pemasaran terpadu di berbagai kanal."]],
  [/perilaku konsumen/i, ["Menjelaskan faktor psikologis, sosial, dan budaya yang memengaruhi keputusan pembelian.", "Memetakan tahapan pengambilan keputusan konsumen dan titik sentuh yang menentukan.", "Merancang strategi pemasaran berdasarkan wawasan perilaku konsumen Indonesia."]],
  [/e-commerce|bisnis digital|transformasi digital/i, ["Menjelaskan model bisnis e-commerce dan ekosistem platform digital (marketplace, pembayaran, logistik).", "Membangun dan mengelola toko daring: katalog, pembayaran, promosi, dan layanan pelanggan.", "Menganalisis data transaksi dan merancang transformasi digital proses bisnis perusahaan."]],
  [/manajemen sdm/i, ["Menjelaskan perencanaan SDM, rekrutmen, seleksi, dan penempatan karyawan.", "Merancang pelatihan, penilaian kinerja, dan sistem kompensasi yang adil dan memotivasi.", "Menangani hubungan industrial dan pengembangan karier karyawan sesuai regulasi ketenagakerjaan."]],
  [/keuangan bisnis|manajemen keuangan/i, ["Menjelaskan nilai waktu uang, penganggaran modal, dan keputusan investasi perusahaan.", "Menganalisis struktur modal, biaya modal, dan kebijakan dividen.", "Menyusun proyeksi arus kas dan menilai kelayakan proyek investasi (NPV, IRR, payback)."]],
  [/manajemen operasi|rantai pasok|kualitas & produktivitas/i, ["Merancang proses operasi, tata letak, dan perencanaan kapasitas produksi/jasa.", "Mengelola persediaan dan rantai pasok dari pemasok sampai pelanggan akhir.", "Menerapkan pengendalian kualitas (SPC, Six Sigma) dan peningkatan produktivitas berkelanjutan."]],
  [/manajemen strategik/i, ["Menganalisis lingkungan eksternal dan internal perusahaan (PESTEL, Porter, SWOT).", "Merumuskan strategi tingkat korporat dan bisnis yang memberi keunggulan bersaing.", "Menerjemahkan strategi menjadi sasaran terukur (balanced scorecard) dan rencana implementasi."]],
  [/kewirausahaan/i, ["Mengidentifikasi peluang usaha dari masalah nyata dan memvalidasinya ke calon pelanggan.", "Menyusun model bisnis (business model canvas) dan rencana usaha yang layak dibiayai.", "Menjalankan usaha rintisan skala kecil: penjualan, pencatatan keuangan, dan evaluasi pertumbuhan."]],
  [/studi kelayakan/i, ["Menilai kelayakan usaha dari aspek pasar, teknis, hukum, lingkungan, dan keuangan.", "Menghitung kebutuhan investasi, arus kas, NPV, IRR, dan titik impas usaha.", "Menyusun laporan studi kelayakan dan rekomendasi go/no-go yang argumentatif."]],
  [/manajemen proyek/i, ["Menyusun piagam proyek, struktur rincian kerja (WBS), jadwal, dan anggaran.", "Mengelola risiko, mutu, dan pemangku kepentingan proyek dari awal sampai penutupan.", "Memantau kemajuan dengan earned value dan melaporkan status proyek secara berkala."]],
  [/manajemen risiko|tata kelola perusahaan/i, ["Mengidentifikasi dan menilai risiko bisnis (pasar, kredit, operasional, reputasi).", "Merancang mitigasi risiko dan pengendalian internal perusahaan.", "Menjelaskan prinsip tata kelola perusahaan yang baik (transparansi, akuntabilitas, kewajaran)."]],
  [/perilaku organisasi|manajemen perubahan|kepemimpinan/i, ["Menjelaskan motivasi, kepemimpinan, budaya, dan dinamika kelompok dalam organisasi.", "Mendiagnosis masalah perilaku organisasi dan merancang intervensi perbaikannya.", "Memimpin perubahan organisasi dan bernegosiasi secara etis dan efektif."]],
  [/ekonomi mikro|ekonomi manajerial/i, ["Menjelaskan permintaan, penawaran, elastisitas, dan pembentukan harga pasar.", "Menganalisis struktur pasar dan perilaku perusahaan dalam persaingan.", "Menggunakan analisis marginal untuk keputusan harga dan produksi manajerial."]],
  [/ekonomi makro/i, ["Menjelaskan PDB, inflasi, pengangguran, dan pertumbuhan ekonomi beserta indikatornya.", "Menganalisis kebijakan moneter dan fiskal serta dampaknya bagi dunia usaha.", "Menilai kondisi makroekonomi Indonesia dan dunia untuk perencanaan bisnis."]],
  [/bisnis internasional/i, ["Menjelaskan teori perdagangan internasional dan cara masuk pasar global (ekspor, lisensi, FDI).", "Menganalisis risiko nilai tukar, budaya, dan regulasi dalam bisnis lintas negara.", "Menyusun strategi internasionalisasi produk UMKM/perusahaan Indonesia."]],
  [/sistem informasi manajemen/i, ["Menjelaskan peran sistem informasi dalam mendukung keputusan manajerial di tiap tingkatan.", "Menggunakan dasbor dan laporan bisnis untuk memantau kinerja perusahaan.", "Menilai kebutuhan, biaya, dan risiko penerapan sistem informasi (ERP, CRM) di perusahaan."]],
  [/komunikasi bisnis/i, ["Menulis surat, email, proposal, dan laporan bisnis yang jelas dan persuasif.", "Mempresentasikan gagasan bisnis dan bernegosiasi dengan mitra secara profesional.", "Berkomunikasi lintas budaya dan mengelola komunikasi krisis perusahaan."]],
  [/matematika bisnis|matematika ekonomi/i, ["Menggunakan fungsi, persamaan, dan matriks untuk memodelkan persoalan bisnis/ekonomi.", "Menghitung bunga, anuitas, dan nilai sekarang/masa depan uang.", "Menyelesaikan optimasi sederhana (titik impas, keuntungan maksimum) dengan kalkulus dasar."]],
  [/pengantar bisnis|manajemen umum|manajemen dasar/i, ["Menjelaskan bentuk badan usaha, fungsi manajemen (perencanaan, pengorganisasian, pengarahan, pengendalian), dan lingkungan bisnis.", "Mengidentifikasi peran pemasaran, operasi, SDM, dan keuangan dalam perusahaan.", "Menganalisis kasus perusahaan Indonesia dan mengusulkan perbaikan manajerial."]],
  [/umkm|bisnis keluarga/i, ["Menjelaskan karakteristik, tantangan, dan peran UMKM serta bisnis keluarga dalam ekonomi Indonesia.", "Menerapkan pencatatan keuangan sederhana, pemasaran digital, dan akses pembiayaan untuk UMKM.", "Merancang suksesi dan tata kelola bisnis keluarga agar berkelanjutan antargenerasi."]],
  [/pengembangan karier/i, ["Menyusun rencana karier, CV, dan portofolio profesional sesuai bidang keahlian.", "Berlatih wawancara kerja dan membangun jejaring profesional secara etis.", "Menjelaskan etika kerja dan pengembangan diri berkelanjutan di dunia profesional."]],
  // Akuntansi
  [/teknologi audit|data analytics/i, ["Menggunakan perkakas analitik data untuk menguji seluruh populasi transaksi, bukan hanya sampel.", "Menerapkan teknik audit berbantuan komputer (CAAT) untuk mendeteksi anomali dan duplikasi pembayaran.", "Menjelaskan peran AI dan audit berkelanjutan (continuous auditing) dalam profesi audit."]],
  [/akuntansi perpajakan terapan/i, ["Merekonsiliasi laba akuntansi komersial dengan laba fiskal dan menghitung koreksi fiskal.", "Menyusun SPT tahunan badan dan menghitung pajak terutang, kredit pajak, dan angsuran PPh 25.", "Menangani pemeriksaan dan keberatan pajak dengan dokumentasi yang tertib."]],
  [/seminar akuntansi/i, ["Mengulas isu mutakhir akuntansi keuangan (standar baru, pengungkapan ESG, aset digital) dari jurnal dan praktik.", "Mempresentasikan makalah seminar dan mempertahankan argumen di depan kelas.", "Menulis telaah kritis atas artikel akuntansi dengan sitasi yang benar."]],
  [/laboratorium akuntansi|aplikasi komputer akuntansi/i, ["Mencatat transaksi perusahaan dagang/jasa sampai laporan keuangan dengan aplikasi akuntansi (mis. Accurate, MYOB, atau spreadsheet).", "Mengelola master data, jurnal, buku besar, dan rekonsiliasi bank secara terkomputerisasi.", "Menyusun laporan keuangan dan laporan pajak dari sistem informasi akuntansi."]],
  [/akuntansi keuangan|pengantar akuntansi/i, ["Menjelaskan siklus akuntansi: jurnal, buku besar, neraca saldo, jurnal penyesuaian, dan laporan keuangan.", "Mencatat dan menyajikan kas, piutang, persediaan, aset tetap, liabilitas, dan ekuitas sesuai SAK/IFRS.", "Menyusun laporan posisi keuangan, laba rugi, arus kas, dan perubahan ekuitas yang saling terkait."]],
  [/akuntansi biaya/i, ["Menghitung harga pokok produksi dengan metode pesanan dan proses, termasuk alokasi biaya overhead.", "Menganalisis perilaku biaya (tetap, variabel, campuran) dan titik impas (BEP).", "Menggunakan biaya standar dan analisis varians untuk pengendalian biaya produksi."]],
  [/akuntansi manajemen/i, ["Menyusun anggaran operasional dan anggaran fleksibel untuk perencanaan perusahaan.", "Mengambil keputusan jangka pendek (make or buy, pesanan khusus, bauran produk) dengan analisis biaya relevan.", "Merancang pengukuran kinerja divisi (ROI, residual income, balanced scorecard) dan harga transfer."]],
  [/sistem informasi akuntansi/i, ["Menjelaskan siklus transaksi (pendapatan, pengeluaran, produksi, penggajian) dan dokumen pendukungnya.", "Merancang pengendalian internal atas sistem informasi akuntansi berbasis komputer.", "Menggambarkan aliran data akuntansi dengan flowchart dan diagram arus data."]],
  [/perpajakan|aspek perpajakan|hukum pajak/i, ["Menjelaskan ketentuan umum perpajakan, subjek/objek pajak, dan tata cara pemungutan di Indonesia.", "Menghitung PPh orang pribadi/badan, PPN, dan pajak daerah serta mengisi SPT dengan benar.", "Menjelaskan perencanaan pajak yang legal dan risiko penghindaran pajak yang melanggar."]],
  [/auditing|audit internal/i, ["Menjelaskan standar audit, etika auditor, dan tahapan audit laporan keuangan berbasis risiko.", "Merancang prosedur audit, pengujian pengendalian, dan pengujian substantif serta memilih sampel audit.", "Menyusun kertas kerja dan merumuskan opini audit yang didukung bukti cukup dan tepat."]],
  [/akuntansi sektor publik/i, ["Menjelaskan akuntansi pemerintahan dan standar akuntansi pemerintahan (SAP) berbasis akrual.", "Mencatat anggaran, realisasi APBN/APBD, dan menyusun laporan keuangan pemerintah daerah.", "Menilai akuntabilitas dan transparansi pengelolaan keuangan negara/daerah."]],
  [/akuntansi syariah/i, ["Menjelaskan prinsip syariah dan standar akuntansi syariah (PSAK Syariah) untuk lembaga keuangan Islam.", "Mencatat transaksi murabahah, mudharabah, musyarakah, dan ijarah.", "Menyusun laporan keuangan entitas syariah termasuk dana zakat dan kebajikan."]],
  [/analisis laporan keuangan/i, ["Menghitung dan menafsirkan rasio likuiditas, solvabilitas, profitabilitas, dan aktivitas.", "Menganalisis arus kas dan kualitas laba untuk menilai kesehatan perusahaan.", "Menyusun rekomendasi investasi/kredit berdasarkan analisis laporan keuangan."]],
  [/penganggaran perusahaan/i, ["Menyusun anggaran penjualan, produksi, biaya, dan anggaran kas perusahaan.", "Menghubungkan anggaran dengan perencanaan strategis dan pengendalian manajemen.", "Menganalisis selisih anggaran vs realisasi dan tindakan koreksinya."]],
  [/akuntansi forensik/i, ["Menjelaskan jenis kecurangan laporan keuangan, korupsi, dan penyalahgunaan aset beserta tanda bahayanya.", "Menerapkan teknik investigasi: penelusuran aliran dana, wawancara, dan pengumpulan bukti digital.", "Menyusun laporan akuntansi forensik yang dapat digunakan dalam proses hukum."]],
  [/teori akuntansi/i, ["Menjelaskan kerangka konseptual pelaporan keuangan dan asumsi dasar akuntansi.", "Membandingkan pendekatan pengukuran (biaya historis, nilai wajar) dan dampaknya pada laporan keuangan.", "Menelaah perkembangan standar akuntansi Indonesia menuju konvergensi IFRS."]],
  [/pasar modal|investasi/i, ["Menjelaskan instrumen pasar modal (saham, obligasi, reksa dana) dan mekanisme perdagangannya di BEI.", "Menilai saham dan obligasi serta menghitung imbal hasil dan risiko portofolio.", "Menyusun portofolio investasi sederhana sesuai profil risiko investor."]],
  [/pengendalian manajemen|tata kelola & manajemen risiko/i, ["Merancang sistem pengendalian manajemen: pusat tanggung jawab, anggaran, dan pengukuran kinerja.", "Mengidentifikasi risiko perusahaan dan merancang pengendalian internal berbasis COSO.", "Menjelaskan peran komite audit dan tata kelola dalam mencegah kecurangan."]],
  [/akuntansi lingkungan|keberlanjutan/i, ["Menjelaskan akuntansi lingkungan dan pelaporan keberlanjutan (ESG, GRI).", "Menghitung biaya lingkungan dan menyusun pengungkapan tanggung jawab sosial perusahaan.", "Menilai laporan keberlanjutan dan risiko greenwashing."]],
  [/akuntansi dasar/i, ["Menjelaskan persamaan dasar akuntansi dan pencatatan transaksi dengan jurnal dan buku besar.", "Menyusun neraca saldo, jurnal penyesuaian, dan laporan keuangan sederhana.", "Membaca laporan keuangan untuk keputusan bisnis sehari-hari."]],
  [/sertifikasi profesi akuntansi/i, ["Memetakan jalur sertifikasi akuntan (CA, CPA, brevet pajak) dan syaratnya.", "Berlatih soal ujian sertifikasi bidang akuntansi keuangan, audit, dan perpajakan.", "Menjelaskan kode etik dan kewajiban pengembangan profesional berkelanjutan akuntan."]],
  // Psikologi
  [/psikometri|konstruksi tes/i, ["Menjelaskan teori tes klasik: reliabilitas, validitas, dan analisis butir soal.", "Menyusun alat ukur psikologis dari definisi konstruk, blue print, sampai uji coba dan norma.", "Menilai kualitas tes inteligensi, bakat, dan kepribadian yang beredar di Indonesia."]],
  [/asesmen psikologi|asesmen & intervensi komunitas/i, ["Melakukan asesmen psikologis dengan tes, observasi, dan wawancara secara terpadu.", "Mengadministrasikan dan menskor tes psikologi sesuai manual dan etika profesi.", "Menyusun laporan hasil pemeriksaan psikologis dan rekomendasi tindak lanjutnya."]],
  [/observasi & wawancara/i, ["Merancang panduan observasi dan wawancara psikologis yang sistematis dan etis.", "Melakukan observasi perilaku dan wawancara klinis/kerja lalu mencatatnya secara objektif.", "Menganalisis hasil observasi/wawancara untuk menyusun gambaran psikologis individu."]],
  [/psikologi eksperimen/i, ["Merancang eksperimen psikologi: variabel, kontrol, randomisasi, dan etika penelitian.", "Menjalankan eksperimen sederhana dan menganalisis datanya dengan uji statistik yang tepat.", "Menilai validitas internal/eksternal dan mereplikasi temuan penelitian klasik."]],
  [/psikologi abnormal|psikologi klinis/i, ["Menjelaskan klasifikasi gangguan jiwa (DSM-5-TR/PPDGJ) dan gejala utamanya.", "Membedakan perilaku normal dan abnormal berdasarkan kriteria klinis dan budaya.", "Menjelaskan pendekatan biologis, psikodinamik, kognitif-perilaku, dan humanistik terhadap gangguan jiwa."]],
  [/intervensi psikologis/i, ["Menjelaskan prinsip intervensi psikologis: psikoedukasi, konseling, dan terapi perilaku-kognitif dasar.", "Menyusun rencana intervensi berdasarkan hasil asesmen dan tujuan yang terukur.", "Mengevaluasi efektivitas intervensi dan melakukan rujukan bila di luar kewenangan."]],
  [/konseling/i, ["Menjelaskan teori dan tahapan konseling serta keterampilan dasar (mendengarkan aktif, empati, konfrontasi lembut).", "Melakukan sesi konseling individual/kelompok dengan etika kerahasiaan dan batas profesional.", "Menyusun catatan kasus dan rencana tindak lanjut konseling."]],
  [/psikologi perkembangan|anak & remaja/i, ["Menjelaskan tahapan perkembangan fisik, kognitif, dan psikososial dari bayi sampai lanjut usia.", "Mengidentifikasi tugas perkembangan dan risiko gangguan pada anak dan remaja.", "Merancang stimulasi dan pendampingan perkembangan yang sesuai usia dan budaya."]],
  [/psikologi sosial/i, ["Menjelaskan sikap, prasangka, konformitas, kepatuhan, dan dinamika kelompok.", "Menganalisis fenomena sosial (polarisasi, hoaks, perilaku menolong) dengan teori psikologi sosial.", "Merancang intervensi perubahan perilaku berbasis bukti di masyarakat."]],
  [/psikologi kepribadian/i, ["Membandingkan teori kepribadian psikoanalisis, trait (Big Five), humanistik, dan belajar sosial.", "Menjelaskan cara mengukur kepribadian dan batas interpretasinya.", "Mengaitkan kepribadian dengan perilaku kerja, kesehatan, dan hubungan interpersonal."]],
  [/psikologi kognitif/i, ["Menjelaskan proses perhatian, persepsi, memori, bahasa, dan pemecahan masalah.", "Merancang percobaan kognitif sederhana dan menafsirkan hasilnya.", "Menerapkan temuan psikologi kognitif pada pembelajaran dan desain antarmuka."]],
  [/psikologi pendidikan/i, ["Menjelaskan teori belajar dan motivasi serta implikasinya di kelas.", "Mengidentifikasi kesulitan belajar dan kebutuhan khusus peserta didik.", "Merancang program bimbingan dan intervensi psikologis di sekolah."]],
  [/industri & organisasi|organisasi lanjut/i, ["Menjelaskan seleksi, penempatan, pelatihan, dan penilaian kinerja dari sisi psikologi kerja.", "Menganalisis kepuasan kerja, komitmen, kepemimpinan, dan budaya organisasi.", "Merancang intervensi pengembangan organisasi dan kesejahteraan karyawan."]],
  [/psikologi kesehatan|psikologi positif/i, ["Menjelaskan hubungan stres, perilaku, dan kesehatan fisik serta model biopsikososial.", "Merancang program promosi kesehatan dan perubahan gaya hidup berbasis psikologi.", "Menerapkan konsep kesejahteraan, resiliensi, dan kekuatan karakter dalam pendampingan."]],
  [/psikologi keluarga/i, ["Menjelaskan dinamika keluarga, pola asuh, dan tahapan siklus kehidupan keluarga.", "Menganalisis konflik perkawinan/keluarga dan strategi penyelesaiannya.", "Merancang psikoedukasi keluarga dan pengasuhan positif."]],
  [/psikologi komunitas|bencana & krisis/i, ["Menjelaskan prinsip psikologi komunitas: pemberdayaan, pencegahan, dan keadilan sosial.", "Melakukan asesmen kebutuhan dan merancang program intervensi komunitas.", "Memberikan dukungan psikososial awal pada korban bencana dan krisis secara etis."]],
  [/psikologi forensik/i, ["Menjelaskan peran psikolog dalam sistem peradilan: asesmen, saksi ahli, dan pendampingan korban/pelaku.", "Menilai kompetensi, risiko kekerasan, dan dampak psikologis tindak pidana.", "Menjelaskan etika dan batas kewenangan psikologi forensik di Indonesia."]],
  [/psikologi konsumen/i, ["Menjelaskan proses keputusan konsumen dan pengaruh iklan, merek, dan harga.", "Menganalisis perilaku ekonomi: menabung, berutang, dan bias kognitif dalam keuangan.", "Merancang riset konsumen dan strategi pemasaran yang etis."]],
  [/psikologi digital/i, ["Menjelaskan perilaku manusia di media sosial: identitas daring, adiksi gawai, dan cyberbullying.", "Menganalisis dampak teknologi digital pada kesehatan mental dan relasi.", "Merancang literasi digital dan intervensi penggunaan gawai yang sehat."]],
  [/lintas budaya/i, ["Menjelaskan pengaruh budaya pada kognisi, emosi, kepribadian, dan perilaku sosial.", "Membandingkan nilai individualisme-kolektivisme dan implikasinya bagi praktik psikologi.", "Menyesuaikan asesmen dan intervensi dengan konteks budaya Indonesia yang beragam."]],
  [/evaluasi program psikologi/i, ["Menyusun logika program dan indikator keberhasilan intervensi psikologis.", "Mengumpulkan dan menganalisis data evaluasi proses dan hasil program.", "Menyusun laporan evaluasi dan rekomendasi perbaikan program."]],
  [/biopsikologi/i, ["Menjelaskan struktur dan fungsi otak, sistem saraf, dan hormon dalam perilaku.", "Mengaitkan neurotransmiter dan area otak dengan emosi, memori, dan gangguan jiwa.", "Menjelaskan dasar biologis stres, tidur, dan adiksi."]],
  [/sejarah & aliran/i, ["Menjelaskan perkembangan psikologi dari filsafat, strukturalisme, behaviorisme, psikoanalisis, humanistik, sampai kognitif.", "Membandingkan asumsi manusia dan metode tiap aliran psikologi.", "Mengaitkan aliran psikologi dengan praktik dan penelitian masa kini."]],
  [/psikologi umum/i, ["Menjelaskan ruang lingkup psikologi dan proses dasar: sensasi, persepsi, belajar, memori, motivasi, dan emosi.", "Menggunakan metode ilmiah psikologi untuk menguji klaim tentang perilaku manusia.", "Mengaitkan konsep psikologi umum dengan kehidupan sehari-hari dan dunia kerja."]],
  [/kode etik|etika profesi|etika bisnis/i, ["Menjelaskan kode etik profesi dan prinsip integritas, kerahasiaan, serta konflik kepentingan.", "Menganalisis dilema etis dalam praktik profesional dan menentukan sikap yang benar.", "Menjelaskan sanksi dan mekanisme penegakan etika oleh organisasi profesi."]],
  [/profesi psikologi terapan/i, ["Memetakan bidang praktik psikologi terapan dan syarat pendidikan profesi psikolog.", "Menjelaskan kewenangan sarjana psikologi vs psikolog dalam layanan masyarakat.", "Menyusun rencana pengembangan karier dan jejaring profesi psikologi."]],
  // Hukum
  [/peradilan semu|moot court/i, ["Menyusun berkas perkara (dakwaan/gugatan, jawaban, replik, duplik) untuk simulasi persidangan.", "Berperan sebagai hakim, jaksa, penasihat hukum, dan saksi dalam praktik peradilan semu.", "Menyusun pledoi dan putusan simulasi berdasarkan fakta dan hukum yang berlaku."]],
  [/klinik hukum|bantuan hukum/i, ["Memberikan konsultasi dan pendampingan hukum bagi masyarakat tidak mampu di bawah supervisi.", "Menyusun surat kuasa, somasi, dan dokumen bantuan hukum yang benar.", "Menjelaskan Undang-Undang Bantuan Hukum dan peran lembaga bantuan hukum."]],
  [/mahkamah konstitusi/i, ["Menjelaskan kewenangan Mahkamah Konstitusi: pengujian undang-undang, sengketa kewenangan, dan perselisihan hasil pemilu.", "Menyusun permohonan pengujian undang-undang dan menganalisis putusan MK yang penting.", "Menjelaskan hukum acara MK dan akibat hukum putusannya."]],
  [/hukum acara/i, ["Menjelaskan tahapan beracara di pengadilan dari pendaftaran perkara sampai eksekusi putusan.", "Menyusun surat gugatan/dakwaan, jawaban, dan alat bukti sesuai hukum acara yang berlaku.", "Menganalisis putusan pengadilan dan upaya hukum banding, kasasi, dan peninjauan kembali."]],
  [/perdata internasional/i, ["Menjelaskan titik taut dan pilihan hukum dalam sengketa perdata lintas negara.", "Menganalisis yurisdiksi pengadilan dan pengakuan putusan asing.", "Menjelaskan peran konvensi internasional dalam hukum perdata internasional Indonesia."]],
  [/hukum perdata|perikatan|perjanjian|penyusunan kontrak/i, ["Menjelaskan subjek hukum, benda, perikatan, dan syarat sah perjanjian menurut KUHPerdata.", "Menyusun dan menelaah kontrak: klausul pokok, wanprestasi, ganti rugi, dan penyelesaian sengketa.", "Menganalisis perbuatan melawan hukum dan tanggung jawab perdata dalam kasus nyata."]],
  [/hukum pidana khusus/i, ["Menjelaskan tindak pidana khusus: korupsi, narkotika, terorisme, pencucian uang, dan kejahatan siber.", "Menganalisis unsur delik dan sanksi dalam undang-undang pidana khusus.", "Menjelaskan kewenangan penyidikan lembaga khusus (KPK, BNN, PPATK)."]],
  [/hukum pidana/i, ["Menjelaskan asas legalitas, unsur tindak pidana, kesalahan, dan alasan penghapus pidana.", "Menganalisis pertanggungjawaban pidana dan pemidanaan menurut KUHP baru.", "Mengklasifikasikan delik dan menentukan pasal yang tepat atas suatu peristiwa pidana."]],
  [/tata negara|konstitusi/i, ["Menjelaskan UUD 1945, pemisahan kekuasaan, dan lembaga negara Indonesia.", "Menganalisis hubungan pusat-daerah, otonomi daerah, dan sistem pemilu.", "Menilai isu ketatanegaraan mutakhir berdasarkan konstitusi dan putusan MK."]],
  [/administrasi negara/i, ["Menjelaskan asas legalitas, diskresi, dan asas umum pemerintahan yang baik (AUPB).", "Menganalisis keputusan tata usaha negara dan sengketa di PTUN.", "Menjelaskan perizinan berusaha dan pelayanan publik menurut regulasi terbaru."]],
  [/hukum internasional/i, ["Menjelaskan sumber hukum internasional, subjeknya, dan hubungan hukum internasional dengan hukum nasional.", "Menganalisis perjanjian internasional dan proses ratifikasinya di Indonesia.", "Menjelaskan penyelesaian sengketa internasional dan peran PBB serta Mahkamah Internasional."]],
  [/hukum dagang|hukum bisnis/i, ["Menjelaskan bentuk badan usaha, perdagangan, surat berharga, dan kepailitan dasar.", "Menganalisis kontrak dagang, waralaba, dan perlindungan konsumen dalam transaksi bisnis.", "Menjelaskan perizinan berusaha berbasis risiko (OSS) dan kepatuhan perusahaan."]],
  [/agraria|pertanahan/i, ["Menjelaskan UUPA, hak atas tanah (hak milik, HGU, HGB), dan pendaftaran tanah.", "Menganalisis sengketa tanah, reforma agraria, dan pengadaan tanah untuk kepentingan umum.", "Menjelaskan peran BPN dan PPAT dalam peralihan hak atas tanah."]],
  [/hukum adat/i, ["Menjelaskan keberadaan dan pengakuan hukum adat dalam sistem hukum Indonesia.", "Menganalisis hukum adat perkawinan, waris, dan tanah ulayat di berbagai daerah.", "Menilai interaksi hukum adat dengan hukum negara dalam penyelesaian sengketa."]],
  [/hukum islam/i, ["Menjelaskan sumber hukum Islam dan kedudukan Kompilasi Hukum Islam di Indonesia.", "Menganalisis hukum perkawinan, waris, dan ekonomi syariah menurut peraturan perundang-undangan.", "Menjelaskan kewenangan peradilan agama dan penyelesaian sengketa ekonomi syariah."]],
  [/perusahaan & kepailitan/i, ["Menjelaskan pendirian, organ, dan tanggung jawab perseroan terbatas menurut UU PT.", "Menganalisis kepailitan, PKPU, dan peran kurator serta hakim pengawas.", "Menyusun dokumen korporasi dasar: akta, RUPS, dan perjanjian pemegang saham."]],
  [/ketenagakerjaan/i, ["Menjelaskan hubungan kerja, perjanjian kerja, pengupahan, dan pemutusan hubungan kerja.", "Menganalisis UU Cipta Kerja bidang ketenagakerjaan dan jaminan sosial pekerja.", "Menyelesaikan perselisihan hubungan industrial melalui bipartit, mediasi, dan PHI."]],
  [/hukum lingkungan/i, ["Menjelaskan prinsip pembangunan berkelanjutan, AMDAL, dan perizinan lingkungan.", "Menganalisis tanggung jawab perdata, pidana, dan administratif atas pencemaran lingkungan.", "Menjelaskan peran serta masyarakat dan gugatan organisasi lingkungan."]],
  [/perbankan & pasar modal/i, ["Menjelaskan regulasi perbankan, OJK, dan perlindungan nasabah serta rahasia bank.", "Menganalisis transaksi pasar modal, keterbukaan informasi, dan insider trading.", "Menjelaskan akad dan regulasi perbankan syariah serta fintech."]],
  [/hukum siber|teknologi informasi/i, ["Menjelaskan UU ITE, perlindungan data pribadi, dan tindak pidana siber.", "Menganalisis kontrak elektronik, tanda tangan elektronik, dan alat bukti elektronik.", "Menjelaskan regulasi platform digital, konten, dan kecerdasan artifisial."]],
  [/kekayaan intelektual/i, ["Menjelaskan hak cipta, merek, paten, desain industri, dan rahasia dagang beserta pendaftarannya.", "Menganalisis pelanggaran HKI dan upaya hukum perdata/pidana yang tersedia.", "Menyusun strategi perlindungan HKI untuk produk dan karya kreatif."]],
  [/perlindungan konsumen/i, ["Menjelaskan hak konsumen dan kewajiban pelaku usaha menurut UU Perlindungan Konsumen.", "Menganalisis klausula baku, produk cacat, dan tanggung jawab pelaku usaha.", "Menjelaskan penyelesaian sengketa konsumen melalui BPSK dan pengadilan."]],
  [/keluarga & waris/i, ["Menjelaskan perkawinan, perceraian, harta bersama, dan pengasuhan anak menurut hukum Indonesia.", "Menghitung pembagian waris menurut KUHPerdata, hukum Islam, dan hukum adat.", "Menyusun akta dan dokumen hukum keluarga yang benar."]],
  [/arbitrase|penyelesaian sengketa/i, ["Menjelaskan mediasi, negosiasi, konsiliasi, dan arbitrase sebagai alternatif penyelesaian sengketa.", "Menyusun klausul arbitrase dan menganalisis putusan arbitrase BANI/internasional.", "Berlatih negosiasi dan mediasi sengketa bisnis secara etis."]],
  [/perundang-undangan/i, ["Menjelaskan hierarki peraturan perundang-undangan dan asas pembentukan peraturan yang baik.", "Menyusun naskah akademik dan rancangan peraturan daerah/undang-undang.", "Melakukan harmonisasi dan pengujian peraturan di bawah undang-undang."]],
  [/hukum kesehatan/i, ["Menjelaskan hak pasien, persetujuan tindakan medis, dan rahasia kedokteran.", "Menganalisis tanggung jawab hukum tenaga kesehatan dan rumah sakit.", "Menjelaskan regulasi BPJS, telemedicine, dan perlindungan data kesehatan."]],
  [/filsafat hukum|filsafat ilmu/i, ["Menjelaskan aliran pemikiran hukum/ilmu: positivisme, hukum alam, realisme, dan kritis.", "Menganalisis hubungan hukum, moral, dan keadilan dalam kasus konkret.", "Menyusun argumentasi filosofis yang runtut atas suatu persoalan hukum/ilmu."]],
  [/logika & penalaran hukum/i, ["Menggunakan silogisme dan penalaran deduktif/induktif dalam argumentasi hukum.", "Menganalisis kekeliruan logika (fallacy) dalam perdebatan dan putusan hukum.", "Menyusun pendapat hukum (legal opinion) yang logis dan terstruktur."]],
  [/sosiologi hukum/i, ["Menjelaskan hubungan hukum dan masyarakat serta teori sosiologi hukum klasik dan modern.", "Menganalisis efektivitas hukum, budaya hukum, dan kesadaran hukum masyarakat.", "Melakukan pengamatan lapangan sederhana tentang bekerjanya hukum di masyarakat."]],
  [/pengantar ilmu hukum/i, ["Menjelaskan pengertian, sumber, penggolongan, dan sistem hukum Indonesia.", "Membedakan hukum publik dan privat serta cabang-cabang ilmu hukum.", "Menjelaskan penemuan hukum dan interpretasi peraturan perundang-undangan."]],
  [/profesi advokat/i, ["Memetakan jalur profesi advokat: pendidikan khusus, magang, ujian, dan sumpah advokat.", "Menjelaskan kode etik advokat dan organisasi advokat di Indonesia.", "Berlatih dasar advokasi: wawancara klien, legal opinion, dan penyusunan berkas."]],
  [/kantor hukum/i, ["Menjelaskan model bisnis dan manajemen kantor hukum/firma hukum.", "Mengelola klien, berkas perkara, dan keuangan kantor hukum secara profesional.", "Menyusun rencana pendirian kantor hukum yang patuh regulasi dan etika."]],
  // Umum lintas prodi
  [/metodologi penelitian|metode penelitian/i, ["Merumuskan masalah, tujuan, dan kerangka teori penelitian sesuai bidang {prodi}.", "Memilih desain penelitian kuantitatif/kualitatif, populasi-sampel, dan instrumen pengumpulan data.", "Menganalisis data dan menulis laporan penelitian dengan etika serta sitasi yang benar."]],
  [/seminar/i, ["Mengulas literatur dan isu mutakhir bidang {prodi} dari jurnal ilmiah bereputasi.", "Mempresentasikan makalah dan mempertahankan argumen secara ilmiah di depan audiens.", "Memberikan telaah kritis dan masukan konstruktif atas presentasi sejawat."]],
];

const NAMA_PRODI = { 1: "Teknik Informatika", 2: "Manajemen Bisnis", 3: "Akuntansi", 4: "Psikologi", 5: "Hukum" };

// Capaian khusus mata kuliah praktik/akhir; dicek sebelum aturan kata kunci.
function capaianKhusus(nama, prodi) {
  const n = nama.toLowerCase();
  if (n.includes("kkn") || n.includes("kuliah kerja nyata")) return [
    "Mengidentifikasi masalah dan potensi desa/komunitas dampingan melalui observasi dan musyawarah warga.",
    `Merancang dan melaksanakan program kerja pengabdian yang menerapkan keilmuan ${prodi} dan bermanfaat nyata bagi masyarakat.`,
    "Bekerja dalam tim lintas disiplin, berkomunikasi dengan perangkat desa dan warga, serta mengelola anggaran program secara transparan.",
    "Menyusun laporan KKN dan mempresentasikan hasil serta rekomendasi keberlanjutan program.",
  ];
  if (n.includes("magang") || n.includes("praktik kerja")) return [
    `Menerapkan teori ${prodi} dalam pekerjaan nyata di instansi/perusahaan tempat magang di bawah bimbingan mentor.`,
    "Mengamati dan menganalisis proses kerja, budaya organisasi, dan standar profesional di tempat magang.",
    "Menyelesaikan tugas/proyek yang diberikan dengan tenggat dan mutu yang disepakati.",
    "Menyusun laporan magang yang merefleksikan capaian, kendala, dan rencana pengembangan diri.",
  ];
  if (n.includes("skripsi") || n.includes("tugas akhir")) return [
    `Merumuskan masalah penelitian ${prodi} yang orisinal, relevan, dan dapat diteliti dengan data yang terjangkau.`,
    "Menyusun tinjauan pustaka kritis dan kerangka teori dari jurnal serta sumber ilmiah mutakhir.",
    "Mengumpulkan dan menganalisis data dengan metode yang tepat, jujur, dan dapat dipertanggungjawabkan.",
    "Menulis skripsi/tugas akhir sesuai kaidah ilmiah dan mempertahankannya dalam ujian sidang.",
  ];
  if (n.includes("seminar proposal")) return [
    "Menyusun proposal penelitian: latar belakang, rumusan masalah, tinjauan pustaka, dan metode.",
    "Mempresentasikan proposal dan menanggapi masukan penguji untuk menyempurnakan rancangan penelitian.",
    "Menyusun jadwal dan rencana pengumpulan data penelitian yang realistis dan etis.",
  ];
  if (n.includes("seminar hasil")) return [
    "Mempresentasikan hasil penelitian beserta analisis dan keterbatasannya secara runtut.",
    "Menjawab pertanyaan dan kritik penguji dengan argumentasi berbasis data.",
    "Menyempurnakan naskah akhir berdasarkan masukan seminar sebelum ujian sidang.",
  ];
  if (n.includes("ujian komprehensif")) return [
    `Menguasai konsep inti seluruh mata kuliah wajib ${prodi} secara terpadu, bukan hafalan per mata kuliah.`,
    "Menganalisis kasus komprehensif lintas mata kuliah dan merumuskan solusi yang argumentatif.",
    "Menunjukkan kesiapan akademik dan profesional sebagai sarjana di bidangnya.",
  ];
  if (n.includes("publikasi & portofolio")) return [
    "Menulis artikel ilmiah populer/ilmiah dari hasil tugas akhir untuk diterbitkan.",
    "Menyusun portofolio proyek dan profil profesional daring yang meyakinkan perekrut.",
    "Menjelaskan etika publikasi, plagiarisme, dan hak cipta karya ilmiah.",
  ];
  return null;
}

// capaianMatkul(nama, prodiId?) -> 3-4 poin capaian pembelajaran mata kuliah.
export function capaianMatkul(nama, prodiId) {
  const prodi = NAMA_PRODI[prodiId] || "bidang keilmuan program studi";
  const khusus = capaianKhusus(nama, prodi);
  if (khusus) return khusus;
  for (const [pola, poin] of ATURAN_CPMK) {
    if (pola.test(nama)) return poin.map((p) => p.replaceAll("{nama}", nama).replaceAll("{prodi}", prodi));
  }
  const inti = nama.replace(/^(pengantar|dasar-dasar|dasar)\s+/i, "").replace(/\s+(dasar|lanjut|terapan)$/i, "");
  return [
    `Menjelaskan konsep, ruang lingkup, dan teori utama ${inti} beserta istilah kunci yang dipakai para ahli di bidang ini.`,
    `Menganalisis persoalan nyata yang berkaitan dengan ${inti} menggunakan kerangka teori dan data yang relevan.`,
    `Menerapkan prinsip ${inti} dalam studi kasus dan tugas terstruktur bidang ${prodi}, lalu mempresentasikan hasilnya secara argumentatif.`,
  ];
}

// CPMK siap pakai: {prodiId: {namaMatkul: [poin capaian, ...]}}
export const CPMK = Object.fromEntries(
  Object.keys(KURIKULUM).map((id) => [
    id,
    Object.fromEntries(matkulSemua(id).map((m) => [m.nama, capaianMatkul(m.nama, Number(id))])),
  ])
);
