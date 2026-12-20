// Referensi terkurasi per mata kuliah: buku acuan spesifik (judul/penulis/tahun/link langsung)
// + video YouTube spesifik (judul/channel/link). Semua link diverifikasi hidup
// (buku: curl -I -L 200; video: YouTube oEmbed 200) pada 2026-12-20.
// Semester 3-8 (155 matkul) ditambahkan 2026-12-20: buku via Open Library Search API
// (link works langsung, diverifikasi 200), video via pencarian YouTube + oEmbed 200.
export const REFERENSI={
 "Akuntansi Dasar": {
  "buku": {
   "judul": "Accounting Principles",
   "link": "https://openlibrary.org/works/OL37883107W",
   "penulis": "Jerry J. Weygandt, Donald E. Kieso, Paul D. Kimmel",
   "tahun": 2016
  },
  "video": {
   "channel": "William Basri",
   "judul": "Belajar Akuntansi Dengan Mudah - Pedoman Dasar Belajar Akuntansi",
   "link": "https://www.youtube.com/watch?v=jQ2vOo_lPdA"
  }
 },
 "Algoritma & Struktur Data": {
  "buku": {
   "judul": "Introduction to Algorithms",
   "link": "https://openlibrary.org/works/OL4781294W",
   "penulis": "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
   "tahun": 1990
  },
  "video": {
   "channel": "freeCodeCamp.org",
   "judul": "Data Structures Easy to Advanced Course - Full Tutorial from a Google Engineer",
   "link": "https://www.youtube.com/watch?v=RBSGKlAvoiM"
  }
 },
 "Arsitektur Komputer": {
  "buku": {
   "judul": "Computer Organization and Architecture",
   "link": "https://openlibrary.org/works/OL1865015W",
   "penulis": "William Stallings",
   "tahun": 1987
  },
  "video": {
   "channel": "Muhammad Ikhwan",
   "judul": "Cara Kerja Komputer dari Dalam | Arsitektur & Organisasi Komputer (Lengkap & Mudah Dipahami)",
   "link": "https://www.youtube.com/watch?v=_MVo0pjzrvM"
  }
 },
 "Bahasa Inggris Teknis": {
  "buku": {
   "judul": "Technical English",
   "link": "https://openlibrary.org/works/OL17455303W",
   "penulis": "David Bonamy",
   "tahun": 2011
  },
  "video": {
   "channel": "Learn English with LangAdvance",
   "judul": "Technical English for Engineers: Essential Work Vocabulary",
   "link": "https://www.youtube.com/watch?v=WE-Pmuplrys"
  }
 },
 "Basis Data": {
  "buku": {
   "judul": "Database System Concepts",
   "link": "https://openlibrary.org/works/OL21198749W",
   "penulis": "Abraham Silberschatz, Henry F. Korth, S. Sudarshan",
   "tahun": 2019
  },
  "video": {
   "channel": "Programmer Zaman Now",
   "judul": "Tutorial MySQL Database (Bahasa Indonesia)",
   "link": "https://www.youtube.com/watch?v=xYBclb-sYQ4"
  }
 },
 "Bisnis Internasional": {
  "buku": {
   "judul": "International Business",
   "link": "https://openlibrary.org/works/OL27678963W",
   "penulis": "Charles W. L. Hill",
   "tahun": 2022
  },
  "video": {
   "channel": "UNRIKA TV",
   "judul": "PDD-UKTPT|Bidang Pengajaran|Serdos 2026|Denny Ammari Ramadhan,S.E., M.B.A-Universitas Riau Kepulauan",
   "link": "https://www.youtube.com/watch?v=Jii0aIdqFtE"
  }
 },
 "Dasar Pemrograman": {
  "buku": {
   "judul": "Python Crash Course, 2nd Edition",
   "link": "https://openlibrary.org/works/OL20155144W",
   "penulis": "Eric Matthes",
   "tahun": 2019
  },
  "video": {
   "channel": "Dea Afrizal",
   "judul": "Belajar Dasar Pemrograman Menggunakan Python Mulai Dari Nol",
   "link": "https://www.youtube.com/watch?v=poZtdyC24P4"
  }
 },
 "Ekonomi Mikro": {
  "buku": {
   "judul": "Principles of Microeconomics",
   "link": "https://openlibrary.org/works/OL43103864W",
   "penulis": "N. Gregory Mankiw",
   "tahun": 2015
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "ESPA 4221-4321 PENGANTAR EKONOMI MIKRO - Elastisitas Permintaan dan Penawaran",
   "link": "https://www.youtube.com/watch?v=c4zKm-F94fc"
  }
 },
 "Jaringan Komputer": {
  "buku": {
   "judul": "Computer Networking: A Top-Down Approach",
   "link": "https://openlibrary.org/works/OL45032796W",
   "penulis": "James Kurose, Keith Ross",
   "tahun": 2025
  },
  "video": {
   "channel": "Sekolah Santa Patricia Kota Tangerang",
   "judul": "Tutorial Membuat Jaringan Komputer Sederhana",
   "link": "https://www.youtube.com/watch?v=k8mwNcNLl0E"
  }
 },
 "Keuangan Bisnis": {
  "buku": {
   "judul": "Fundamentals of Corporate Finance",
   "link": "https://openlibrary.org/works/OL37761598W",
   "penulis": "Stephen A. Ross, Randolph Westerfield, Bradford D. Jordan",
   "tahun": 2024
  },
  "video": {
   "channel": "Facultive",
   "judul": "Jurus Keuangan buat Investasi - Penganggaran Modal Akuntansi",
   "link": "https://www.youtube.com/watch?v=JqBE3CW5pNs"
  }
 },
 "Komunikasi Bisnis": {
  "buku": {
   "judul": "Business Communication Today",
   "link": "https://openlibrary.org/works/OL20092635W",
   "penulis": "Courtland Bovee, John Thill",
   "tahun": 2005
  },
  "video": {
   "channel": "Universitas Katolik Indonesia Atma Jaya",
   "judul": "Kuliah Umum Komunikasi Bisnis - Tips dan Trik Wawancara",
   "link": "https://www.youtube.com/watch?v=JtApal6947U"
  }
 },
 "Manajemen Pemasaran": {
  "buku": {
   "judul": "Marketing Management",
   "link": "https://openlibrary.org/works/OL17371073W",
   "penulis": "Philip Kotler, Kevin Lane Keller",
   "tahun": 2016
  },
  "video": {
   "channel": "Berri Brilliant Albar",
   "judul": "Manajemen Pemasaran I - Membangun Hubungan dengan Konsumen (Bahan Ajar 5)",
   "link": "https://www.youtube.com/watch?v=-K_-c5IL7z0"
  }
 },
 "Manajemen SDM": {
  "buku": {
   "judul": "Human Resource Management",
   "link": "https://openlibrary.org/works/OL15711892W",
   "penulis": "Gary Dessler",
   "tahun": 2005
  },
  "video": {
   "channel": "Asep Dadan S. SE. M.M",
   "judul": "MANAJEMEN SUMBER DAYA MANUSIA (MSDM) I KULIAH #1",
   "link": "https://www.youtube.com/watch?v=cj9pxOeOa44"
  }
 },
 "Manajemen Umum": {
  "buku": {
   "judul": "Management",
   "link": "https://openlibrary.org/works/OL21447814W",
   "penulis": "Stephen P. Robbins, Mary Coulter",
   "tahun": 2007
  },
  "video": {
   "channel": "RUANG MARISNA",
   "judul": "Kuliah Pengantar Manajemen Paling Gampang Dipahami (Eps. 1) | RUANG MARISNA",
   "link": "https://www.youtube.com/watch?v=hElIF-zIaoM"
  }
 },
 "Matematika Bisnis": {
  "buku": {
   "judul": "Mathematics for Business and Economics",
   "link": "https://openlibrary.org/works/OL10246672W",
   "penulis": "J.K. Sharma",
   "tahun": 2002
  },
  "video": {
   "channel": "DAILY DEDI",
   "judul": "MATEMATIKA EKONOMI PERTEMUAN KE 2",
   "link": "https://www.youtube.com/watch?v=1uiBMp3_L-I"
  }
 },
 "Matematika Diskrit": {
  "buku": {
   "judul": "Discrete Mathematics and Its Applications",
   "link": "https://openlibrary.org/works/OL26529158W",
   "penulis": "Kenneth Rosen",
   "tahun": 2011
  },
  "video": {
   "channel": "Mai Channel 83",
   "judul": "pengantar matematika diskrit, mengapa belajar matematika diskrit ?",
   "link": "https://www.youtube.com/watch?v=wZNfEbJ2SvA"
  }
 },
 "Pemrograman Berorientasi Objek": {
  "buku": {
   "judul": "Head First Java",
   "link": "https://openlibrary.org/works/OL27068106W",
   "penulis": "Kathy Sierra, Bert Bates",
   "tahun": 2005
  },
  "video": {
   "channel": "Kelas Terbuka",
   "judul": "Belajar Java [OOP] - 03 - Pengenalan Class dan Object",
   "link": "https://www.youtube.com/watch?v=aQRemTq6Two"
  }
 },
 "Pemrograman Web Dasar": {
  "buku": {
   "judul": "Learning Web Design: A Beginner's Guide to HTML, CSS, JavaScript, and Web Graphics",
   "link": "https://openlibrary.org/works/OL19542629W",
   "penulis": "Jennifer Robbins",
   "tahun": 2018
  },
  "video": {
   "channel": "WPU",
   "judul": "Membuat GALERI FOTO + LIGHTBOX dengan HTML & CSS3 (Bagian 1)",
   "link": "https://www.youtube.com/watch?v=AKMdpMtIYyg"
  }
 },
 "Pengantar Bisnis": {
  "buku": {
   "judul": "Pengantar Bisnis",
   "link": "https://openlibrary.org/works/OL24415441W",
   "penulis": "Sadono Sukirno, Wan Sabri Husin, Danny Indrianto, Kurniawan Saefullah",
   "tahun": 2017
  },
  "video": {
   "channel": "Andrianus Pattimau",
   "judul": "Modernisasi Badan Hukum di Indonesia: Mengenal PT Perorangan",
   "link": "https://www.youtube.com/watch?v=21IkVDRJoA4"
  }
 },
 "Pengantar Teknologi Informasi": {
  "buku": {
   "judul": "Introduction to Information Technology",
   "link": "https://openlibrary.org/works/OL2670861W",
   "penulis": "Efraim Turban, Rex Kelly Rainer, Richard E. Potter",
   "tahun": 2002
  },
  "video": {
   "channel": "Komputasi Statistik",
   "judul": "#1 Pengenalan Sistem Informasi | Pengantar Teknologi Informasi",
   "link": "https://www.youtube.com/watch?v=Cgq4Zy6yi8Y"
  }
 },
 "Perilaku Organisasi": {
  "buku": {
   "judul": "Organizational Behavior, Global Edition",
   "link": "https://openlibrary.org/works/OL34334699W",
   "penulis": "Stephen Robbins, Timothy Judge",
   "tahun": 2016
  },
  "video": {
   "channel": "NUR ROKHMAN [NRM] - STEKOM",
   "judul": "Pert 1 KEW back up || Pengenalan perilaku dan keberagaman dalam organisasi || Perilaku Organisasi",
   "link": "https://www.youtube.com/watch?v=8ZZ-xRlv7Vw"
  }
 },
 "Sistem Digital": {
  "buku": {
   "judul": "Digital Design",
   "link": "https://openlibrary.org/works/OL3281307W",
   "penulis": "M. Morris Mano, Michael Ciletti",
   "tahun": 1984
  },
  "video": {
   "channel": "RnF Channel",
   "judul": "TEKNIK DIGITAL DASAR : Gerbang OR (Part 1)",
   "link": "https://www.youtube.com/watch?v=5pv---6B188"
  }
 },
 "Statistik Bisnis": {
  "buku": {
   "judul": "Statistics for Business and Economics",
   "link": "https://openlibrary.org/works/OL28691657W",
   "penulis": "Jeffrey D. Camm, James J. Cochran, Michael J. Fry, Jeffrey W. Ohlmann, David Ray Anderson",
   "tahun": 2023
  },
  "video": {
   "channel": "Kelas Ekonomiku",
   "judul": "PDD-UKTPT| SERDOS 2025 | Statistik Ekonomi dan Bisnis [MNJ-2107] Pertemuan Ke-2 Distribusi Frekuensi",
   "link": "https://www.youtube.com/watch?v=xQW7WEEcCSA"
  }
 },
 "Statistika & Probabilitas": {
  "buku": {
   "judul": "Probability and Statistics for Engineers and Scientists, Global Edition",
   "link": "https://openlibrary.org/works/OL37563468W",
   "penulis": "Ronald Walpole, Raymond Myers, Sharon Myers, Keying Ye",
   "tahun": 2016
  },
  "video": {
   "channel": "Indonesia Belajar",
   "judul": "Statistika 01 | Pengantar Belajar Statistika Dasar | Belajar Statistika Deskriptif",
   "link": "https://www.youtube.com/watch?v=el7Ezn9PpWU"
  }
 },
 "Akuntansi Biaya": {
  "buku": {
   "judul": "Cost Accounting",
   "link": "https://openlibrary.org/books/OL29060751M",
   "penulis": "Charles T. Horngren, Srikant M. Datar, Madhav V. Rajan",
   "tahun": 2013
  },
  "video": {
   "channel": "GEI CLASS ",
   "judul": "Akuntansi Biaya Pt.1: Pengantar Akuntansi Biaya & COGS - COGM",
   "link": "https://www.youtube.com/watch?v=0kWgbQEYgYk"
  }
 },
 "Akuntansi Keuangan Menengah": {
  "buku": {
   "judul": "Intermediate Accounting",
   "link": "https://openlibrary.org/books/OL53379528M",
   "penulis": "Donald E. Kieso, Jerry J. Weygandt, Terry D. Warfield",
   "tahun": 2024
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "EKMA4210 Akuntansi Keuangan Menengah I - Laporan Posisi Keuangan Khususnya Asset",
   "link": "https://www.youtube.com/watch?v=JFRIGWSzQMY"
  }
 },
 "Akuntansi Manajemen": {
  "buku": {
   "judul": "Managerial Accounting",
   "link": "https://openlibrary.org/books/OL28633784M",
   "penulis": "Ray H. Garrison, Eric Noreen, Peter C. Brewer",
   "tahun": 2017
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "EKMA4314 Akuntansi Manajemen - Gambaran Umum Akuntansi Manajemen",
   "link": "https://www.youtube.com/watch?v=Dtb8zr3yz8k"
  }
 },
 "Bahasa Inggris Bisnis": {
  "buku": {
   "judul": "English for Business Communication",
   "link": "https://openlibrary.org/books/OL28061740M",
   "penulis": "Mable Chan",
   "tahun": 2020
  },
  "video": {
   "channel": "Fauzan Documentary",
   "judul": "English for Business; Penjelasan Singkat dan Ruang Lingkupnya",
   "link": "https://www.youtube.com/watch?v=Q-j7_rMYFGM"
  }
 },
 "Biopsikologi": {
  "buku": {
   "judul": "Biopsychology",
   "link": "https://openlibrary.org/books/OL28874837M",
   "penulis": "John P. J. Pinel, Steven Barnes",
   "tahun": 2017
  },
  "video": {
   "channel": "Kanal Pengetahuan Fakultas Psikologi UGM",
   "judul": "Apa itu Bio Psikologi - Dr. Sri Kusrohmaniah, M.Si.",
   "link": "https://www.youtube.com/watch?v=7dSPixRwSNM"
  }
 },
 "Filsafat Ilmu": {
  "buku": {
   "judul": "Philosophy of Science",
   "link": "https://openlibrary.org/books/OL27708809M",
   "penulis": "Samir Okasha",
   "tahun": 2016
  },
  "video": {
   "channel": "Badrul Munir Chair",
   "judul": "Pengantar Filsafat Ilmu",
   "link": "https://www.youtube.com/watch?v=3PpSjMt-jgs"
  }
 },
 "Manajemen Dasar": {
  "buku": {
   "judul": "Management",
   "link": "https://openlibrary.org/books/OL22514060M",
   "penulis": "Stephen P. Robbins",
   "tahun": 2008
  },
  "video": {
   "channel": "Kuliah Manajemen",
   "judul": "PENGANTAR MANAJEMEN PART #1 - KONSEP DASAR MANAJEMEN || JURUSAN MANAJEMEN - Albert Steinado",
   "link": "https://www.youtube.com/watch?v=xvmw5Mj6q0k"
  }
 },
 "Matematika Ekonomi": {
  "buku": {
   "judul": "Fundamental Methods of Mathematical Economics",
   "link": "https://openlibrary.org/books/OL7294184M",
   "penulis": "Alpha C. Chiang, Kevin Wainwright",
   "tahun": 2004
  },
  "video": {
   "channel": "Ilmu Ekonomi FEB UGM",
   "judul": "KedhapIE – Matematika Ekonomi",
   "link": "https://www.youtube.com/watch?v=OqrZOWYo_Q4"
  }
 },
 "Metode Penelitian Psikologi": {
  "buku": {
   "judul": "Research Methods in Psychology",
   "link": "https://openlibrary.org/books/OL57526071M",
   "penulis": "Beth Morling",
   "tahun": 2025
  },
  "video": {
   "channel": "Kata Analisa",
   "judul": "Metode Penelitian dalam Psikologi",
   "link": "https://www.youtube.com/watch?v=-n6mgH86zCY"
  }
 },
 "Pengantar Akuntansi 1": {
  "buku": {
   "judul": "Fundamentals of Financial Accounting",
   "link": "https://openlibrary.org/books/OL32696880M",
   "penulis": "Fred Phillips, Shana Clor-Proell, Robert Libby, Patricia Libby",
   "tahun": 2021
  },
  "video": {
   "channel": "Sanda Patrisia Komalasari",
   "judul": "Pengantar Akuntansi 1 - Pengantar Akuntansi dan Perusahaan",
   "link": "https://www.youtube.com/watch?v=FYE0ddjPiho"
  }
 },
 "Perpajakan Dasar": {
  "buku": {
   "judul": "Perpajakan",
   "link": "https://openlibrary.org/books/OL9192434M",
   "penulis": "Mardiasmo",
   "tahun": 2001
  },
  "video": {
   "channel": "Aminatud Dawa",
   "judul": "BAB 1 : PENGANTAR PERPAJAKAN (DASAR DASAR PERPAJAKAN)",
   "link": "https://www.youtube.com/watch?v=bvTl5Y35-bA"
  }
 },
 "Psikologi Kepribadian": {
  "buku": {
   "judul": "Theories of Personality",
   "link": "https://openlibrary.org/books/OL47302644M",
   "penulis": "Jess Feist, Gregory J. Feist, Tomi-Ann Roberts",
   "tahun": 2020
  },
  "video": {
   "channel": "Sulastry Pardede",
   "judul": "Pertemuan 1: Pengantar Psikologi Kepribadian",
   "link": "https://www.youtube.com/watch?v=IIabZyW4al4"
  }
 },
 "Psikologi Kognitif": {
  "buku": {
   "judul": "Cognitive psychology",
   "link": "https://openlibrary.org/books/OL24021546M",
   "penulis": "E. Bruce Goldstein",
   "tahun": 2008
  },
  "video": {
   "channel": "Asina Christina",
   "judul": "Kuliah psikologi kognitif tentang atensi",
   "link": "https://www.youtube.com/watch?v=Am5BNOPA-MQ"
  }
 },
 "Psikologi Pendidikan": {
  "buku": {
   "judul": "Educational Psychology",
   "link": "https://openlibrary.org/books/OL52555650M",
   "penulis": "Anita Woolfolk Hoy, Ellen Usher",
   "tahun": 2022
  },
  "video": {
   "channel": "Fakultas Ilmu Pendidikan UPI",
   "judul": "Psikologi pendidikan (Dr. H. Mamat Supriatna, M.Pd)",
   "link": "https://www.youtube.com/watch?v=gIYp2Oy4Q7E"
  }
 },
 "Psikologi Perkembangan": {
  "buku": {
   "judul": "Life-Span Development",
   "link": "https://openlibrary.org/books/OL40181792M",
   "penulis": "John W. Santrock",
   "tahun": 2023
  },
  "video": {
   "channel": "Psikologi Kita",
   "judul": "Pengertian Psikologi perkembangan | BAB.1 KULIAH PSIKOLOGI PERKEMBANGAN | Abubakar Baraja Psikolog",
   "link": "https://www.youtube.com/watch?v=Es8ugsK5G84"
  }
 },
 "Psikologi Sosial": {
  "buku": {
   "judul": "Social psychology",
   "link": "https://openlibrary.org/books/OL23139134M",
   "penulis": "David G. Myers",
   "tahun": 2008
  },
  "video": {
   "channel": "Garvin Goei, S.Psi., M.Psi., Psikolog",
   "judul": "PENGANTAR PSIKOLOGI SOSIAL [Kelas Psikologi Sosial #1]",
   "link": "https://www.youtube.com/watch?v=-CvDTTW8e94"
  }
 },
 "Psikologi Umum": {
  "buku": {
   "judul": "Psychology",
   "link": "https://openlibrary.org/books/OL23533216M",
   "penulis": "David G. Myers",
   "tahun": 2008
  },
  "video": {
   "channel": "Jeffry Simson Supardi",
   "judul": "Psikologi Umum pert 1. Berkenalan dengan Psikologi",
   "link": "https://www.youtube.com/watch?v=2Yfpei3_GIs"
  }
 },
 "Sejarah & Aliran Psikologi": {
  "buku": {
   "judul": "A History of Modern Psychology",
   "link": "https://openlibrary.org/books/OL9576707M",
   "penulis": "Duane Schultz, Sydney Ellen Schultz",
   "tahun": 2007
  },
  "video": {
   "channel": "Min. Rahh",
   "judul": "Materi Sejarah Aliran Psikologi (Pertemuan 1-7)",
   "link": "https://www.youtube.com/watch?v=eP1eTjWo3Rk"
  }
 },
 "Sistem Informasi Akuntansi": {
  "buku": {
   "judul": "Accounting Information Systems",
   "link": "https://openlibrary.org/books/OL28860021M",
   "penulis": "Marshall B. Romney, Paul J. Steinbart",
   "tahun": 2017
  },
  "video": {
   "channel": "Kuliah Teknokrat",
   "judul": "Memahami Konsep Sistem Informasi Akuntansi",
   "link": "https://www.youtube.com/watch?v=T-yKNZpNzeY"
  }
 },
 "Statistik Dasar": {
  "buku": {
   "judul": "Elementary statistics",
   "link": "https://openlibrary.org/books/OL23144299M",
   "penulis": "Mario F. Triola",
   "tahun": 2010
  },
  "video": {
   "channel": "Duta Data Statistik",
   "judul": "Modul 1 - Konsep Dasar Statistika",
   "link": "https://www.youtube.com/watch?v=MOFBHidodzg"
  }
 },
 "Statistik Ekonomi": {
  "buku": {
   "judul": "Pengantar Statistik Ekonomi dan Bisnis",
   "link": "https://openlibrary.org/books/OL31935233M",
   "penulis": "Noegroho Boedijoewono",
   "tahun": 2016
  },
  "video": {
   "channel": "Kelasnya Gina",
   "judul": "01| Pengantar Statistik Ekonomi dan Bisnis",
   "link": "https://www.youtube.com/watch?v=tp0UUtb_Z3k"
  }
 },
 "Statistik Psikologi Lanjut": {
  "buku": {
   "judul": "Statistical Methods for Psychology",
   "link": "https://openlibrary.org/books/OL7650935M",
   "penulis": "David C. Howell",
   "tahun": 2006
  },
  "video": {
   "channel": "Semesta Psikometrika",
   "judul": "Statistik Inferensial",
   "link": "https://www.youtube.com/watch?v=n6Bb6q3sNkY"
  }
 },
 "Hukum Acara Pidana": {
  "buku": {
   "judul": "Hukum Acara Pidana Indonesia",
   "link": "https://openlibrary.org/works/OL1029843W",
   "penulis": "Andi Hamzah",
   "tahun": 1996
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Topik 13 Hukum Acara Pidana | Pemeriksaan Sidang Acara Singkat",
   "link": "https://www.youtube.com/watch?v=gRy8ADrcyv4"
  }
 },
 "Hukum Adat & Kebudayaan": {
  "buku": {
   "judul": "Pengantar Ilmu Hukum Adat Indonesia",
   "link": "https://books.google.co.id/books?id=AZbSAAAACAAJ",
   "penulis": "Hilman Hadikusuma",
   "tahun": 1992
  },
  "video": {
   "channel": "MoEdu UT",
   "judul": "Perkenalan Tuton Hukum Adat Kelas FSIH4206.311 Universitas Terbuka",
   "link": "https://www.youtube.com/watch?v=q1kiJx8hKBQ"
  }
 },
 "Hukum Administrasi Negara": {
  "buku": {
   "judul": "Hukum Administrasi Negara",
   "link": "https://library.esaunggul.ac.id/katalog/detail/27374",
   "penulis": "Ridwan HR",
   "tahun": 2013
  },
  "video": {
   "channel": "dhani dhanilla",
   "judul": "Pengertian & Ruang Lingkup HAN-Video Pembelajaran Hukum Administrasi Negara",
   "link": "https://www.youtube.com/watch?v=sh53tdjlpPI"
  }
 },
 "Hukum Agraria & Pertanahan": {
  "buku": {
   "judul": "Hukum Agraria Indonesia: Himpunan Peraturan-Peraturan Hukum Tanah",
   "link": "https://inlislite.ipdn.ac.id/opac/detail-opac?id=23289",
   "penulis": "Boedi Harsono",
   "tahun": 2008
  },
  "video": {
   "channel": "Belajar Hukum Bareng",
   "judul": "Hukum Agraria dan Hukum Tanah (Pengertian dan Asas) #hukumagraria #hukumtanah",
   "link": "https://www.youtube.com/watch?v=-dBUULVQtTk"
  }
 },
 "Hukum Dagang & Bisnis": {
  "buku": {
   "judul": "Pengantar Hukum Bisnis: Menata Bisnis Modern di Era Global",
   "link": "https://library.esaunggul.ac.id/detailbuku/index/14392",
   "penulis": "Munir Fuady",
   "tahun": 2005
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Hukum Dagang dan Kepailitan 14 | Perbuatan Melawan Hukum Dalam Hukum Dagang #hukum #kuliah #tutorial",
   "link": "https://www.youtube.com/watch?v=Rm3WN4aMJck"
  }
 },
 "Hukum Internasional Publik": {
  "buku": {
   "judul": "Hukum Internasional: Pengertian, Peranan dan Fungsi dalam Era Dinamika Global",
   "link": "https://library.esaunggul.ac.id/detailbuku/index/6085",
   "penulis": "Boer Mauna",
   "tahun": 2005
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "Hakikat dan Dasar Mengikat Hukum Internasional ~ HKUM4206 Hukum Internasional",
   "link": "https://www.youtube.com/watch?v=5DADGarl3Qg"
  }
 },
 "Hukum Perdata Indonesia": {
  "buku": {
   "judul": "Hukum Perdata Indonesia",
   "link": "https://books.google.co.id/books?id=c_pDDwAAQBAJ&hl=id&source=gbs_navlinks_s",
   "penulis": "P.N.H. Simanjuntak",
   "tahun": 2017
  },
  "video": {
   "channel": "Dr Ari tulung,SH.,LL.M",
   "judul": "Hukum Perdata|Pengertian Hukum Perdata Menurut Para Ahli @draritulungsh.ll.m7971",
   "link": "https://www.youtube.com/watch?v=oqUkn4zMhxE"
  }
 },
 "Hukum Pidana": {
  "buku": {
   "judul": "Asas-asas Hukum Pidana",
   "link": "https://books.google.co.id/books?id=Ei69AAAACAAJ",
   "penulis": "Andi Hamzah",
   "tahun": 2005
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Hukum Pidana 24 | Alasan Pemaaf Dalam Hukum Pidana #kuliah #belajar #universitasterbuka #hukum",
   "link": "https://www.youtube.com/watch?v=C6inEUpaGNE"
  }
 },
 "Hukum Tata Negara": {
  "buku": {
   "judul": "Pengantar Ilmu Hukum Tata Negara",
   "link": "https://openlibrary.org/works/OL2326732W",
   "penulis": "Jimly Asshiddiqie",
   "tahun": 2006
  },
  "video": {
   "channel": "Cakrawala Pengetahuan",
   "judul": "Ep.23 — Siapa Berkuasa, Siapa Berwenang? Jawaban Hukum Tata Negara",
   "link": "https://www.youtube.com/watch?v=h6LsWY5vJrw"
  }
 },
 "Logika & Penalaran Hukum": {
  "buku": {
   "judul": "Logika dan Penalaran Hukum",
   "link": "http://digilib.uinkhas.ac.id/5495/1/FIX%20NASKAH%20LOGIKA%20DAN%20PENALARAN%20HUKUM.pdf",
   "penulis": "Basuki Kurniawan",
   "tahun": 2021
  },
  "video": {
   "channel": "Jabbar Sabil",
   "judul": "Bag 08 Inferensi tak Langsung (al-Qiyas); Kuliah Logika Penalaran Hukum bersama Dr Jabbar Sabil MA",
   "link": "https://www.youtube.com/watch?v=ZPYaqTRm2HA"
  }
 },
 "Pengantar Ilmu Hukum": {
  "buku": {
   "judul": "Pengantar Ilmu Hukum",
   "link": "https://openlibrary.telkomuniversity.ac.id/pustaka/156376/pengantar-ilmu-hukum.html",
   "penulis": "R. Soeroso",
   "tahun": 2017
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Pengantar Ilmu Hukum 01 New | Ruang Lingkup Pengantar Ilmu Hukum (Bag 1) #tutorial #kuliah #belajar",
   "link": "https://www.youtube.com/watch?v=fu36xULlEpI"
  }
 },
 "Sosiologi Hukum": {
  "buku": {
   "judul": "Sosiologi Hukum",
   "link": "https://books.google.co.id/books?id=kcSqEAAAQBAJ&hl=id&source=gbs_navlinks_s",
   "penulis": "Zainuddin Ali",
   "tahun": 2023
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Sosiologi Hukum 24 || Hukum dan Perubahan Sosial",
   "link": "https://www.youtube.com/watch?v=1pYyNJD5mWo"
  }
 },
 "Sistem Operasi": {
  "buku": {
   "judul": "Operating System Concepts Essentials",
   "link": "https://openlibrary.org/works/OL21092275W",
   "penulis": "Abraham Silberschatz, Greg Gagne, Peter B. Galvin",
   "tahun": 2010
  },
  "video": {
   "channel": "Doddy Ferdiansyah",
   "judul": "Mahasiswa WAJIB Paham Ini Sebelum Ngambil Mata Kuliah Sistem Operasi",
   "link": "https://www.youtube.com/watch?v=XO6yP5PXjQA"
  }
 },
 "Pemrograman Web Lanjut": {
  "buku": {
   "judul": "Isomorphic JavaScript Web Development: Universal JavaScript with React and Node",
   "link": "https://openlibrary.org/works/OL19543229W",
   "penulis": "Tomas Alabes, Konstantin Tarkus",
   "tahun": 2017
  },
  "video": {
   "channel": "ProgramMu",
   "judul": "Pemrograman Web Framework 3 Ganjil 2026",
   "link": "https://www.youtube.com/watch?v=mZjgDWpXhAY"
  }
 },
 "Basis Data Lanjut": {
  "buku": {
   "judul": "Fundamentals of database systems",
   "link": "https://openlibrary.org/works/OL3947220W",
   "penulis": "Ramez Elmasri, Shamkant B. Navathe",
   "tahun": 1989
  },
  "video": {
   "channel": "Suryo Atmojo",
   "judul": "KULON (KULiah ONline) - Basis Data Lanjut - Transaction",
   "link": "https://www.youtube.com/watch?v=wnl5sZqooag"
  }
 },
 "Analisis & Perancangan Sistem Informasi": {
  "buku": {
   "judul": "Analysis and design of information systems",
   "link": "https://openlibrary.org/works/OL2744141W",
   "penulis": "James A. Senn",
   "tahun": 1984
  },
  "video": {
   "channel": "Kuliah Teknokrat",
   "judul": "Analisis dan Perancangan Sistem Informasi - Analisis dan Desain",
   "link": "https://www.youtube.com/watch?v=nqN0PgXbGPA"
  }
 },
 "Teori Bahasa & Automata": {
  "buku": {
   "judul": "Introduction to automata theory, languages, and computation",
   "link": "https://openlibrary.org/works/OL6816375W",
   "penulis": "John E. Hopcroft, Jeffrey D. Ullman, Rajeev Motwani",
   "tahun": 1979
  },
  "video": {
   "channel": "bakuliah",
   "judul": "CATATAN KULIAH DARING: TEORI BAHASA DAN OTOMATA - DETERMINISTIC FINITE AUTOMATA",
   "link": "https://www.youtube.com/watch?v=_RmL8MRwzlg"
  }
 },
 "Interaksi Manusia & Komputer": {
  "buku": {
   "judul": "Interaction Design: Beyond Human-Computer Interaction",
   "link": "https://openlibrary.org/works/OL20062916W",
   "penulis": "Helen Sharp, Jennifer Preece, Yvonne Rogers",
   "tahun": 2019
  },
  "video": {
   "channel": "Resika Arthana",
   "judul": "Kuliah Interaksi Manusia dan Komputer Pertemuan 1",
   "link": "https://www.youtube.com/watch?v=6gsrutr5Zds"
  }
 },
 "Rekayasa Perangkat Lunak": {
  "buku": {
   "judul": "Software engineering",
   "link": "https://openlibrary.org/works/OL2960016W",
   "penulis": "Ian Sommerville",
   "tahun": 1982
  },
  "video": {
   "channel": "Millati Izzatillah",
   "judul": "Software Requirements Specification SRS dalam mata kuliah Rekayasa Perangkat Lunak",
   "link": "https://www.youtube.com/watch?v=o6tkshYk68k"
  }
 },
 "Kecerdasan Buatan": {
  "buku": {
   "judul": "Artificial Intelligence",
   "link": "https://openlibrary.org/works/OL2896994W",
   "penulis": "Stuart J. Russell, Peter Norvig",
   "tahun": 1994
  },
  "video": {
   "channel": "Kuliah Informatika",
   "judul": "Mengenal Artificial Intelligence (Kecerdasan Buatan) - Kuliah AI #01",
   "link": "https://www.youtube.com/watch?v=UYp32dGr5X8"
  }
 },
 "Keamanan Informasi & Kriptografi": {
  "buku": {
   "judul": "Cryptography and Network Security",
   "link": "https://openlibrary.org/works/OL21381347W",
   "penulis": "William Stallings",
   "tahun": 2002
  },
  "video": {
   "channel": "Maimun HasanhghgathsvfgVxgwuzhsgksjshsikskdg",
   "judul": "Kriptografi PGP - Kuliah Keamanan Informasi",
   "link": "https://www.youtube.com/watch?v=v848MXH7t9g"
  }
 },
 "Pemrograman Mobile": {
  "buku": {
   "judul": "Android Application Development in 24 Hours, Sams Teach Yourself",
   "link": "https://openlibrary.org/works/OL20847963W",
   "penulis": "Carmen Delessio, Lauren Darcey, Shane Conder",
   "tahun": 2015
  },
  "video": {
   "channel": "Riris Novitasari",
   "judul": "Presentasi Aplikasi Android - Smart Selfie App - Mata Kuliah Pemrograman Mobile II",
   "link": "https://www.youtube.com/watch?v=3QQZK9MuDOQ"
  }
 },
 "Komputasi Awan": {
  "buku": {
   "judul": "Cloud Computing",
   "link": "https://openlibrary.org/works/OL26331120W",
   "penulis": "Thomas Erl, Ricardo Puttini, Zaigham Mahmood",
   "tahun": 2013
  },
  "video": {
   "channel": "STEKOM - Toni Wijanarko Adi Putra, M.Kom. - TWAP",
   "judul": "Mengenal Komputasi Awan (Cloud Computing), Kuliah online Komputer di Universitas STEKOM Semarang.",
   "link": "https://www.youtube.com/watch?v=42BfjpCq0DE"
  }
 },
 "Grafika Komputer": {
  "buku": {
   "judul": "Computer graphics",
   "link": "https://openlibrary.org/works/OL18299837W",
   "penulis": "James D. Foley, Andries van Dam, Steven K. Feiner, John F. Hughes",
   "tahun": 1995
  },
  "video": {
   "channel": "pojok_ilmu",
   "judul": "Pengenalan Grafika Komputer | Mata kuliah Grafika Komputer - Pertemuan.1",
   "link": "https://www.youtube.com/watch?v=5u5DcBNXZ0Q"
  }
 },
 "Pembelajaran Mesin": {
  "buku": {
   "judul": "Machine learning",
   "link": "https://openlibrary.org/works/OL18297859W",
   "penulis": "John Robert Anderson, Ryszard Stanislaw Michalski, Jaime G. Carbonell, Tom M. Mitchell, Ryszard S. Michalski, J. G. Carbonell",
   "tahun": 1982
  },
  "video": {
   "channel": "Herlawati",
   "judul": "Bab 4 Pengenalan Pembelajaran Mesin (Machine Learning)",
   "link": "https://www.youtube.com/watch?v=YMWTA5eCOu8"
  }
 },
 "Data Mining & Big Data": {
  "buku": {
   "judul": "Data Mining: Concepts and Techniques",
   "link": "https://openlibrary.org/works/OL37449721W",
   "penulis": "Jiawei Han, Micheline Kamber",
   "tahun": 2011
  },
  "video": {
   "channel": "Ezra Putranda",
   "judul": "Kuliah Big Data Pertemuan 12: Data Mining - Analisis Regresi 1",
   "link": "https://www.youtube.com/watch?v=sZ-Ny8JFISE"
  }
 },
 "Sistem Terdistribusi": {
  "buku": {
   "judul": "Distributed Systems. Principles and Paradigms",
   "link": "https://openlibrary.org/works/OL29403952W",
   "penulis": "Andrew S Tanenbaum and Maarten van Steen",
   "tahun": 2008
  },
  "video": {
   "channel": "I Gede Andika",
   "judul": "Kuliah Sistem Terdistribusi: Pengantar",
   "link": "https://www.youtube.com/watch?v=p9uB-21o-JY"
  }
 },
 "Pengujian & Penjaminan Kualitas Perangkat Lunak": {
  "buku": {
   "judul": "Software Testing and Quality Assurance",
   "link": "https://openlibrary.org/works/OL21442947W",
   "penulis": "Kshirasagar Naik, Priyadarshi Tripathy",
   "tahun": 2008
  },
  "video": {
   "channel": "Asyik Berinformatika",
   "judul": "Kualitas dan Pengujian Perangkat Lunak: Software Metrics",
   "link": "https://www.youtube.com/watch?v=frJx3vsEnXg"
  }
 },
 "Manajemen Proyek TI": {
  "buku": {
   "judul": "Information Technology Project Management",
   "link": "https://openlibrary.org/works/OL5769975W",
   "penulis": "Kathy Schwalbe",
   "tahun": 1999
  },
  "video": {
   "channel": "Yus Jayusman",
   "judul": "Manajemen Proyek  Teknologi Informasi",
   "link": "https://www.youtube.com/watch?v=Qis2peqFRBg"
  }
 },
 "Internet of Things": {
  "buku": {
   "judul": "Internet of Things",
   "link": "https://openlibrary.org/works/OL20782811W",
   "penulis": "Arshdeep Bahga, Vijay Madisetti",
   "tahun": 2014
  },
  "video": {
   "channel": "Himprote FT UNNES",
   "judul": "KULIAH UMUM: INTERNET OF THINGS (IoT)",
   "link": "https://www.youtube.com/watch?v=IWGWwrR5bls"
  }
 },
 "Metodologi Penelitian TI": {
  "buku": {
   "judul": "Information systems research methods, epistemology, and applications",
   "link": "https://openlibrary.org/works/OL18721484W",
   "penulis": "Latif Al-Hakim",
   "tahun": 2009
  },
  "video": {
   "channel": "Amin Siddik Rangkuti",
   "judul": "Video (UTS) Metodologi Penelitian Teknologi Informasi",
   "link": "https://www.youtube.com/watch?v=mSOOUeq5LJc"
  }
 },
 "Etika Profesi & Hukum Siber": {
  "buku": {
   "judul": "Ethics in Information Technology",
   "link": "https://openlibrary.org/works/OL4867091W",
   "penulis": "George Reynolds",
   "tahun": 2002
  },
  "video": {
   "channel": "Samuel K",
   "judul": "Tugas Akhir Etika Profesi Teknologi Informasi dan Komunikasi - Illegal Contents dalam Ruang Siber",
   "link": "https://www.youtube.com/watch?v=zWSwvlEDe-4"
  }
 },
 "Kewirausahaan Teknologi": {
  "buku": {
   "judul": "Entrepreneurship and the creation of small firms",
   "link": "https://openlibrary.org/works/OL16692626W",
   "penulis": "Carin Holmquist, Johan Wiklund",
   "tahun": 2010
  },
  "video": {
   "channel": "Innovative Academy",
   "judul": "(Sesi 1) Kuliah Kewirausahaan Sosial: Membangun Ekosistem Startup",
   "link": "https://www.youtube.com/watch?v=9DaQIKyfM4Q"
  }
 },
 "Pengolahan Citra Digital": {
  "buku": {
   "judul": "Digital image processing",
   "link": "https://openlibrary.org/works/OL4106742W",
   "penulis": "Rafael C. Gonzalez, Richard E. Woods",
   "tahun": 1977
  },
  "video": {
   "channel": "dabrianhaidar",
   "judul": "KULIAH TEKNIK PENGOLAHAN CITRA :  PENGOLAHAN CITRA DIGITAL DAN APLIKASINYA",
   "link": "https://www.youtube.com/watch?v=ZY-zHg5QESg"
  }
 },
 "Pemrosesan Bahasa Alami": {
  "buku": {
   "judul": "Speech and Language Processing An Introduction to Natural Language Processing, Computational Linguistics, and Speech Recognition",
   "link": "https://openlibrary.org/works/OL20100889W",
   "penulis": "Daniel Jurafsky",
   "tahun": 2008
  },
  "video": {
   "channel": "GuruVirtual.ID",
   "judul": "Machine Learning #17 - Natural Language Processing (Pemrosesan Bahasa Alami)",
   "link": "https://www.youtube.com/watch?v=lnenwmP00K8"
  }
 },
 "Blockchain & Teknologi Terdesentralisasi": {
  "buku": {
   "judul": "Decentralized Applications: Harnessing Bitcoin's Blockchain Technology",
   "link": "https://openlibrary.org/works/OL19546625W",
   "penulis": "Siraj Raval",
   "tahun": 2016
  },
  "video": {
   "channel": "Deni Adha Akbari",
   "judul": "Materi Kuliah Bab 2: Teknologi Blockchain di bidang Keuangan - Ekonomi Digital",
   "link": "https://www.youtube.com/watch?v=wmsYngPyaYg"
  }
 },
 "Kuliah Kerja Nyata (KKN)": {
  "buku": {
   "judul": "The Cambridge Handbook of Service Learning and Community Engagement",
   "link": "https://openlibrary.org/works/OL20941110W",
   "penulis": "Corey Dolgon, Tania D. Mitchell, Timothy K. Eatman",
   "tahun": 2017
  },
  "video": {
   "channel": "UNISKA Online Courses",
   "judul": "Pembekalan Kuliah Kerja Nyata (KKN) Mahasiswa UNISKA Tahun 2020",
   "link": "https://www.youtube.com/watch?v=1LOr6b44vfg"
  }
 },
 "Magang / Praktik Kerja Lapangan": {
  "buku": {
   "judul": "The Internship Bible, 2004 Edition (Career Guides)",
   "link": "https://openlibrary.org/works/OL8037718W",
   "penulis": "Princeton Review",
   "tahun": 2004
  },
  "video": {
   "channel": "Christian Wiradendi",
   "judul": "Tips and Trick Membuat Laporan PKL (Praktik Kerja Lapangan) / Magang",
   "link": "https://www.youtube.com/watch?v=DpBNR_8r-bo"
  }
 },
 "Seminar Proposal Tugas Akhir": {
  "buku": {
   "judul": "How to Write a Research Proposal",
   "link": "https://openlibrary.org/works/OL26621858W",
   "penulis": "S. Zahir",
   "tahun": 2021
  },
  "video": {
   "channel": "Ditt",
   "judul": "PRESENTASI PROPOSAL TUGAS AKHIR - Seminar Proposal",
   "link": "https://www.youtube.com/watch?v=Li13iNGmB-M"
  }
 },
 "DevOps & Otomasi Deployment": {
  "buku": {
   "judul": "The DevOps handbook",
   "link": "https://openlibrary.org/works/OL19730495W",
   "penulis": "Gene Kim",
   "tahun": 2016
  },
  "video": {
   "channel": "DevOps & Cloud with Aryya",
   "judul": "DevOps Tutorial Auto Deploy Aplikasi dengan Gitlab CI, Jenkins, dan Docker | #DeveloperHarusCoba",
   "link": "https://www.youtube.com/watch?v=T1Y-tr081EE"
  }
 },
 "Tata Kelola TI": {
  "buku": {
   "judul": "It Governance Based on Cobit 4. 0",
   "link": "https://openlibrary.org/works/OL28242110W",
   "penulis": "Koen Brand, Harry Boonen",
   "tahun": 2007
  },
  "video": {
   "channel": "Aflathun Channel",
   "judul": "ANALISIS TATA KELOLA TEKNOLOGI INFORMASI SMARTCLASS UMP BERDASARKAN FRAMEWORK COBIT 2019",
   "link": "https://www.youtube.com/watch?v=j79TVyuq1H8"
  }
 },
 "Pengujian Keamanan & Ethical Hacking": {
  "buku": {
   "judul": "The Ethical Hacking Bible : A Practical Step-By-Step Guide & Exam Preparation for Cyber Security, Ethical Hacking, & Penetration Testing",
   "link": "https://openlibrary.org/works/OL26022813W",
   "penulis": "B Charles Henry",
   "tahun": 2017
  },
  "video": {
   "channel": "freeCodeCamp.org",
   "judul": "Full Ethical Hacking Course - Network Penetration Testing for Beginners (2019)",
   "link": "https://www.youtube.com/watch?v=3Kq1MIfTWCE"
  }
 },
 "Skripsi / Tugas Akhir": {
  "buku": {
   "judul": "Concise Guide to Writing a Thesis or Dissertation",
   "link": "https://openlibrary.org/works/OL25748866W",
   "penulis": "Halyna M. Kornuta, Ron W. Germaine",
   "tahun": 2019
  },
  "video": {
   "channel": "Kang Hayat",
   "judul": "CARA MENULIS ARTIKEL ILMIAH DARI TUGAS AKHIR | SKRIPSI, TESIS, DISERTASI",
   "link": "https://www.youtube.com/watch?v=dX3dtnDkrj4"
  }
 },
 "Seminar Hasil Penelitian": {
  "buku": {
   "judul": "Presenting research findings",
   "link": "https://openlibrary.org/works/OL12064519W",
   "penulis": "Darren Newbury",
   "tahun": 1996
  },
  "video": {
   "channel": "SALAM CERDAS",
   "judul": "CARA PRESENTASI SEMINAR HASIL | PEJUANG SKRIPSI",
   "link": "https://www.youtube.com/watch?v=HCWx4-cvgx4"
  }
 },
 "Ujian Komprehensif TI": {
  "buku": {
   "judul": "Invitation to Computer Science",
   "link": "https://openlibrary.org/works/OL1926026W",
   "penulis": "G. Michael Schneider, Judith L. Gersting",
   "tahun": 1995
  },
  "video": {
   "channel": "informatika FT UNIMA",
   "judul": "Ujian Komprehensif Sarjana Prodi Teknik Informatika FT UNIM",
   "link": "https://www.youtube.com/watch?v=57au1xbNfYk"
  }
 },
 "Publikasi & Portofolio Profesional": {
  "buku": {
   "judul": "Fundamentals of Academic Publishing",
   "link": "https://openlibrary.org/works/OL30766442W",
   "penulis": "Resti Tito Villarino",
   "tahun": 2021
  },
  "video": {
   "channel": "International Journal Labs",
   "judul": "Mengapa Mahasiswa Wajib Publikasi Jurnal Ilmiah!",
   "link": "https://www.youtube.com/watch?v=6xCe4Yfpzr8"
  }
 },
 "Ekonomi Makro": {
  "buku": {
   "judul": "Macroeconomics",
   "link": "https://openlibrary.org/works/OL26727088W",
   "penulis": "N. Gregory Mankiw",
   "tahun": 1999
  },
  "video": {
   "channel": "Ferry Irwandi",
   "judul": "KELAS KULIAH : MAKRO EKONOMI DAN MODEL BISNIS",
   "link": "https://www.youtube.com/watch?v=hErTL9lLeq8"
  }
 },
 "Manajemen Operasi": {
  "buku": {
   "judul": "Operations management",
   "link": "https://openlibrary.org/works/OL1887971W",
   "penulis": "Jay H. Heizer, Jay Heizer, Barry Render",
   "tahun": 1999
  },
  "video": {
   "channel": "Lulu Nike",
   "judul": "CONTOH SOAL PRODUKTIVITAS MANAJEMEN OPERASI | KULIAH MANAJEMEN OPERASI",
   "link": "https://www.youtube.com/watch?v=kuZZ9Ukn1FA"
  }
 },
 "Pemasaran Digital": {
  "buku": {
   "judul": "Digital Marketing",
   "link": "https://openlibrary.org/works/OL20732757W",
   "penulis": "Dave Chaffey, Fiona Ellis-Chadwick",
   "tahun": 2012
  },
  "video": {
   "channel": "Mariska Legia",
   "judul": "Kuliah Online Manajemen Pemasaran: Digital Marketing (Part 1)",
   "link": "https://www.youtube.com/watch?v=_bvpunWsqEk"
  }
 },
 "Manajemen Keuangan Lanjut": {
  "buku": {
   "judul": "Brealey & Myers on Corporate Finance",
   "link": "https://openlibrary.org/works/OL15092848W",
   "penulis": "Richard A. Brealey",
   "tahun": 2002
  },
  "video": {
   "channel": "ThinkAccountingRR",
   "judul": "TOPIK 1 : MATERI CA MANAJEMEN KEUANGAN LANJUTAN - PENGANGGARAN MODAL LANJUTAN",
   "link": "https://www.youtube.com/watch?v=iyiJ2pxHqa4"
  }
 },
 "Hukum Bisnis": {
  "buku": {
   "judul": "Indonesian business law",
   "link": "https://openlibrary.org/works/OL1029093W",
   "penulis": "Sudargo Gautama",
   "tahun": 1995
  },
  "video": {
   "channel": "Bernard Simamora | Hukum Praktis",
   "judul": "Pengantar Ilmu Hukum 81 | Pengantar Hukum Bisnis #belajar #kuliah #hukum #ilmuhukum #bisnis #tutor",
   "link": "https://www.youtube.com/watch?v=KIx5BxVswoE"
  }
 },
 "Sistem Informasi Manajemen": {
  "buku": {
   "judul": "Essentials of management information systems",
   "link": "https://openlibrary.org/works/OL58234W",
   "penulis": "Kenneth C. Laudon, Jane P. Laudon, Jane Price Laudon, Jane Laudon",
   "tahun": 1995
  },
  "video": {
   "channel": "Suryani Staal",
   "judul": "Sistem Informasi Manajemen (SIM) - Bahasan Kuliah Pertemuan Pertama",
   "link": "https://www.youtube.com/watch?v=1_E6UYL2rrY"
  }
 },
 "Riset Pemasaran": {
  "buku": {
   "judul": "Marketing research",
   "link": "https://openlibrary.org/works/OL1959085W",
   "penulis": "Naresh K. Malhotra",
   "tahun": 1993
  },
  "video": {
   "channel": "Titah Yudhistira",
   "judul": "Kuliah Online Pengantar Riset Pemasaran Part 1",
   "link": "https://www.youtube.com/watch?v=1vVCxR4T73o"
  }
 },
 "Manajemen Rantai Pasok": {
  "buku": {
   "judul": "Supply chain management",
   "link": "https://openlibrary.org/works/OL11630665W",
   "penulis": "Sunil Chopra, Peter Meindl",
   "tahun": 2000
  },
  "video": {
   "channel": "Achmad Tarmizi Channel",
   "judul": "PERTEMUAN KE 11 MATA KULIAH MANAJEMEN OPERASIONAL (MANAJEMEN RANTAI PASOK / SUPPLY CHAIN MANAGEMENT)",
   "link": "https://www.youtube.com/watch?v=fbspzWKBj7s"
  }
 },
 "Kewirausahaan & Inovasi Bisnis": {
  "buku": {
   "judul": "Technology Entrepreneurship: Taking Innovation to the Marketplace",
   "link": "https://openlibrary.org/works/OL20102064W",
   "penulis": "Thomas N. Duening, Robert A. Hisrich, Michael A. Lechter",
   "tahun": 2014
  },
  "video": {
   "channel": "Fakultas Ekonomi dan Bisnis Universitas Terbuka",
   "judul": "I-LECTURING Prodi Kewirausahaan | Mata Kuliah Pengantar Bisnis & Kewirausahaan di Era Digital",
   "link": "https://www.youtube.com/watch?v=uUkMDiMJ99U"
  }
 },
 "Manajemen Risiko Bisnis": {
  "buku": {
   "judul": "COSO enterprise risk management",
   "link": "https://openlibrary.org/works/OL16317800W",
   "penulis": "Robert R. Moeller",
   "tahun": 2007
  },
  "video": {
   "channel": "Deddy Nurdin",
   "judul": "MANAJEMEN RISIKO : Kuliah 1 Definisi Manajemen Risiko",
   "link": "https://www.youtube.com/watch?v=Pyy82pJqPjQ"
  }
 },
 "Etika Bisnis & Tanggung Jawab Sosial": {
  "buku": {
   "judul": "Business ethics and corporate social responsibility",
   "link": "https://openlibrary.org/works/OL3890426W",
   "penulis": "Jose Mario B. Maximiano",
   "tahun": 2007
  },
  "video": {
   "channel": "Hanif Tsaqif",
   "judul": "Tugas Etika Bisnis . Tanggung Jawab Sosial Perusahaan  (CSR)",
   "link": "https://www.youtube.com/watch?v=HDQhOR9NAT8"
  }
 },
 "Analisis Laporan Keuangan": {
  "buku": {
   "judul": "Financial statement analysis",
   "link": "https://openlibrary.org/works/OL27057756W",
   "penulis": "John J. Wild, K. R. Subramanyam, Robert F. Halsey, John Wild, Robert Halsey",
   "tahun": 2001
  },
  "video": {
   "channel": "Vinko S. Pekerti",
   "judul": "[Kuliah Online] Manajemen Keuangan #2: Analisis Kinerja Perusahaan / Analisis Laporan Keuangan",
   "link": "https://www.youtube.com/watch?v=zVmKBwq8g5s"
  }
 },
 "Manajemen Strategik": {
  "buku": {
   "judul": "Strategic management concepts and cases",
   "link": "https://openlibrary.org/works/OL16126906W",
   "penulis": "Fred R. David",
   "tahun": 2013
  },
  "video": {
   "channel": "Edin Corner",
   "judul": "Kuliah Manajemen Strategik : IMPLEMENTASI STRATEGI",
   "link": "https://www.youtube.com/watch?v=AabPmaMngE0"
  }
 },
 "Perilaku Konsumen": {
  "buku": {
   "judul": "Consumer behavior",
   "link": "https://openlibrary.org/works/OL1906373W",
   "penulis": "Michael R. Solomon",
   "tahun": 1992
  },
  "video": {
   "channel": "FEBI SUKA Mengabdi",
   "judul": "Persepsi Konsumen - Teori dan Implementasinya (Kuliah Perilaku Konsumen)",
   "link": "https://www.youtube.com/watch?v=lzl7gLjvWp4"
  }
 },
 "E-Commerce & Bisnis Digital": {
  "buku": {
   "judul": "Ecommerce Business Technology Society",
   "link": "https://openlibrary.org/works/OL17418132W",
   "penulis": "Kenneth C. Laudon",
   "tahun": 2012
  },
  "video": {
   "channel": "Annisa Ramadhanti",
   "judul": "UAS mata kuliah Dasar-dasar e-commerce, Program studi S1 Bisnis Digital Universitas Ngudi Waluyo",
   "link": "https://www.youtube.com/watch?v=NSY7zKhNWss"
  }
 },
 "Manajemen Kualitas & Produktivitas": {
  "buku": {
   "judul": "Total Quality Management",
   "link": "https://openlibrary.org/works/OL21694886W",
   "penulis": "Sunil Luthra, Dixit Garg, Ashish Aggarwal, Sachin K. Mangla",
   "tahun": 2020
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "EKMA4265 Manajemen Kualitas - Total Quality Management",
   "link": "https://www.youtube.com/watch?v=f9P4856h4Sk"
  }
 },
 "Kepemimpinan & Negosiasi Bisnis": {
  "buku": {
   "judul": "Leadership Theory And Practice",
   "link": "https://openlibrary.org/works/OL17406590W",
   "penulis": "Peter G. Northouse",
   "tahun": 2012
  },
  "video": {
   "channel": "N THOUGHTS",
   "judul": "STRATEGI NEGOSIASI BISNIS - PT. PERTAMINA LUBRICANTS - Tugas Mata Kuliah Negosiasi Bisnis",
   "link": "https://www.youtube.com/watch?v=wNVBIw2GNcQ"
  }
 },
 "Ekonomi Manajerial": {
  "buku": {
   "judul": "Managerial Economics: Theory, Applications, and Cases",
   "link": "https://openlibrary.org/works/OL19363117W",
   "penulis": "W. Bruce Allen, Neil A. Doherty, Keith Weigelt",
   "tahun": 2002
  },
  "video": {
   "channel": "Daspar",
   "judul": "KULIAH MANAJEMEN EKONOMI MANAJERIAL",
   "link": "https://www.youtube.com/watch?v=bFZ_cf-FFxY"
  }
 },
 "Metodologi Penelitian Bisnis": {
  "buku": {
   "judul": "Business Research Methods. Boris Blumberg, Donald R. Cooper and Pamela S. Schindler",
   "link": "https://openlibrary.org/works/OL34959382W",
   "penulis": "Boris Blumberg",
   "tahun": 2011
  },
  "video": {
   "channel": "Al Ngongo",
   "judul": "Presentasi proposal untuk memenuhi tugas akhir mata kuliah Metodologi Penelitian Bisnis.🙏",
   "link": "https://www.youtube.com/watch?v=61F7H973zf0"
  }
 },
 "Studi Kelayakan Bisnis": {
  "buku": {
   "judul": "The Dragons' Den Guide to Assessing Your Business Concept",
   "link": "https://openlibrary.org/works/OL20905343W",
   "penulis": "John Vyge",
   "tahun": 2012
  },
  "video": {
   "channel": "STIE-HENI SUSILOWATI,MM-HEN",
   "judul": "STUDI KELAYAKAN BISNIS, 19.6, Kuliah Online, Pert.5, Aspek Manajemen dan Organisasi Dalam SKB",
   "link": "https://www.youtube.com/watch?v=1QZYTpEKWaQ"
  }
 },
 "Manajemen Proyek": {
  "buku": {
   "judul": "A Guide to the Project Management Body of Knowledge (PMBOK® Guide)",
   "link": "https://openlibrary.org/works/OL102817W",
   "penulis": "Project Management Institute",
   "tahun": 1996
  },
  "video": {
   "channel": "Rizky Bagas",
   "judul": "Pentingnya Mempelajari Pengantar Manajemen Proyek bagi Mahasiswa",
   "link": "https://www.youtube.com/watch?v=YzIzkvVjQsg"
  }
 },
 "Branding & Komunikasi Pemasaran Terpadu": {
  "buku": {
   "judul": "Strategic Brand Management",
   "link": "https://openlibrary.org/works/OL37563189W",
   "penulis": "Kevin Keller, Tony Aperia, Mats Georgson",
   "tahun": 2013
  },
  "video": {
   "channel": "Deni Adha Akbari",
   "judul": "Materi Kuliah. Bab 7: Komunikasi Pemasaran Terpadu - Manajemen Pemasaran",
   "link": "https://www.youtube.com/watch?v=6mriwliXd0k"
  }
 },
 "Manajemen UMKM & Bisnis Keluarga": {
  "buku": {
   "judul": "Small business management",
   "link": "https://openlibrary.org/works/OL20913731W",
   "penulis": "Justin Gooderl Longenecker",
   "tahun": 1998
  },
  "video": {
   "channel": "angeline ",
   "judul": "Observasi Lapangan UMKM KenGrill - Mata kuliah Manajemen Usaha Kecil",
   "link": "https://www.youtube.com/watch?v=vZRr1l18cN4"
  }
 },
 "Aspek Perpajakan Bisnis": {
  "buku": {
   "judul": "Strategic business tax planning",
   "link": "https://openlibrary.org/works/OL5952939W",
   "penulis": "John E. Karayan, Charles W. Swenson",
   "tahun": 2006
  },
  "video": {
   "channel": "giska amanda",
   "judul": "Aspek Perpajakan Pada Perusahaan Jasa Lain | Mata Kuliah Perpajakan Korporasi - Kelompok 1 03SAKE012",
   "link": "https://www.youtube.com/watch?v=FBB4zVHK9w0"
  }
 },
 "Magang Bisnis": {
  "buku": {
   "judul": "Ferguson Career Resource Guide to Internships and Summer Jobs",
   "link": "https://openlibrary.org/works/OL34345668W",
   "penulis": "Carol Turkington",
   "tahun": 2006
  },
  "video": {
   "channel": "Ayo Media Indonesia",
   "judul": "Panduan Magang Yang Baik Untuk Mahasiswa",
   "link": "https://www.youtube.com/watch?v=fmfjkuMFycc"
  }
 },
 "Seminar Proposal Skripsi": {
  "buku": {
   "judul": "Research literacies and writing pedagogies for masters and doctoral writers",
   "link": "https://openlibrary.org/works/OL22320562W",
   "penulis": "Cecile Badenhorst, Cally Guerin",
   "tahun": 2015
  },
  "video": {
   "channel": "Kanda Data",
   "judul": "Tips Persiapan Menghadapi Seminar Proposal (Sempro) Skripsi",
   "link": "https://www.youtube.com/watch?v=eCIPfmVGhiU"
  }
 },
 "Transformasi Digital Bisnis": {
  "buku": {
   "judul": "Building the agile business through digital transformation",
   "link": "https://openlibrary.org/works/OL20054748W",
   "penulis": "Neil Perkin",
   "tahun": 2017
  },
  "video": {
   "channel": "Kampus Gratis ",
   "judul": "Pengantar Bisnis Digital: Transformasi Digital dalam Bisnis (Mata Kuliah: Bisnis Digital, Video 2/5)",
   "link": "https://www.youtube.com/watch?v=GzGVPRa0cyA"
  }
 },
 "Tata Kelola Perusahaan": {
  "buku": {
   "judul": "Principles and Practices of Corporate Governance",
   "link": "https://openlibrary.org/works/OL21955019W",
   "penulis": "Alessandro Minichilli, Fabio Quarato, Luciano Segreto",
   "tahun": 2020
  },
  "video": {
   "channel": "Isman Ciman",
   "judul": "Tata Kelola Perusahaan Good Corporate Governance untuk Keberlanjutan Organisasi",
   "link": "https://www.youtube.com/watch?v=DyDRelDs3Vw"
  }
 },
 "Manajemen Perubahan": {
  "buku": {
   "judul": "Leading Change",
   "link": "https://openlibrary.org/works/OL1932148W",
   "penulis": "John P. Kotter",
   "tahun": 1996
  },
  "video": {
   "channel": "Deni Adha Akbari",
   "judul": "Materi Kuliah Bab 2: Teori Manajemen Perubahan - Manajemen Perubahan dan Pengembangan Organisasi",
   "link": "https://www.youtube.com/watch?v=5mY9PQ_vJ5g"
  }
 },
 "Skripsi": {
  "buku": {
   "judul": "Writing and publishing your thesis, dissertation, and research",
   "link": "https://openlibrary.org/works/OL1924068W",
   "penulis": "P. Paul Heppner, Mary J. Heppner",
   "tahun": 2003
  },
  "video": {
   "channel": "SALAM CERDAS",
   "judul": "CARA MELAWAN MALAS MENGERJAKAN SKRIPSI | TIPS | MOTIVASI KULIAH",
   "link": "https://www.youtube.com/watch?v=2fxr9iDIxHA"
  }
 },
 "Ujian Komprehensif Bisnis": {
  "buku": {
   "judul": "Principles of Management",
   "link": "https://openlibrary.org/works/OL20890521W",
   "penulis": "OpenStax",
   "tahun": 2019
  },
  "video": {
   "channel": "Aulia Puja",
   "judul": "Materi pengayaan untuk persiapan MK Ujian Komprehensif Tertulis – Manajemen Pemasaran",
   "link": "https://www.youtube.com/watch?v=MRK51gF3pOg"
  }
 },
 "Pengembangan Karier & Profesionalisme": {
  "buku": {
   "judul": "New Directions in Career Planning and the Workplace",
   "link": "https://openlibrary.org/works/OL8615658W",
   "penulis": "Jean Kummerow",
   "tahun": 2000
  },
  "video": {
   "channel": "Ilmu Untuk Masyarakat",
   "judul": "Pengembangan Karier: Strategi Hop, Skip, dan Jump di Dunia Kerja",
   "link": "https://www.youtube.com/watch?v=x8aHgPs7cSs"
  }
 },
 "Akuntansi Keuangan Lanjutan": {
  "buku": {
   "judul": "Fundamentals of advanced accounting",
   "link": "https://openlibrary.org/works/OL23868258W",
   "penulis": "HOYLE, Joe Ben Hoyle, Thomas Schaefer, Timothy Doupnik",
   "tahun": 2003
  },
  "video": {
   "channel": "Belajar Accounting",
   "judul": "Akuntansi Keuangan Lanjutan Chapter Kombinasi Bisnis Bagian I: Konsep",
   "link": "https://www.youtube.com/watch?v=9cV9oKldbTo"
  }
 },
 "Perpajakan Lanjut": {
  "buku": {
   "judul": "Perpajakan",
   "link": "https://openlibrary.org/works/OL23772485W",
   "penulis": "Mardiasmo",
   "tahun": 2001
  },
  "video": {
   "channel": "Universitas Terbuka TV",
   "judul": "Pajak Penghasilan (umum) dan Pajak Penghasilan 21 ~ EKSI4206 Perpajakan",
   "link": "https://www.youtube.com/watch?v=5F9RN54cKbo"
  }
 },
 "Auditing 1": {
  "buku": {
   "judul": "Auditing and assurance services",
   "link": "https://openlibrary.org/works/OL12059162W",
   "penulis": "Alvin A. Arens, Randal J. Elder, Mark Beasley",
   "tahun": 2006
  },
  "video": {
   "channel": "Gustani SAS",
   "judul": "Materi Kuliah Auditing - Audit dan Profesi Auditor",
   "link": "https://www.youtube.com/watch?v=9WuppgkUsdg"
  }
 },
 "Manajemen Keuangan": {
  "buku": {
   "judul": "Financial Management Principles and Applications",
   "link": "https://openlibrary.org/works/OL31423368W",
   "penulis": "Sheridan Titman, Arthur J. Keown, John D. Martin",
   "tahun": 2011
  },
  "video": {
   "channel": "Tyler Watts",
   "judul": "Finance Lecture 1: Intro to Financial Management",
   "link": "https://www.youtube.com/watch?v=B4XVb36nls0"
  }
 },
 "Hukum Bisnis & Perusahaan": {
  "buku": {
   "judul": "Aspek hukum dan realitas bisnis perusahaan grup di Indonesia",
   "link": "https://openlibrary.org/works/OL22601965W",
   "penulis": "Sulistiowati",
   "tahun": 2010
  },
  "video": {
   "channel": "cipto subroto",
   "judul": "Hukum Bisnis // Hukum Perusahaan // Universitas Terbuka",
   "link": "https://www.youtube.com/watch?v=C6yXeH_fs3I"
  }
 },
 "Laboratorium Akuntansi Keuangan": {
  "buku": {
   "judul": "Financial Accounting",
   "link": "https://openlibrary.org/works/OL29366568W",
   "penulis": "Walter A. Harrison, Charles T. Horngren, Prentice-Hall, inc., Pearson Education Staff",
   "tahun": 2008
  },
  "video": {
   "channel": "Wulan Al Huda",
   "judul": "LAB / PRAKTIKUM AKUNTANSI KEUANGAN (Modul 1 dan Modul 2)",
   "link": "https://www.youtube.com/watch?v=YIGwc01d_Uw"
  }
 },
 "Auditing 2": {
  "buku": {
   "judul": "ACCA Advanced Audit and Assurance",
   "link": "https://openlibrary.org/works/OL26511574W",
   "penulis": "BPP Learning Media",
   "tahun": 2022
  },
  "video": {
   "channel": "Dilan Nur fadlilah",
   "judul": "Tugas Kelompok Mata Kuliah Auditing 2 (Audit Keuangan Pemerintah) Prodi Akuntansi",
   "link": "https://www.youtube.com/watch?v=iQqzGGppYz0"
  }
 },
 "Akuntansi Sektor Publik": {
  "buku": {
   "judul": "Public Sector Accounting and Auditing in Europe",
   "link": "https://openlibrary.org/works/OL20675842W",
   "penulis": "I. Brusca, E. Caperchione, S. Cohen, F Manes Rossi",
   "tahun": 2015
  },
  "video": {
   "channel": "D-III Akuntansi Politeknik Harapan Bersama",
   "judul": "KULIAH AKUNTANSI: BEDANYA SEKTOR PUBLIK & SEKTOR PRIVAT! OLEH Dr. YENI PRIATNA SARI",
   "link": "https://www.youtube.com/watch?v=v6C7mxOmCcg"
  }
 },
 "Akuntansi Syariah": {
  "buku": {
   "judul": "Organisasi dan akuntansi syari'ah",
   "link": "https://openlibrary.org/works/OL18984038W",
   "penulis": "Iwan Triyuwono",
   "tahun": 2000
  },
  "video": {
   "channel": "Akuntansi UMM",
   "judul": "Kuliah Tamu Akuntansi Syariah",
   "link": "https://www.youtube.com/watch?v=kDrI4HQ8QJM"
  }
 },
 "Penganggaran Perusahaan": {
  "buku": {
   "judul": "Essentials of business budgeting",
   "link": "https://openlibrary.org/works/OL3474328W",
   "penulis": "Robert G. Finney",
   "tahun": 1995
  },
  "video": {
   "channel": "Yuli Novitasari",
   "judul": "Penganggaran Perusahaan- Pertemuan 1 \"Pengantar Penganggaran dan Anggaran\"",
   "link": "https://www.youtube.com/watch?v=UgCqr9gaGGg"
  }
 },
 "Etika Profesi & Tata Kelola Akuntan": {
  "buku": {
   "judul": "Business and Professional Ethics for Directors, Executives, and Accountants",
   "link": "https://openlibrary.org/works/OL3740392W",
   "penulis": "Leonard J. Brooks",
   "tahun": 2003
  },
  "video": {
   "channel": "SINTA_FADILLAH Mahasiswa",
   "judul": "Etika Profesi Akuntan|Mata kuliah Etika Bisnis & Profesi",
   "link": "https://www.youtube.com/watch?v=DPycDjOSrW8"
  }
 },
 "Akuntansi Forensik & Investigatif": {
  "buku": {
   "judul": "Forensic and investigative accounting",
   "link": "https://openlibrary.org/works/OL2612687W",
   "penulis": "D. Larry Crumbley, Lester E. Heitger, G. Stevenson Smith",
   "tahun": 2003
  },
  "video": {
   "channel": "HIMAKSI Trilogi",
   "judul": "Kuliah Umum Audit Eksternal, Akuntansi Forensik dan Audit Investigatif",
   "link": "https://www.youtube.com/watch?v=uaG8DetGg1Y"
  }
 },
 "Audit Internal": {
  "buku": {
   "judul": "Internal Auditing",
   "link": "https://openlibrary.org/works/OL26421915W",
   "penulis": "Kurt F. Reding, Paul J. Sobel, Urton L. Anderson, Michael J. Head, Sridhar Ramamoorti, Mark Salamasick, Cris Riddle",
   "tahun": 2013
  },
  "video": {
   "channel": "Kuliah Akuntansi",
   "judul": "KULIAH ONLINE : PENJELASAN LAPORAN AUDIT INTERNAL",
   "link": "https://www.youtube.com/watch?v=zTihKkBBuMg"
  }
 },
 "Perpajakan Internasional": {
  "buku": {
   "judul": "Basic International Taxation",
   "link": "https://openlibrary.org/works/OL9212882W",
   "penulis": "Roy Rohatgi",
   "tahun": 2001
  },
  "video": {
   "channel": "alya atika",
   "judul": "PERPAJAKAN INTERNASIONAL ( KONSEP TAX AVOIDANCE, NON DISKRIMINASI, PENGHINDARAN PAJAK BERGANDA)",
   "link": "https://www.youtube.com/watch?v=W0TzvDxlmKE"
  }
 },
 "Akuntansi Manajemen Lanjut": {
  "buku": {
   "judul": "Advanced Cost & Management Accountancy",
   "link": "https://openlibrary.org/works/OL11330796M",
   "penulis": "M. Mukherji, R. Roychowdhury",
   "tahun": 1989
  },
  "video": {
   "channel": "IAI IKATAN AKUNTAN INDONESIA",
   "judul": "IAI Future Leaders CA - Akuntansi Manajemen Lanjutan",
   "link": "https://www.youtube.com/watch?v=AY0x9S4fJtM"
  }
 },
 "Teori Akuntansi": {
  "buku": {
   "judul": "Accounting Theory",
   "link": "https://openlibrary.org/works/OL29060881W",
   "penulis": "Jayne M. Godfrey, Allan Hodgson, Scott Holmes",
   "tahun": 2003
  },
  "video": {
   "channel": "sparta ibs",
   "judul": "KULIAH KE 7 TEORI AKUNTANSI BAB 7 ASSET BY SPARTA - BAGIAN 1 , // RABU, 20 OKTOBER 2021",
   "link": "https://www.youtube.com/watch?v=lD_8GHixyhc"
  }
 },
 "Pasar Modal & Investasi": {
  "buku": {
   "judul": "Essentials of Investments",
   "link": "https://openlibrary.org/works/OL33914206W",
   "penulis": "Zvi Bodie, Alex Kane, Alan J. Marcus",
   "tahun": 1997
  },
  "video": {
   "channel": "Vinko S. Pekerti",
   "judul": "[Kuliah Online] Pasar Modal & Investasi #1: Konsep Dasar Investasi & Pasar Modal Indonesia (Part 1)",
   "link": "https://www.youtube.com/watch?v=NIdRoMg-HYY"
  }
 },
 "Metodologi Penelitian Akuntansi": {
  "buku": {
   "judul": "Routledge Companion to Qualitative Accounting Research Methods",
   "link": "https://openlibrary.org/works/OL21294582W",
   "penulis": "Zahirul Hoque, Lee Parker, Mark Covaleski, Kathryn Haynes",
   "tahun": 2017
  },
  "video": {
   "channel": "Universitas Kristen Artha Wacana",
   "judul": "Kuliah Umum Progdi. Akuntansi UKAW: METODOLOGI PENELITIAN AKUNTANSI & BISNIS",
   "link": "https://www.youtube.com/watch?v=eLI-wsUSzLg"
  }
 },
 "Seminar Akuntansi Keuangan": {
  "buku": {
   "judul": "Financial accounting theory",
   "link": "https://openlibrary.org/works/OL8364829W",
   "penulis": "Scott Henderson, Lydia Jane Peirson",
   "tahun": 1983
  },
  "video": {
   "channel": "sarwenda biduri",
   "judul": "Materi Pertemuan 1 Mata Kuliah Seminar Akuntansi Keuangan",
   "link": "https://www.youtube.com/watch?v=EzNvjRAkQEE"
  }
 },
 "Akuntansi Lingkungan & Keberlanjutan": {
  "buku": {
   "judul": "Sustainability Accounting and Reporting",
   "link": "https://openlibrary.org/works/OL21006143W",
   "penulis": "Stefan Schaltegger, Martin Bennett, Roger Burritt",
   "tahun": 2006
  },
  "video": {
   "channel": "UBB TV",
   "judul": "AKUNTANSI HADIR DI RANAH SOSIAL, EKONOMI, DAN LINGKUNGAN ! – Bekisah tentang Akuntansi Keberlanjutan",
   "link": "https://www.youtube.com/watch?v=g0ZG4rfHuwY"
  }
 },
 "Sistem Pengendalian Manajemen": {
  "buku": {
   "judul": "Management control systems",
   "link": "https://openlibrary.org/works/OL2662499W",
   "penulis": "Kenneth A. Merchant, Wim Van der Stede",
   "tahun": 2003
  },
  "video": {
   "channel": "Universitas Sebelas Maret",
   "judul": "Mata Kuliah - Sistem Pengendalian Manajemen - FEB",
   "link": "https://www.youtube.com/watch?v=YO51iAjdM1k"
  }
 },
 "Kewirausahaan": {
  "buku": {
   "judul": "Essentials of Entrepreneurship and Small Business Management",
   "link": "https://openlibrary.org/works/OL1917124W",
   "penulis": "Norman M. Scarborough, Thomas W Zimmerer, Doug Wilson",
   "tahun": 2007
  },
  "video": {
   "channel": "STIE-HENI SUSILOWATI,MM-HEN",
   "judul": "PENGANTAR KEWIRAUSAHAAN, 21.2.1, Kuliah Online, Kuliah Malam, Karakter Wirausaha",
   "link": "https://www.youtube.com/watch?v=73AAphso7sQ"
  }
 },
 "Aplikasi Komputer Akuntansi": {
  "buku": {
   "judul": "Computerized Accounting + Computerized Accounting Software",
   "link": "https://openlibrary.org/works/OL21025774W",
   "penulis": "Dale Klooster, Warren Allen",
   "tahun": 2011
  },
  "video": {
   "channel": "Bunga Vlog",
   "judul": "Mengenal komputer akuntansi aplikasi MYOB pada Perusahaan Jasa. Khusus pemula",
   "link": "https://www.youtube.com/watch?v=2sZJg1ypApw"
  }
 },
 "Magang Akuntansi": {
  "buku": {
   "judul": "Internships",
   "link": "https://openlibrary.org/works/OL77284W",
   "penulis": "Ronald W. Fry",
   "tahun": 1989
  },
  "video": {
   "channel": "NorthStar Academy",
   "judul": "Accounting Internship - How to Get it? Tips for Finance or Commerce Students 2025",
   "link": "https://www.youtube.com/watch?v=rTYhD-Wv8hY"
  }
 },
 "Teknologi Audit & Data Analytics": {
  "buku": {
   "judul": "Handbook of Big Data and Analytics in Accounting and Auditing",
   "link": "https://openlibrary.org/works/OL28025509W",
   "penulis": "Tarek Rana, Jan Svanberg, Peter Ohman, Alan Lowe",
   "tahun": 2023
  },
  "video": {
   "channel": "Edy Susanto",
   "judul": "PERTEMUAN 12 _ TEKNOLOGI AUDIT DAN DATA ANALYTICS UNTUK AUDITOR",
   "link": "https://www.youtube.com/watch?v=NVyc35zq8uc"
  }
 },
 "Tata Kelola & Manajemen Risiko": {
  "buku": {
   "judul": "Risk management and corporate governance",
   "link": "https://openlibrary.org/works/OL15902602W",
   "penulis": "Abolhassan Jalilvand, A. G. Malliaris",
   "tahun": 2011
  },
  "video": {
   "channel": "EduPendent Training",
   "judul": "TATA KELOLA PERUSAHAAN BERBASIS MANAJEMEN RISIKO  !!!!",
   "link": "https://www.youtube.com/watch?v=DW-6Ktzhuiw"
  }
 },
 "Akuntansi Perpajakan Terapan": {
  "buku": {
   "judul": "Tax accounting",
   "link": "https://openlibrary.org/works/OL22937762W",
   "penulis": "Anuschka Bakker, Tjeerd van den Berg, Bart Janssen",
   "tahun": 2015
  },
  "video": {
   "channel": "Tax Center Polibatam",
   "judul": "Kuliah Tamu Akuntansi Perpajakan dan Aspek Internasional",
   "link": "https://www.youtube.com/watch?v=sA3dxZoYNco"
  }
 },
 "Ujian Komprehensif Akuntansi": {
  "buku": {
   "judul": "Auditing & Attestation (Bisk CPA Ready Comprehensive Exam Review)",
   "link": "https://openlibrary.org/works/OL8929450W",
   "penulis": "Nathan M. Bisk",
   "tahun": 2005
  },
  "video": {
   "channel": "SALAM CERDAS",
   "judul": "TIPS PERSIAPAN UJIAN PENDADARAN | UJIAN KOMPREHENSIF",
   "link": "https://www.youtube.com/watch?v=ZodTz9SWlTU"
  }
 },
 "Persiapan Sertifikasi Profesi Akuntansi": {
  "buku": {
   "judul": "Wiley CPA exam review 2008",
   "link": "https://openlibrary.org/works/OL2674495W",
   "penulis": "Ray Whittington, O. Ray Whittington, Patrick R. Delaney",
   "tahun": 2007
  },
  "video": {
   "channel": "Fransiska Sonia Rickiyanto",
   "judul": "Kupas Tuntas 14 Sertifikasi Keuangan & Akuntansi : CA CPA CIAP CTA CCFA & Biayanya (Part 1)",
   "link": "https://www.youtube.com/watch?v=7tuQ75kDaOs"
  }
 },
 "Psikometri & Konstruksi Tes": {
  "buku": {
   "judul": "Psychological testing",
   "link": "https://openlibrary.org/works/OL10648697W",
   "penulis": "Anne Anastasi",
   "tahun": 1954
  },
  "video": {
   "channel": "Nur Haris Ali",
   "judul": "Konstruksi Alat Ukur Psikologi - Kuliah Online 4 UNJANI Yogyakarta",
   "link": "https://www.youtube.com/watch?v=cda3mYidg_4"
  }
 },
 "Psikologi Abnormal": {
  "buku": {
   "judul": "Abnormal psychology",
   "link": "https://openlibrary.org/works/OL2035675W",
   "penulis": "Ronald J. Comer",
   "tahun": 1992
  },
  "video": {
   "channel": "Ayuning Atmasari",
   "judul": "Kuliah Psikologi Abnormal FPSI UTS",
   "link": "https://www.youtube.com/watch?v=8CdGKTorVB4"
  }
 },
 "Psikologi Industri & Organisasi": {
  "buku": {
   "judul": "Industrial/organizational psychology",
   "link": "https://openlibrary.org/works/OL3451921W",
   "penulis": "Frank E. Saal, Patrick A. Knight",
   "tahun": 1988
  },
  "video": {
   "channel": "FAKULTAS PSIKOLOGI UMM",
   "judul": "Kuliah Tamu Psikologi Industri dan Organisasi terapan: Mental health & Healthy Organization",
   "link": "https://www.youtube.com/watch?v=aHLTXCGjH20"
  }
 },
 "Psikologi Klinis Dasar": {
  "buku": {
   "judul": "Introduction to Clinical Psychology",
   "link": "https://openlibrary.org/works/OL21688934W",
   "penulis": "Douglas A. Bernstein, Bethany A. Teachman, Bunmi O. Olatunji, Scott O. Lilienfeld",
   "tahun": 2020
  },
  "video": {
   "channel": "Psikologi UHAMKA",
   "judul": "Kuliah Tamu Psikologi klinis dan Biopsikologi Fakultas Psikologi UHAMKA",
   "link": "https://www.youtube.com/watch?v=7WduAaTceV4"
  }
 },
 "Observasi & Wawancara Psikologis": {
  "buku": {
   "judul": "Clinical Interviewing",
   "link": "https://openlibrary.org/works/OL2633804W",
   "penulis": "John Sommers-Flanagan, Rita Sommers-Flanagan",
   "tahun": 2002
  },
  "video": {
   "channel": "Berliana Adinda Putri",
   "judul": "Video Wawancara Mata Kuliah Psikologi Observasi dan Wawancara",
   "link": "https://www.youtube.com/watch?v=kKBsuMNjdjY"
  }
 },
 "Psikologi Eksperimen": {
  "buku": {
   "judul": "Experimental Psychology Methods of Research",
   "link": "https://openlibrary.org/works/OL7951657W",
   "penulis": "Frank J. McGuigan, F. J. McGuigan",
   "tahun": 1996
  },
  "video": {
   "channel": "Bahauddin UINtul",
   "judul": "Tugas Pertemuan ke-6 Mata Kuliah Psikologi Eksperimen 2026",
   "link": "https://www.youtube.com/watch?v=rSJN4Wx_bW0"
  }
 },
 "Asesmen Psikologi": {
  "buku": {
   "judul": "Psychological testing and assessment",
   "link": "https://openlibrary.org/works/OL1886471W",
   "penulis": "Ronald Jay Cohen, Mark E. Swerdlik, Suzanne M. Phillips",
   "tahun": 1991
  },
  "video": {
   "channel": "Official Mindscript",
   "judul": "Kode Etik dan Asesmen PsikologiII Tes Kepribadian Psikologi II Belajar Psikologi Kepribadian",
   "link": "https://www.youtube.com/watch?v=Zx_X-4_-kPo"
  }
 },
 "Psikologi Konseling Dasar": {
  "buku": {
   "judul": "Counseling and Psychotherapy Theories in Context and Practice",
   "link": "https://openlibrary.org/works/OL16168133W",
   "penulis": "John Sommers-Flanagan, Rita Sommers-Flanagan",
   "tahun": 2004
  },
  "video": {
   "channel": "Laboratorium Psikologi UMM",
   "judul": "Teknik Konseling Dasar | Lab Psikologi UMM",
   "link": "https://www.youtube.com/watch?v=sfHg1_OUHN0"
  }
 },
 "Psikologi Anak & Remaja": {
  "buku": {
   "judul": "Child and adolescent development",
   "link": "https://openlibrary.org/works/OL530530W",
   "penulis": "Kelvin Seifert",
   "tahun": 1987
  },
  "video": {
   "channel": "Untar Jakarta",
   "judul": "Pahami Psikologi Perkembangan Anak dan Remaja",
   "link": "https://www.youtube.com/watch?v=82FP12NgKM4"
  }
 },
 "Psikologi Kesehatan": {
  "buku": {
   "judul": "Handbook of health psychology",
   "link": "https://openlibrary.org/works/OL19854393W",
   "penulis": "Andrew Baum, Tracey A. Revenson, Jerome E. Singer",
   "tahun": 2000
  },
  "video": {
   "channel": "Ratna Yunita Setiyani S",
   "judul": "Kuliah Psikologi Kesehatan Mental",
   "link": "https://www.youtube.com/watch?v=8W8srNXi1l4"
  }
 },
 "Psikologi Positif": {
  "buku": {
   "judul": "Positive psychology in practice",
   "link": "https://openlibrary.org/works/OL18206819W",
   "penulis": "P. Alex Linley, Stephen Joseph",
   "tahun": 2004
  },
  "video": {
   "channel": "Cerita Psikologi",
   "judul": "Pengantar | Pengertian | Ruang Lingkup | Psikologi Positif | Kuliah Psikologi",
   "link": "https://www.youtube.com/watch?v=e6EvXk8ps_M"
  }
 },
 "Kode Etik & Hukum dalam Praktik Psikologi": {
  "buku": {
   "judul": "Decoding the ethics code",
   "link": "https://openlibrary.org/works/OL15522058W",
   "penulis": "Celia B. Fisher",
   "tahun": 2012
  },
  "video": {
   "channel": "Sapa Psikologi",
   "judul": "Kode Etik Psikologi Indonesia #1 Latar Belakang",
   "link": "https://www.youtube.com/watch?v=jVsVK_O8L80"
  }
 },
 "Intervensi Psikologis Dasar": {
  "buku": {
   "judul": "Counseling strategies and interventions",
   "link": "https://openlibrary.org/works/OL1923310W",
   "penulis": "L. Sherilyn Cormier, Sherry Cormier, Harold Hackney, Harold L. Hackney",
   "tahun": 1998
  },
  "video": {
   "channel": "Marta Duwita",
   "judul": "BAB 1-8 DASAR-DASAR INTERVENSI PSIKOLOGI | MARTA DUWITA (1807016082)",
   "link": "https://www.youtube.com/watch?v=znomCQEOJAA"
  }
 },
 "Psikologi Forensik": {
  "buku": {
   "judul": "Introduction to forensic psychology",
   "link": "https://openlibrary.org/works/OL1967392W",
   "penulis": "Curt R. Bartol, Anne M. Bartol",
   "tahun": 2004
  },
  "video": {
   "channel": "CurhatCafe",
   "judul": "KULIAH PSIKOLOGI FORENSIK PART 1",
   "link": "https://www.youtube.com/watch?v=DKo6RaF7jzQ"
  }
 },
 "Psikologi Keluarga & Perkawinan": {
  "buku": {
   "judul": "Introduction to Marriage and Family Therapy",
   "link": "https://openlibrary.org/works/OL25078388W",
   "penulis": "Lorna L. Hecker, Joseph L. Wetchler",
   "tahun": 2003
  },
  "video": {
   "channel": "rahma alifa",
   "judul": "RIVIEW MATERI MATA KULIAH PSIKOLOGI PERKAWINAN DAN KELUARGA (Rahma Alifa 43040230036)",
   "link": "https://www.youtube.com/watch?v=v8bW7aWKTp0"
  }
 },
 "Psikologi Konsumen & Perilaku Ekonomi": {
  "buku": {
   "judul": "The psychology of consumer behavior",
   "link": "https://openlibrary.org/works/OL4777218W",
   "penulis": "Brian Mullen",
   "tahun": 1990
  },
  "video": {
   "channel": "Seta Wicaksana",
   "judul": "Kelas B Psikologi Konsumen & Perilaku Ekonomi",
   "link": "https://www.youtube.com/watch?v=-ZZqCkE5TMc"
  }
 },
 "Psikologi Komunitas": {
  "buku": {
   "judul": "Critical Community Psychology",
   "link": "https://openlibrary.org/works/OL16326807W",
   "penulis": "Carolyn Kagan, Mark Burton, Paul Duckett, Rebecca Lawthom",
   "tahun": 2011
  },
  "video": {
   "channel": "Charlie Collins",
   "judul": "Lecture 1: Introduction to Community Psychology",
   "link": "https://www.youtube.com/watch?v=QYmS0KYYosI"
  }
 },
 "Psikologi Bencana & Krisis": {
  "buku": {
   "judul": "Integrative Crisis Intervention & Disaster Mental Health",
   "link": "https://openlibrary.org/works/OL12150628M",
   "penulis": "George S., Jr. Everly, Jeffrey T. Mitchell",
   "tahun": 2008
  },
  "video": {
   "channel": "DAM",
   "judul": "Video Intervensi Psikologi Bencana, Universitas Muhammadiyah Kalimantar Timur",
   "link": "https://www.youtube.com/watch?v=gKzEFHnZGvQ"
  }
 },
 "Metodologi Penelitian Kualitatif": {
  "buku": {
   "judul": "Qualitative Inquiry and Research Design",
   "link": "https://openlibrary.org/works/OL2631701W",
   "penulis": "John W. Creswell",
   "tahun": 1997
  },
  "video": {
   "channel": "ulumuna",
   "judul": "Konsep Dasar Penelitian Kualitatif - Kuliah Dasar-dasar Metode Penelitian",
   "link": "https://www.youtube.com/watch?v=6Qg9JdpWqAk"
  }
 },
 "Seminar Psikologi": {
  "buku": {
   "judul": "Introduction to Research Methods in Psychology",
   "link": "https://openlibrary.org/works/OL487046W",
   "penulis": "Dennis Howitt",
   "tahun": 2005
  },
  "video": {
   "channel": "Psikologi Universitas Mulawarman",
   "judul": "Seminar Psikologi \"Kesejahteraan Psikologis & Manajemen Waktu pada Mahasiswa di Masa Pandemi\"",
   "link": "https://www.youtube.com/watch?v=zPeB28N0mtU"
  }
 },
 "Psikologi Digital & Media Sosial": {
  "buku": {
   "judul": "Social Media Psychology",
   "link": "https://openlibrary.org/works/OL36326407W",
   "penulis": "Connor Whiteley",
   "tahun": 2023
  },
  "video": {
   "channel": "Ruang Curhat",
   "judul": "Kenapa Orang Paling Bahagia Justru Menghilang dari Media Sosial? (Psikologi Digital Silence)",
   "link": "https://www.youtube.com/watch?v=lziftz5PLuI"
  }
 },
 "Evaluasi Program Psikologi": {
  "buku": {
   "judul": "Program evaluation",
   "link": "https://openlibrary.org/works/OL3236753W",
   "penulis": "Emil J. Posavac, Raymond G. Carey, Raymond Carey",
   "tahun": 1980
  },
  "video": {
   "channel": "auroraee",
   "judul": "EVALUASI HASIL BELAJAR DAN EVALUASI PROGRAM- KELOMPOK 8 OFF K PSIKOLOGI PEMBELAJARAN KOMPREHENSIF",
   "link": "https://www.youtube.com/watch?v=rYi6s8UBkGQ"
  }
 },
 "Kewirausahaan & Praktik Psikologi Mandiri": {
  "buku": {
   "judul": "Private practice psychology",
   "link": "https://openlibrary.org/works/OL12389667W",
   "penulis": "Richard T. Kasperczyk, Richard Kasperczyk, Ronald Francis",
   "tahun": 2001
  },
  "video": {
   "channel": "Agnia",
   "judul": "Bagaimana Proses Psikolog Untuk Membuka Praktek Mandiri?",
   "link": "https://www.youtube.com/watch?v=I8zp0vPVA2A"
  }
 },
 "Psikologi Lintas Budaya": {
  "buku": {
   "judul": "Cross-Cultural Research Methods in Psychology",
   "link": "https://openlibrary.org/works/OL21227348W",
   "penulis": "David Matsumoto, Fons van de Vijver",
   "tahun": 2010
  },
  "video": {
   "channel": "Nur Haris Ali",
   "judul": "Hubungan Psikologi Lintas Budaya dengan Disiplin Lain - Kuliah Online 2 UNJANI Yogyakarta",
   "link": "https://www.youtube.com/watch?v=DZFqT7qJA5I"
  }
 },
 "Magang Psikologi": {
  "buku": {
   "judul": "Practicum and Internship",
   "link": "https://openlibrary.org/works/OL20347852W",
   "penulis": "Christin M. Jungers, Judith Scott",
   "tahun": 2009
  },
  "video": {
   "channel": "Whispers by Sabika ",
   "judul": "Internship Guide for Psychology Students | My Experience | Clinical Psychology| I/O Psychology",
   "link": "https://www.youtube.com/watch?v=aeSCslPl3qU"
  }
 },
 "Asesmen & Intervensi Komunitas": {
  "buku": {
   "judul": "Essentials of Trauma-Informed Assessment and Intervention in School and Community Settings",
   "link": "https://openlibrary.org/works/OL20155844W",
   "penulis": "Kirby L. Wycoff, Bettina Franzese",
   "tahun": 2019
  },
  "video": {
   "channel": "Dilla Sekar Kinari",
   "judul": "KELOMPOK 6: MANAJEMEN STRES | ASESMEN DAN INTERVENSI KOMUNITAS | PSIKOLOGI UAD",
   "link": "https://www.youtube.com/watch?v=mBi1xxmnlZo"
  }
 },
 "Psikologi Organisasi Lanjut": {
  "buku": {
   "judul": "Advances in organizational psychology",
   "link": "https://openlibrary.org/works/OL18006067W",
   "penulis": "Bernard M. Bass, Pieter J. D. Drenth, Peter Weissenberg",
   "tahun": 1987
  },
  "video": {
   "channel": "Kanal Pengetahuan Fakultas Psikologi UGM",
   "judul": "Sistem Reward [Guest Lecture Series Industrial and Organizational Psychology]",
   "link": "https://www.youtube.com/watch?v=eYrcblh8NZA"
  }
 },
 "Konseling Kelompok": {
  "buku": {
   "judul": "Theory and practice of group counseling",
   "link": "https://openlibrary.org/works/OL21157W",
   "penulis": "Gerald Corey",
   "tahun": 1981
  },
  "video": {
   "channel": "Luk luk Nurul Ahyani",
   "judul": "KONSELING KELOMPOK | MATA KULIAH PRAKTIKUM BK KELOMPOK",
   "link": "https://www.youtube.com/watch?v=A1Z72-wkmWA"
  }
 },
 "Ujian Komprehensif Psikologi": {
  "buku": {
   "judul": "GRE psychology test secrets study guide",
   "link": "https://openlibrary.org/works/OL27297970W",
   "penulis": "Mometrix Media LLC",
   "tahun": 2013
  },
  "video": {
   "channel": "Fakultas Psikologi UIN Raden Fatah Palembang",
   "judul": "UJIAN KOMPREHENSIF TERTULIS PERDANA PADA FAKULTAS PSIKOLOGI UIN RADEN FATAH PALEMBANG",
   "link": "https://www.youtube.com/watch?v=n0KN1StN1zY"
  }
 },
 "Pengantar Profesi Psikologi Terapan": {
  "buku": {
   "judul": "Applied Psychology",
   "link": "https://openlibrary.org/works/OL3647957W",
   "penulis": "Horst Gundlach",
   "tahun": 1998
  },
  "video": {
   "channel": "Universitas Bosowa",
   "judul": "Program Pendidikan Profesi Psikologi, Siap Jadi Psikolog? 🧠🎓",
   "link": "https://www.youtube.com/watch?v=tzJ6Ad2yei0"
  }
 },
 "Hukum Acara Perdata": {
  "buku": {
   "judul": "Hukum acara perdata Indonesia",
   "link": "https://openlibrary.org/works/OL5470490W",
   "penulis": "Sudikno Mertokusumo",
   "tahun": 1977
  },
  "video": {
   "channel": "Universitas Nasional Official",
   "judul": "KULIAH HUKUM ACARA PERDATA Dr. Pri Pambudi Teguh, S H , M H",
   "link": "https://www.youtube.com/watch?v=sK5BlzIyuEQ"
  }
 },
 "Hukum Perikatan & Perjanjian": {
  "buku": {
   "judul": "Hukum perikatan",
   "link": "https://openlibrary.org/works/OL15442132W",
   "penulis": "Ahmadi Miru",
   "tahun": 2008
  },
  "video": {
   "channel": "Chandra Yusuf",
   "judul": "Hukum Perikatan | Episode 1: \"Kesepakatan dalam Perjanjian\" | Chandra Yusuf",
   "link": "https://www.youtube.com/watch?v=jf9KcGDDN3s"
  }
 },
 "Hukum Pidana Khusus": {
  "buku": {
   "judul": "Beberapa masalah penegakan hukum pidana umum & pidana khusus",
   "link": "https://openlibrary.org/works/OL14957229W",
   "penulis": "Moh Hatta",
   "tahun": 2009
  },
  "video": {
   "channel": "K.P.E. Jaya Nusantara Official Video Musik",
   "judul": "Mata Kuliah : Hukum Pidana Khusus -Dosen Pengampu : Dr.Edi Ribut Harwanto, S.H.,M.H.",
   "link": "https://www.youtube.com/watch?v=j8SsvVFE2-o"
  }
 },
 "Hukum Konstitusi & Kelembagaan Negara": {
  "buku": {
   "judul": "Pengantar hukum tata negara Indonesia",
   "link": "https://openlibrary.org/works/OL44693756W",
   "penulis": "Moh Kusnardi, Harmaily Ibrahim",
   "tahun": 1976
  },
  "video": {
   "channel": "Ari Wuisang",
   "judul": "Kuliah 10 Hukum Lembaga Negara Topik tentang Mahkamah Konstitusi (Bagian Pertama)",
   "link": "https://www.youtube.com/watch?v=fdWsvR_Fbl8"
  }
 },
 "Hukum Islam di Indonesia": {
  "buku": {
   "judul": "Peradilan agama dan Kompilasi hukum Islam dalam tata hukum Indonesia",
   "link": "https://openlibrary.org/works/OL22076646W",
   "penulis": "Amir Mu'allim",
   "tahun": 1999
  },
  "video": {
   "channel": "Efendy Barabai",
   "judul": "Motivasi Belajar Kuliah Daring || Kuliah Perdana Hukum Perdata Islam di Indonesia B",
   "link": "https://www.youtube.com/watch?v=IaHSioSq9tA"
  }
 },
 "Filsafat Hukum": {
  "buku": {
   "judul": "Pokok-pokok filsafat hukum",
   "link": "https://openlibrary.org/works/OL2325268W",
   "penulis": "Darji Darmodiharjo",
   "tahun": 1995
  },
  "video": {
   "channel": "Saiful Anam & Partners",
   "judul": "Pengertian Filsafat Hukum - Kuliah Filsafat Hukum",
   "link": "https://www.youtube.com/watch?v=5d3JAYsmKpw"
  }
 },
 "Hukum Perusahaan & Kepailitan": {
  "buku": {
   "judul": "Hukum perusahaan & kepailitan",
   "link": "https://openlibrary.org/works/OL23133019W",
   "penulis": "Zaeni Asyhadie",
   "tahun": 2012
  },
  "video": {
   "channel": "nendenherawaty suleman",
   "judul": "Mata Kuliah Hukum Perusahaan Dan Kepailitan",
   "link": "https://www.youtube.com/watch?v=BsONCWgptzU"
  }
 },
 "Hukum Ketenagakerjaan": {
  "buku": {
   "judul": "Dasar-dasar hukum ketenagakerjaan Indonesia",
   "link": "https://openlibrary.org/works/OL14957440W",
   "penulis": "Abdul Khakim",
   "tahun": 2009
  },
  "video": {
   "channel": "Hukum Naker",
   "judul": "KULIAH 3 - HUKUM KETENAGAKERJAAN",
   "link": "https://www.youtube.com/watch?v=OdhIou7TAgI"
  }
 },
 "Hukum Lingkungan": {
  "buku": {
   "judul": "Penegakan hukum lingkungan Indonesia",
   "link": "https://openlibrary.org/works/OL13844622W",
   "penulis": "Sukanda Husin",
   "tahun": 2009
  },
  "video": {
   "channel": "Indonesian Center for Environmental Law ",
   "judul": "[SERI #3 KULIAH HUKUM LINGKUNGAN 28 TAHUN ICEL]",
   "link": "https://www.youtube.com/watch?v=GMhnGCg-RyA"
  }
 },
 "Hukum Perbankan & Pasar Modal": {
  "buku": {
   "judul": "Asas-asas hukum perbankan Indonesia",
   "link": "https://openlibrary.org/works/OL3223767W",
   "penulis": "Muhammad Djumhana",
   "tahun": 2008
  },
  "video": {
   "channel": "RAW_",
   "judul": "C. Hukum Perbankan dan Pasar Modal",
   "link": "https://www.youtube.com/watch?v=q7WktITA-Sw"
  }
 },
 "Hukum Acara Tata Usaha Negara": {
  "buku": {
   "judul": "Hukum tata usaha negara & hukum acara peradilan tata usaha negara Indonesia",
   "link": "https://openlibrary.org/works/OL16319703W",
   "penulis": "Titik Triwulan Tutik",
   "tahun": 2011
  },
  "video": {
   "channel": "Arimba & Co.",
   "judul": "KULIAH HUKUM ACARA PERADILAN TATA USAHA NEGARA || PERBEDAAN PTUN, PN, PA, DAN MA",
   "link": "https://www.youtube.com/watch?v=oTVtnXO7pTQ"
  }
 },
 "Etika Profesi Hukum": {
  "buku": {
   "judul": "Etika dan penegakan kode etik profesi hukum (advokat)",
   "link": "https://openlibrary.org/works/OL5786417W",
   "penulis": "John Pieris",
   "tahun": 2008
  },
  "video": {
   "channel": "Saiful Anam & Partners",
   "judul": "Pengertian Etika - Kuliah Etika Profesi Hukum",
   "link": "https://www.youtube.com/watch?v=hrO5cHLOQjQ"
  }
 },
 "Hukum Siber & Teknologi Informasi": {
  "buku": {
   "judul": "Cyber Law and Emerging Trends in Information Technology",
   "link": "https://openlibrary.org/works/OL29163225W",
   "penulis": "Yugal Kishore Kharola, Monica Mishra",
   "tahun": 2021
  },
  "video": {
   "channel": "Unibang | Hukum ",
   "judul": "Hukum Teknologi Informasi | Pertemuan 1 | Akbarudin Noor, S.H., M.H",
   "link": "https://www.youtube.com/watch?v=0O_HZ_idUNk"
  }
 },
 "Hukum Hak Kekayaan Intelektual": {
  "buku": {
   "judul": "Kapita selekta hak kekayaan intelektual",
   "link": "https://openlibrary.org/works/OL19133436W",
   "penulis": "Insan Budi Maulana, Ridwan Khairandy",
   "tahun": 2000
  },
  "video": {
   "channel": "Fakultas Hukum UIJ Channel",
   "judul": "Video Tugas Kelompok Mata Kuliah Hukum Hak Kekayaan Intelektual (HKI) Tentang Trademark",
   "link": "https://www.youtube.com/watch?v=l6FTQFeH4U4"
  }
 },
 "Hukum Pajak": {
  "buku": {
   "judul": "Dasar-dasar hukum pajak dan pajak pendapatan 1944",
   "link": "https://openlibrary.org/works/OL343660W",
   "penulis": "Rochmat Soemitro",
   "tahun": 1977
  },
  "video": {
   "channel": "Januari Sihotang",
   "judul": "Kuliah Hukum Pajak #1: Istilah dan Pengertian Pajak",
   "link": "https://www.youtube.com/watch?v=9UXXgwHZLgY"
  }
 },
 "Hukum Perlindungan Konsumen": {
  "buku": {
   "judul": "Kapita selekta hukum perlindungan konsumen di Indonesia",
   "link": "https://openlibrary.org/works/OL945592W",
   "penulis": "Yusuf Shofie",
   "tahun": 2008
  },
  "video": {
   "channel": "Universitas Trisakti",
   "judul": "Kuliah Umum tentang Hukum Perlindungan Konsumen",
   "link": "https://www.youtube.com/watch?v=6qIfka83QSA"
  }
 },
 "Hukum Keluarga & Waris": {
  "buku": {
   "judul": "Hukum keluarga Indonesia",
   "link": "https://openlibrary.org/works/OL23392389W",
   "penulis": "Ahmad Tholabi Kharlie",
   "tahun": 2013
  },
  "video": {
   "channel": "Black Ansi",
   "judul": "Istilah Dan Pengertian Waris Dan Hak Mewarisi Dalam Mata Kuliah (Hukum Keluarga Dan Waris BW)",
   "link": "https://www.youtube.com/watch?v=sPNZhQ4Z41Y"
  }
 },
 "Hukum Perdata Internasional": {
  "buku": {
   "judul": "Hukum perdata internasional Indonesia",
   "link": "https://openlibrary.org/works/OL1029116W",
   "penulis": "Sudargo Gautama",
   "tahun": 1966
  },
  "video": {
   "channel": "Dosen \"Equality before the law\"",
   "judul": "⚖️ MENGUPAS HUKUM PERDATA INTERNASIONAL!  Materi I \"Kontrak Kuliah HPI\"📚🏦",
   "link": "https://www.youtube.com/watch?v=gT08UuAuWaI"
  }
 },
 "Metodologi Penelitian Hukum": {
  "buku": {
   "judul": "Legal research and methodology",
   "link": "https://openlibrary.org/works/OL43920226W",
   "penulis": "B. C. Nirmal, Rajnish Kumar Singh, Arti Nirmal, Chia-Jui Chen",
   "tahun": 2019
  },
  "video": {
   "channel": "Fakultas Hukum Universitas Pancasila",
   "judul": "Kuliah Umum Metode Penelitian Hukum: Strategi Penulisan Ilmiah pada Bidang Ilmu Hukum",
   "link": "https://www.youtube.com/watch?v=_P2MdeYFz-A"
  }
 },
 "Perancangan Peraturan Perundang-undangan": {
  "buku": {
   "judul": "Ilmu pengetahuan perundang-undangan",
   "link": "https://openlibrary.org/works/OL14957557W",
   "penulis": "M. Solly Lubis",
   "tahun": 2009
  },
  "video": {
   "channel": "Wahyu Prianto",
   "judul": "Kuliah Hukum Perancangan Peraturan Perundang-undangan",
   "link": "https://www.youtube.com/watch?v=EkNh0fdczCc"
  }
 },
 "Teknik Penyusunan Kontrak": {
  "buku": {
   "judul": "Hukum kontrak",
   "link": "https://openlibrary.org/works/OL2327131W",
   "penulis": "Salim H. S.",
   "tahun": 2003
  },
  "video": {
   "channel": "DEWARI KARTINI",
   "judul": "Teknik Penyusunan Kontrak Bagian 1 | Indah Parmitasari S H , M H",
   "link": "https://www.youtube.com/watch?v=8i7WT7XxXtY"
  }
 },
 "Hukum Arbitrase & Alternatif Penyelesaian Sengketa": {
  "buku": {
   "judul": "ADR, alternative dispute resolution, & arbitrase",
   "link": "https://openlibrary.org/works/OL5985261W",
   "penulis": "Suyud Margono",
   "tahun": 2000
  },
  "video": {
   "channel": "Transnational Business Law Digest",
   "judul": "Kuliah Umum Hukum Arbitrase & Alternatif Penyelesaian Sengketa: Online Dispute Resolution (ODR)",
   "link": "https://www.youtube.com/watch?v=uJD5PxJt8sM"
  }
 },
 "Hukum Kesehatan": {
  "buku": {
   "judul": "Hukum kesehatan",
   "link": "https://openlibrary.org/works/OL3224043W",
   "penulis": "Bambang Purnomo",
   "tahun": 1997
  },
  "video": {
   "channel": "Fakultas Hukum UI",
   "judul": "Kuliah Umum Hukum Kesehatan FH UI: Peran dan Tanggung Jawab Pemerintah dalam Pelayanan Kesehatan",
   "link": "https://www.youtube.com/watch?v=Hgz3Scv-1Qo"
  }
 },
 "Kewirausahaan & Manajemen Kantor Hukum": {
  "buku": {
   "judul": "Law firm management",
   "link": "https://openlibrary.org/works/OL5613793W",
   "penulis": "Theodore C. Frederick",
   "tahun": 1983
  },
  "video": {
   "channel": "Helda Eka Prasetya",
   "judul": "Manajemen Kantor Hukum | Mata Kuliah Manajemen Law Firm | Kelas P | Helda Eka 2019-320",
   "link": "https://www.youtube.com/watch?v=xZajY3PxwOk"
  }
 },
 "Magang Hukum": {
  "buku": {
   "judul": "A legal internship with the law firm of Raas, Johnsen, Garrett & Stuen",
   "link": "https://openlibrary.org/works/OL10404283W",
   "penulis": "Francis Rogers Taylor",
   "tahun": 1987
  },
  "video": {
   "channel": "Varun Deval",
   "judul": "Complete Guide to Legal Internships | Top 5 Internships to do as a Law Student | How to Apply",
   "link": "https://www.youtube.com/watch?v=7ZmJ7F8x3Xs"
  }
 },
 "Praktik Peradilan Semu (Moot Court)": {
  "buku": {
   "judul": "Appellate advocacy and moot court",
   "link": "https://openlibrary.org/works/OL18744185W",
   "penulis": "Michael D. Murray, Christy Hallam DeSanctis",
   "tahun": 2006
  },
  "video": {
   "channel": "Fakultas Hukum UPM",
   "judul": "Mahasiswa FH UPM HEBAT. Praktik Peradilan Semu (Moot Court) Perkara Perdata",
   "link": "https://www.youtube.com/watch?v=9qMzMrFYagI"
  }
 },
 "Hukum Acara Mahkamah Konstitusi": {
  "buku": {
   "judul": "Hukum acara Mahkamah Konstitusi, Republik Indonesia",
   "link": "https://openlibrary.org/works/OL11749682W",
   "penulis": "Maruarar Siahaan",
   "tahun": 2005
  },
  "video": {
   "channel": "Tata Negara FHUI",
   "judul": "Kuliah Umum Hukum Acara Mahkamah Konstitusi - Prof. Jimly Asshiddiqie",
   "link": "https://www.youtube.com/watch?v=GgEcU5loiGo"
  }
 },
 "Klinik Hukum & Bantuan Hukum": {
  "buku": {
   "judul": "Bantuan hukum di Indonesia",
   "link": "https://openlibrary.org/works/OL3441377W",
   "penulis": "Adnan Buyung Nasution",
   "tahun": 1981
  },
  "video": {
   "channel": "Sonora FM",
   "judul": "Jenis-Jenis Kasus Yang Dapat Menerima Bantuan Hukum dari LBH | Klinik Hukum Sonora",
   "link": "https://www.youtube.com/watch?v=KVUvKTa-JPs"
  }
 },
 "Ujian Komprehensif Hukum": {
  "buku": {
   "judul": "Themis bar review",
   "link": "https://openlibrary.org/works/OL24162005W",
   "penulis": "Themis Bar Review, LLC",
   "tahun": 2011
  },
  "video": {
   "channel": "Dimas Rafi Ramaharmuzi",
   "judul": "Rangkuman Ujian Komprehensif Ilmu Hukum",
   "link": "https://www.youtube.com/watch?v=R2c1eqfWDXs"
  }
 },
 "Pengantar Pendidikan Khusus Profesi Advokat": {
  "buku": {
   "judul": "Advokat Indonesia",
   "link": "https://openlibrary.org/works/OL3223708W",
   "penulis": "Frans Hendra Winarta",
   "tahun": 1995
  },
  "video": {
   "channel": "Shidqiatin Official",
   "judul": "Pendidikan Khusus Profesi Advokat (PKPA) - Materi & Biaya Secara Detail",
   "link": "https://www.youtube.com/watch?v=M6l9g2mTjrA"
  }
 }
}
