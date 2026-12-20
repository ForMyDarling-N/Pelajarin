import { KURIKULUM, JADWAL, CPMK, capaianMatkul, totalSksProdi, sksSemester, matkulSemua } from "./kurikulum.js";

// Kurikulum 8 semester, capaian per mata kuliah, dan helper SKS ada di kurikulum.js;
// diekspor ulang dari sini agar import lama dari './data.js' tetap bekerja.
export { KURIKULUM, JADWAL, CPMK, capaianMatkul, totalSksProdi, sksSemester, matkulSemua };

export const PRODI = [
  {
    id: 1, nama: "Teknik Informatika", kode: "TI", warna: "#147d6f",
    deskripsi: "Algoritma, rekayasa perangkat lunak, dan kecerdasan artifisial.",
    prospek: "Software Architect · AI Engineer · Lead Developer",
    kompetensi: {
      profil: "Lulusan Teknik Informatika Pelajarin XI adalah sarjana komputer yang mampu merancang, membangun, menguji, dan memelihara perangkat lunak serta sistem cerdas secara profesional, dari aplikasi web dan mobile sampai layanan berbasis data dan kecerdasan buatan, dengan memperhatikan keamanan, kualitas, dan kebutuhan pengguna.",
      capaian: [
        "Merancang algoritma dan struktur data yang efisien serta menganalisis kompleksitasnya untuk persoalan komputasi nyata.",
        "Membangun aplikasi web dan mobile full-stack dengan basis data relasional/NoSQL dan REST API yang aman.",
        "Menerapkan rekayasa perangkat lunak modern: analisis kebutuhan, pemodelan UML, Git, pengujian otomatis, dan CI/CD.",
        "Mengelola infrastruktur jaringan, sistem operasi, dan komputasi awan untuk menjalankan layanan yang andal dan skalabel.",
        "Membangun model pembelajaran mesin dan analitik data besar, lalu men-deploy-nya sebagai layanan prediksi.",
        "Menerapkan keamanan informasi dan kriptografi serta melakukan pengujian keamanan secara etis dan legal.",
        "Merancang antarmuka yang kegunaannya teruji dan aksesibel bagi beragam pengguna.",
        "Mengelola proyek teknologi informasi dari ruang lingkup, jadwal, anggaran, sampai risiko dan penutupan proyek.",
        "Melakukan penelitian atau pengembangan tugas akhir secara mandiri dan mempresentasikannya secara ilmiah.",
        "Berkomunikasi teknis dalam Bahasa Indonesia dan Inggris serta beretika profesi dan sadar hukum siber.",
      ],
      bidang: ["Rekayasa Perangkat Lunak", "Kecerdasan Buatan & Data Science", "Pengembangan Web & Mobile", "Keamanan Siber", "Komputasi Awan & DevOps", "Internet of Things", "Sistem Informasi", "Kewirausahaan Teknologi (startup)"],
    },
  },
  {
    id: 2, nama: "Manajemen Bisnis", kode: "MB", warna: "#c75146",
    deskripsi: "Strategi pemasaran digital, risiko pasar, dan operasi bisnis.",
    prospek: "COO · Strategy Consultant · Venture Builder",
    kompetensi: {
      profil: "Lulusan Manajemen Bisnis Pelajarin XI adalah manajer dan wirausahawan yang mampu membaca pasar, merumuskan strategi, dan mengelola pemasaran, operasi, keuangan, serta sumber daya manusia perusahaan maupun usaha rintisan, termasuk memanfaatkan kanal digital dan data untuk mengambil keputusan.",
      capaian: [
        "Menganalisis lingkungan bisnis dan pasar (SWOT, PESTEL, Porter) lalu merumuskan strategi perusahaan yang memberi keunggulan bersaing.",
        "Merancang strategi pemasaran dan pemasaran digital berbasis riset pasar, perilaku konsumen, dan analitik kampanye.",
        "Mengelola keuangan bisnis: investasi, struktur modal, arus kas, dan penilaian kelayakan usaha.",
        "Mengelola operasi dan rantai pasok serta menerapkan pengendalian kualitas dan produktivitas.",
        "Mengelola sumber daya manusia dari rekrutmen, pelatihan, penilaian kinerja, sampai hubungan industrial.",
        "Memimpin tim, bernegosiasi, dan mengelola perubahan organisasi secara etis.",
        "Membangun dan menjalankan usaha rintisan/UMKM, termasuk toko daring dan model bisnis digital.",
        "Mengelola risiko bisnis dan menerapkan tata kelola perusahaan serta tanggung jawab sosial.",
        "Melakukan riset bisnis dan menyusun rekomendasi manajerial yang didukung data.",
        "Berkomunikasi bisnis secara persuasif, lisan dan tulisan, termasuk dalam konteks bisnis internasional.",
      ],
      bidang: ["Pemasaran Digital & Branding", "Manajemen Strategik", "Kewirausahaan & UMKM", "Manajemen Operasi & Rantai Pasok", "Keuangan Bisnis", "Manajemen SDM", "Bisnis Internasional", "Konsultansi Manajemen"],
    },
  },
  {
    id: 3, nama: "Akuntansi", kode: "AK", warna: "#2e7d4f",
    deskripsi: "Audit digital, perpajakan, dan pelaporan keuangan.",
    prospek: "Auditor · Forensic Accountant · Tax Specialist",
    kompetensi: {
      profil: "Lulusan Akuntansi Pelajarin XI adalah akuntan profesional yang mampu menyusun dan menganalisis laporan keuangan sesuai standar, mengaudit dengan pendekatan berbasis risiko dan teknologi, menangani perpajakan, serta memberi informasi keuangan yang andal untuk keputusan manajemen, investor, dan regulator.",
      capaian: [
        "Menyusun laporan keuangan perusahaan dagang, jasa, manufaktur, sektor publik, dan entitas syariah sesuai SAK/IFRS dan SAP.",
        "Menghitung harga pokok, menyusun anggaran, dan menggunakan informasi akuntansi manajemen untuk keputusan bisnis.",
        "Menghitung, menyetor, dan melaporkan pajak (PPh, PPN, pajak daerah) serta melakukan perencanaan pajak yang legal.",
        "Melaksanakan audit laporan keuangan dan audit internal berbasis risiko, termasuk audit berbantuan teknologi dan analitik data.",
        "Menganalisis laporan keuangan untuk menilai kesehatan perusahaan dan memberi rekomendasi investasi/kredit.",
        "Merancang sistem informasi akuntansi dan pengendalian internal berbasis COSO untuk mencegah kecurangan.",
        "Melakukan akuntansi forensik dan investigasi kecurangan yang hasilnya dapat dipertanggungjawabkan secara hukum.",
        "Menggunakan aplikasi akuntansi dan spreadsheet secara mahir untuk pencatatan sampai pelaporan.",
        "Menjelaskan teori akuntansi, pasar modal, dan pelaporan keberlanjutan (ESG).",
        "Beretika profesi akuntan dan siap menempuh sertifikasi profesi (CA, CPA, brevet pajak).",
      ],
      bidang: ["Audit Eksternal & Internal", "Perpajakan", "Akuntansi Keuangan & Pelaporan", "Akuntansi Manajemen & Penganggaran", "Akuntansi Forensik", "Akuntansi Sektor Publik", "Akuntansi Syariah", "Analisis Keuangan & Pasar Modal"],
    },
  },
  {
    id: 4, nama: "Psikologi", kode: "PS", warna: "#6d5ba8",
    deskripsi: "Kognisi manusia, psikometri, dinamika sosial, dan konseling.",
    prospek: "HR Director · Clinical Assessor · Behavioral Analyst",
    kompetensi: {
      profil: "Lulusan Psikologi Pelajarin XI adalah sarjana psikologi yang memahami perilaku dan proses mental manusia, mampu melakukan asesmen dan intervensi psikologis dasar secara etis, serta menerapkan psikologi di bidang industri-organisasi, pendidikan, klinis, dan komunitas di bawah supervisi sesuai kewenangan sarjana.",
      capaian: [
        "Menjelaskan teori dan temuan psikologi umum, perkembangan, sosial, kepribadian, kognitif, dan abnormal secara terpadu.",
        "Merancang dan melaksanakan penelitian psikologi kuantitatif, kualitatif, dan eksperimen dengan etika penelitian.",
        "Menyusun dan menilai alat ukur psikologis berdasarkan reliabilitas, validitas, dan norma (psikometri).",
        "Melakukan observasi, wawancara, dan asesmen psikologis lalu menyusun laporan hasil pemeriksaan.",
        "Melakukan konseling dan intervensi psikologis dasar serta psikoedukasi sesuai kewenangan dan kode etik.",
        "Menerapkan psikologi industri-organisasi: seleksi, pelatihan, penilaian kinerja, dan pengembangan organisasi.",
        "Menerapkan psikologi pendidikan dan perkembangan untuk pendampingan anak, remaja, dan peserta didik.",
        "Merancang program psikologi komunitas, kesehatan, dan dukungan psikososial bencana.",
        "Menganalisis perilaku manusia dalam konteks budaya Indonesia dan lingkungan digital.",
        "Menjelaskan batas kewenangan sarjana psikologi, jalur profesi psikolog, dan kewajiban rujukan.",
      ],
      bidang: ["Psikologi Industri & Organisasi (HR)", "Psikologi Klinis", "Psikologi Pendidikan", "Psikologi Perkembangan Anak & Keluarga", "Psikologi Komunitas & Kesehatan", "Psikometri & Asesmen", "Konseling", "Riset Perilaku & Psikologi Konsumen"],
    },
  },
  {
    id: 5, nama: "Hukum", kode: "HK", warna: "#b47a1e",
    deskripsi: "Hukum perdata, regulasi siber, penyusunan draf, dan arbitrase.",
    prospek: "Legal Counsel · Litigator · Compliance Officer",
    kompetensi: {
      profil: "Lulusan Hukum Pelajarin XI adalah sarjana hukum yang menguasai hukum perdata, pidana, tata negara, dan administrasi, mampu menyusun dokumen dan pendapat hukum, beracara dan menyelesaikan sengketa, serta memberi nasihat kepatuhan bagi perusahaan, instansi, dan masyarakat, termasuk di bidang hukum bisnis dan siber yang berkembang cepat.",
      capaian: [
        "Menjelaskan sistem hukum Indonesia dan menganalisis persoalan hukum perdata, pidana, tata negara, dan administrasi negara.",
        "Menyusun kontrak, pendapat hukum (legal opinion), dan dokumen korporasi yang benar dan melindungi kepentingan klien.",
        "Menyiapkan berkas dan beracara dalam hukum acara perdata, pidana, dan tata usaha negara, termasuk peradilan semu.",
        "Menyelesaikan sengketa melalui negosiasi, mediasi, dan arbitrase di luar pengadilan.",
        "Memberi nasihat hukum bisnis: perusahaan, ketenagakerjaan, perbankan, pasar modal, HKI, dan perlindungan konsumen.",
        "Menganalisis isu hukum siber, perlindungan data pribadi, dan teknologi informasi.",
        "Melakukan penelitian hukum normatif dan empiris serta menyusun skripsi yang argumentatif.",
        "Merancang peraturan perundang-undangan dan naskah akademik yang harmonis dengan hierarki peraturan.",
        "Memberikan bantuan hukum dan advokasi bagi masyarakat, terutama yang tidak mampu.",
        "Beretika profesi hukum dan siap menempuh jalur profesi advokat, hakim, jaksa, notaris, atau legal perusahaan.",
      ],
      bidang: ["Hukum Perdata & Kontrak", "Hukum Pidana", "Hukum Tata Negara & Administrasi", "Hukum Bisnis & Perusahaan", "Hukum Siber & Data Pribadi", "Litigasi & Arbitrase", "Hukum Agraria & Lingkungan", "Bantuan Hukum & Advokasi"],
    },
  },
];
