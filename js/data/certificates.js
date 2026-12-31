/* =====================================================================
   CERTIFICATES.JS - DATA SERTIFIKAT, HALL OF FAME, SERTIFIKASI & CVE
   Edit file ini untuk menambah atau memperbarui data tanpa menyentuh HTML/CSS.
   ===================================================================== */
const CERTIFICATES_DATA = [
  { file: "assets/sertifikat/penghargaan/NASA-Letter-of-Recognition-VDP-2025.pdf", title: "Letter of Recognition: Vulnerability Disclosure Policy (VDP)", issuer: "National Aeronautics and Space Administration (NASA)", year: "2025", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Letter-of-Appreciation-Avans-Hogeschool-2026.pdf", title: "Letter of Appreciation: Responsible Disclosure", issuer: "Avans University of Applied Sciences", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-CILACAPKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi CILACAPKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Cilacap", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PU-CSIRT-2026.pdf", title: "Sertifikat Apresiasi KEMENPU-CSIRT", issuer: "Kementerian Pekerjaan Umum", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Letter-of-Recognition-University-of-Oslo-2026.pdf", title: "Recognition for Security Vulnerability Disclosures", issuer: "University of Oslo", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BREBESKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi BREBESKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Brebes", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-DEPOKKOTA-CSIRT-2026.pdf", title: "Sertifikat Apresiasi DEPOKKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Depok", year: "2026", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Penghargaan-SEVIMA-Security-Challenge-2026.pdf", title: "Sertifikat Penghargaan SEVIMA Security Challenge 2026", issuer: "PT Sentra Vidya Utama (SEVIMA)", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BANYUWANGIKAB-CSIRT-2026.pdf", title: "Sertifikat Apresiasi BANYUWANGIKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Banyuwangi", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KOTAMADIUN-CSIRT-2026.pdf", title: "Sertifikat Apresiasi MADIUNKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Madiun", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-YOGYAKARTAKOTA-CSIRT-2026.pdf", title: "Sertifikat Apresiasi YOGYAKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Yogyakarta", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-MATARAMKOTA-CSIRT-2025.pdf", title: "Sertifikat Apresiasi MATARAMKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Mataram", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-DKIPROV-CSIRT-2025.pdf", title: "Sertifikat Apresiasi DKIJAKARTAPROV-CSIRT", issuer: "Dinas Komunikasi dan Informatika Provinsi DKI Jakarta", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-GUNUNGKIDULKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi GUNUNGKIDULKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Gunungkidul", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-Artatix-Bug-Bounty-Program-2026.pdf", title: "Sertifikat Apresiasi Program Bug Bounty", issuer: "Artatix", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PURBALINGGAKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi PURBALINGGAKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Purbalingga", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KUTAIKARTANEGARAKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi KUTAIKARTANEGARAKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Kutai Kartanegara", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Piagam-Penghargaan-iPaymu-2026.pdf", title: "Piagam Penghargaan IPAYMU", issuer: "PT Inti Prima Mandiri Utama", year: "2026", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-SUKOHARJOKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi SUKOHARJOKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Sukoharjo", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-TAPINKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi TAPINKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Tapin", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-Detikcom-PT-Trans-Digital-Media-2025.pdf", title: "Sertifikat Apresiasi Bug Bounty", issuer: "detikcom", year: "2025", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat Apresiasi CSIRT Fanda Dwi Aprilianto.pdf", title: "Sertifikat Apresiasi KULONPROGOKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Kulon Progo", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PONTIANAKKOTA-CSIRT-2025.pdf", title: "Sertifikat Apresiasi PONTIANAKKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Pontianak", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BEKASIKOTA-CSIRT-2025.pdf", title: "Sertifikat Apresiasi BEKASIKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Bekasi", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-JABARPROV-CSIRT-2025.pdf", title: "Sertifikat Apresiasi JABARPROV-CSIRT", issuer: "Dinas Komunikasi dan Informatika Provinsi Jawa Barat", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-KEMENAG-CSIRT-2025.pdf", title: "Sertifikat Apresiasi KEMENAG-CSIRT", issuer: "Kementerian Agama Republik Indonesia", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-SAMARINDAKOTA-CSIRT-2025.pdf", title: "Sertifikat Apresiasi SAMARINDAKOTA-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kota Samarinda", year: "2025", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BANYUMASKAB-CSIRT-2026.pdf", title: "Sertifikat Apresiasi BANYUMASKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Banyumas", year: "2026", category: "csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-PiySchool-2026.pdf", title: "Certificate of Recognition: Silent Account Takeover", issuer: "PiySchool Security Disclosure Program", year: "2027", category: "non-csirt", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-BANTULKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi BANTULKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Bantul", year: "2025", category: "gov", identificationStatus: "verified" },
  { file: "assets/sertifikat/penghargaan/Sertifikat-Apresiasi-NGANJUKKAB-CSIRT-2025.pdf", title: "Sertifikat Apresiasi NGANJUKKAB-CSIRT", issuer: "Dinas Komunikasi dan Informatika Kabupaten Nganjuk", year: "2025", category: "csirt", identificationStatus: "verified" },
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
