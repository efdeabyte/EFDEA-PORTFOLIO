/* =====================================================================
   CERTIFICATES.JS - DATA SERTIFIKAT, HALL OF FAME, SERTIFIKASI & CVE
   Edit file ini untuk menambah atau memperbarui data tanpa menyentuh HTML/CSS.
   ===================================================================== */
const CERTIFICATES_DATA = [
  { file: "assets/sertifikat/penghargaan/NASA-Letter-of-Recognition-VDP-2025.pdf", title: "Letter of Recognition: Vulnerability Disclosure Policy (VDP)", issuer: "National Aeronautics and Space Administration (NASA)", year: "2025", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Letter-of-Appreciation-Avans-Hogeschool-2026.pdf", title: "Letter of Appreciation: Responsible Disclosure", issuer: "Avans University of Applied Sciences", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-CILACAPKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi CILACAPKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Cilacap", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PU-CSIRT-2026.pdf", title: "Sertifikat Apresiasi PU-CSIRT", issuer: "Kementerian Pekerjaan Umum (Pusdatin)", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Letter-of-Recognition-University-of-Oslo-2026.pdf", title: "Recognition for Security Vulnerability Disclosures", issuer: "University of Oslo (UiO-CERT)", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BREBESKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi BREBESKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Brebes", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KOTADEPOK-CSIRT-2026.pdf", title: "Sertifikat Apresiasi Portal Satu Data Kota Depok", issuer: "Dinas Komunikasi dan Informatika Kota Depok", year: "", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Penghargaan-SEVIMA-Security-Challenge-2026.pdf", title: "Sertifikat Penghargaan SEVIMA Security Challenge 2026", issuer: "PT Sentra Vidya Utama (SEVIMA)", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BANYUWANGIKAB-CSIRT-2026.pdf", title: "Sertifikat Apresiasi BANYUWANGIKAB-CSIRT", issuer: "Dinas Komunikasi, Informatika, dan Persandian Kabupaten Banyuwangi", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KOTAMADIUN-CSIRT-2026.pdf", title: "Sertifikat Apresiasi MADIUNKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Madiun", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-YOGYAKARTAKOTA-CSIRT-2026.pdf", title: "Sertifikat Apresiasi Pemerintah Kota Yogyakarta", issuer: "Dinas Komunikasi Informatika dan Persandian Kota Yogyakarta", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-MATARAMKOTA-CSIRT-2025.pdf", title: "Sertifikat Apresiasi MATARAMKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Mataram", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-DKIPROV-CSIRT-2025.pdf", title: "Sertifikat Apresiasi Pemerintah Provinsi DKI Jakarta", issuer: "Dinas Komunikasi, Informatika dan Statistik Provinsi DKI Jakarta", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-GUNUNGKIDULKAB-CSIRT-2025.pdf", title: "Sertifikat Penghargaan Kabupaten Gunungkidul", issuer: "Dinas Komunikasi dan Informatika Kabupaten Gunungkidul", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-Artatix-Bug-Bounty-Program-2026.pdf", title: "Sertifikat Apresiasi Program Bug Bounty", issuer: "Artatix", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PURBALINGGAKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi PURBALINGGAKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Purbalingga", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KUTAIKARTANEGARAKAB-CSIRT-2025.pdf", title: "Appreciation Certificate Bug Hunter", issuer: "Dinas Komunikasi dan Informatika Kabupaten Kutai Kartanegara", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Piagam-Penghargaan-iPaymu-2026.pdf", title: "Piagam Penghargaan Responsible Disclosure", issuer: "PT Inti Prima Mandiri Utama (iPaymu)", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-SUKOHARJOKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi SUKOHARJOKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Sukoharjo", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Apresiasi 8_signed_signed_signed.pdf_signed_signed.pdf", title: "Sertifikat Apresiasi TAPINKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Tapin", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat apresiasi bug bounty detik.com.pdf", title: "Sertifikat Apresiasi Bug Bounty", issuer: "detikcom", year: "2025", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Apresiasi CSIRT Fanda Dwi Aprilianto.pdf", title: "Sertifikat Apresiasi KULONPROGOKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Kulon Progo", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/sertifikat apresiasi Fanda Dwi Aprilianto_signed.pdf", title: "Sertifikat Apresiasi Pemerintah Kota Pontianak", issuer: "Dinas Komunikasi dan Informatika Kota Pontianak", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Apresiasi [6727] Fanda_sign.pdf", title: "Sertifikat Apresiasi Pemerintah Kota Bekasi", issuer: "Dinas Komunikasi, Informatika, Statistik dan Persandian Kota Bekasi", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Apresiasi-32_Fanda_Dwi_Aprilianto_sign.pdf", title: "Sertifikat Apresiasi Pemerintah Provinsi Jawa Barat", issuer: "Dinas Komunikasi dan Informatika Provinsi Jawa Barat", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat bug hunter a.n Fanda Dwi Aprilianto.pdf", title: "Sertifikat Apresiasi KEMENAG-CSIRT", issuer: "Kementerian Agama Republik Indonesia", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Penghargaan Bug Hunter an. Fanda Dwi Aprilianto.pdf", title: "Sertifikat Apresiasi SAMARINDAKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Samarinda", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat_Apresiasi_CSIRT_PUB-20260916-4DE1.pdf", title: "Sertifikat Apresiasi BANYUMASKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Banyumas", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat_Keamanan_CERT-SEC-2026-G1ZZ6L.pdf", title: "Certificate of Recognition: Silent Account Takeover", issuer: "PiySchool Security Disclosure Program", year: "2027", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifkat Bug Hunter a.n. Fanda Dwi Aprilianto.pdf", title: "Sertifikat Apresiasi Bug Hunter Kabupaten Bantul", issuer: "Dinas Komunikasi dan Informatika Kabupaten Bantul", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/WhatsApp Image 2026-12-17 at 20.03.pdf", title: "Sertifikat Apresiasi NGANJUKKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Nganjuk", year: "2025", category: "csirt", identificationStatus: "verified" },
];

const HALL_OF_FAME_DATA = [
  { organization: "White Hat Etam / TTIS Kukar", url: "https://ttis.kukarkab.go.id/whitehat-etam?page=3" },
  { organization: "World Health Organization (WHO)", url: "https://www.who.int/about/cybersecurity/vulnerability-hall-of-fame/ethical-hacker-list" },
  { organization: "TU Delft", url: "https://www.tudelft.nl/hall-of-fame" },
  { organization: "Charles University CSIRT", url: "https://csirt.cuni.cz/en/acknowledgements/" },
  { organization: "University of Sheffield", url: "https://sheffield.ac.uk/it-services/security-vulnerability-disclosure" },
  { organization: "GEA", url: "https://www.gea.com/en/about-us/information-security/products/responsible-disclosure-of-security-issues/hall-of-fame/" },
  { organization: "PiySchool", url: "https://piyschool.com/id/hall-of-fame" },
  { organization: "NASA Bugcrowd Hall of Fame", url: "https://bugcrowd.com/engagements/nasa-vdp/hall_of_fames" },
];

const PROFESSIONAL_CERTIFICATIONS_DATA = [
  {
    code: "CCSC",
    title: "Cybersecurity Career Starter Certification",
    issuer: "Hack & Fix Academy",
    date: "December 28, 2025",
    file: "assets/sertifikat/profesional/CCSC.pdf",
  },
  {
    code: "CCEP",
    title: "Cyber Security Educator Professional",
    issuer: "Red Team Leader",
    date: "December 26, 2025",
    file: "assets/sertifikat/profesional/CCEP.pdf",
  },
];

const CVE_RECORDS_DATA = [
  { id: "CVE-2026-109434", url: "https://www.cve.org/CVERecord?id=CVE-2026-109434" },
  { id: "CVE-2026-119730", url: "https://www.cve.org/CVERecord?id=CVE-2026-119730" },
  { id: "CVE-2026-148139", url: "https://www.cve.org/CVERecord?id=CVE-2026-148139" },
];
