/* =====================================================================
   DATA.JS - KONTEN PORTOFOLIO FANDA DWI A. (Fanda Dwi Aprilianto)
   ===================================================================== */
const SRT = {};
const rel = (...k) => k.map(x => SRT[x]).filter(Boolean);

const CONFIG = {
  siteTitle: "Fanda Dwi A. | Cybersecurity Researcher",
  name: "Fanda Dwi Aprilianto",
  brand: "Fanda Dwi A.",
  nav: [
    { label: "Beranda",      target: "#home" },
    { label: "Tentang Saya", target: "#about" },
    { label: "Pendidikan",   target: "#education" },
    { label: "Penghargaan",  target: "#achievement" },
    { label: "Hubungi Saya", target: "#contact" },
  ],

  hero: {
    greetings: [
      "Selamat Datang!",
      "Web Portofolio",
      "Fanda Dwi Aprilianto",
    ],
    subtitles: [
      "Offensive Security",
      "Security Researcher",
      "Bug Hunter",
      "Penetration Tester",
    ],
    text: "Berfokus pada keamanan aplikasi web melalui identifikasi kerentanan, analisis risiko, dan coordinated disclosure untuk membantu organisasi memperkuat sistem mereka secara berkelanjutan.",
    buttonPrimary:   { label: "Lihat Prestasi", target: "#achievement" },
    buttonSecondary: { label: "Hubungi Saya", target: "#contact" },
    buttonCV: {
      label: "Lihat CV",
      url: "assets/dokumen/CV-Fanda-Dwi-A.pdf",
      modalTitle: "CV Sedang Disiapkan",
      modalText: "Dokumen CV saya sedang dalam proses penyusunan. Silakan kunjungi kembali nanti.",
    },
    availability: { enabled: true, label: "Terbuka untuk asesmen keamanan & kolaborasi", target: "#contact" },
  },

  socials: [
    { name: "Instagram", url: "https://www.instagram.com/fandabanget?lqvp=NnU4bGUzb3ptczk5" },
    { name: "LinkedIn",  url: "https://www.linkedin.com/in/fandadwia" },
    { name: "Email",     url: "mailto:fandadwi72@gmail.com" },
  ],

  card: {
    enabled: true,
    label: "FANDA DWI A.",
    year: "2027",
    photo: "assets/foto/fda-profile.jpg.jpeg",
    role: "Offensive Security",
    organization: "Penetration Tester / Bug Hunter",
    footer: "PORTOFOLIO",
    backTitle: "PORTOFOLIO",
    tagline: "Fanda Dwi A.",
    qrUrl: "https://www.linkedin.com/in/fandadwia",
    strapText: "Fanda Dwi A.",
    strapColor: "#0A0A0A",
    speed: 1.4,
    particles: 75,
    sparkle: true,
  },

  about: {
    heading: "TENTANG SAYA",
    photo: "assets/foto/fda-profile.jpg.jpeg",
    sketchPhoto: "assets/foto/fda-profile-sketch.jpg",
    paragraphs: [
      "Saya mendalami ranah offensive security dengan basis utama pada keamanan aplikasi web, sembari terus mengeksplorasi berbagai aspek dan lapisan keamanan siber lainnya. Pendekatan saya menggabungkan pemetaan menyeluruh dan validasi manual berbasis standar industri, menyingkirkan noise agar yang sampai ke tim teknis benar-benar risiko yang relevan.",
      "Berbagai temuan dari riset independen tersebut telah berujung pada apresiasi resmi, pencatatan di sejumlah Hall of Fame, hingga publikasi CVE. Fokus saya tidak hanya berhenti pada identifikasi celah, tetapi juga memastikan setiap temuan memiliki konteks yang jelas, bukti yang presisi, serta rekomendasi perbaikan yang relevan untuk langsung diterapkan.",
      "Etika, otorisasi, dan komunikasi langsung dengan tim terkait menjadi fondasi di setiap pelaporan. Terbuka untuk asesmen keamanan, program privat maupun self-hosted, dan kolaborasi teknis.",
    ],
  },

  education: {
    heading: "PENDIDIKAN",
    items: [
      {
        title: "SMKN 1 SUSUKAN",
        major: "Teknik Komputer dan Jaringan",
        location: "Banjarnegara, Jawa Tengah",
        years: "2024–2027",
        logo: "assets/logo/IMG-20261218-WA0004.jpg-removebg.png",
      },
    ],
  },

  achievement: {
    heading: "PENGHARGAAN",
    stats: [
      { value: "30+", label: "Sertifikat / Penghargaan" },
      { value: "3",   label: "Catatan CVE" },
    ],
    cards: [
      {
        kicker: "ARSIP PDF & PENGAKUAN",
        title: "Sertifikat & Hall of Fame",
        desc: "Dokumentasi penghargaan, apresiasi, dan pengakuan atas kontribusi dalam riset keamanan serta responsible disclosure.",
        cta: "Buka Halaman Detail",
        href: "certificates.html",
      },
      {
        kicker: "KREDENSIAL TERVERIFIKASI",
        title: "Sertifikasi Profesional",
        desc: "Rekam jejak sertifikasi profesional yang merepresentasikan pembelajaran dan pengembangan kompetensi di bidang keamanan siber.",
        cta: "Lihat Sertifikasi",
        href: "certifications.html",
      },
      {
        kicker: "PUBLIKASI KERENTANAN",
        title: "Catatan CVE",
        desc: "Publikasi resmi temuan kerentanan yang telah tercatat dalam database Common Vulnerabilities and Exposures.",
        cta: "Lihat Daftar CVE",
        href: "cve.html",
      },
    ],
  },

  certificates: typeof CERTIFICATES_DATA !== 'undefined' ? CERTIFICATES_DATA : [],
  hallOfFame: typeof HALL_OF_FAME_DATA !== 'undefined' ? HALL_OF_FAME_DATA : [],
  professionalCertifications: typeof PROFESSIONAL_CERTIFICATIONS_DATA !== 'undefined' ? PROFESSIONAL_CERTIFICATIONS_DATA : [],
  cveRecords: typeof CVE_RECORDS_DATA !== 'undefined' ? CVE_RECORDS_DATA : [],

  contact: {
    heading: "Hubungi Saya",
    text: "Terbuka untuk diskusi seputar asesmen keamanan, coordinated disclosure, dan kolaborasi teknis.",
    nameLabel: "Nama",
    namePh: "Nama Anda",
    emailLabel: "Email",
    emailPh: "email@domain.com",
    msgLabel: "Pesan",
    msgPh: "Tulis pesan atau keperluan kolaborasi...",
    submitLabel: "Kirim via Email",
    items: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/fandabanget?lqvp=NnU4bGUzb3ptczk5",
        external: true,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/fandadwia",
        external: true,
      },
      {
        name: "Email",
        url: "mailto:fandadwi72@gmail.com",
        external: false,
      },
    ],
  },

  footer: {
    copyright: "© 2027 Fanda Dwi A. Semua hak cipta dilindungi undang-undang.",
    topLabel: "Kembali ke Atas ↑",
  },

  loader: {
    sub: "INISIALISASI PORTOFOLIO",
    messages: ["MEMUAT ANTARMUKA", "MENYIAPKAN KARTU 3D", "MEMVERIFIKASI ASET"],
    doneMessage: "SIAP",
    skip: "Lewati",
  },
};
