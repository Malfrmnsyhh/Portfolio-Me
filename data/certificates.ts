export type CertificateCategory =
  | "Certification & Bootcamp"
  | "Committee & Volunteering"
  | "Seminar & Workshop"
  | "Honors, Presenter & IP/HKI";

export type CertificateSource = "matched" | "local" | "cv" | "linkedin";

export interface Certificate {
  id: string;
  certNumber: string;
  title: string;
  issuer: string;
  role?: string;
  date: string;
  validUntil?: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  featured: boolean;
  category: CertificateCategory;
  source: CertificateSource;
  sourceNotes?: string;
}

export const certificateCategories: readonly ("All" | CertificateCategory)[] = [
  "All",
  "Certification & Bootcamp",
  "Committee & Volunteering",
  "Seminar & Workshop",
  "Honors, Presenter & IP/HKI",
] as const;

export const certificates: readonly Certificate[] = [
  {
    id: "ip-hki-msdc",
    certNumber: "CERT #01",
    title:
      "HKI Program Komputer — Sistem Manajemen Operasional Pusat Data (ERP MSDC)",
    issuer: "Kementerian Hukum RI · Direktorat Jenderal Kekayaan Intelektual (DJKI)",
    role: 'Pencipta Pertama (First Creator) · Pemegang Hak Cipta: LPPM UPN "Veteran" Jawa Timur',
    date: "Dec 2026",
    validUntil: "50 Years Protection",
    credentialId: "001707792 (EC002026260619)",
    image: "/certificates/asset/hki-msdc.png",
    featured: true,
    category: "Honors, Presenter & IP/HKI",
    source: "local",
    sourceNotes:
      "Surat Pencatatan Ciptaan Program Komputer; diumumkan 24 Nov 2026 di Surabaya, permohonan 8 Des 2026.",
  },
  {
    id: "cert-uiux",
    certNumber: "CERT #02",
    title: "UI/UX Design Bootcamp (Excellent)",
    issuer: "Special Skill Indonesia",
    role: "Product Design · 28 Hours Intensive",
    date: "Mar 2026",
    credentialId: "SSB44E032",
    credentialUrl: "https://specialskill.id/sertifikat",
    image: "/certificates/asset/uiux.png",
    featured: true,
    category: "Certification & Bootcamp",
    source: "matched",
    sourceNotes: "Issued 19 Mar 2026 on certificate; cohort recorded in CV.",
  },
  {
    id: "cert-frontend",
    certNumber: "CERT #03",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    role: "Front-End Web Engineering · 45 Hours",
    date: "Jun 2026",
    validUntil: "Jun 2029",
    credentialId: "6RPN75LD5X2M",
    credentialUrl: "https://www.dicoding.com/certificates/6RPN75LD5X2M",
    image: "/certificates/asset/frontend.png",
    featured: true,
    category: "Certification & Bootcamp",
    source: "matched",
  },
  {
    id: "cert-javascript",
    certNumber: "CERT #04",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    role: "JavaScript OOP & Asynchronous · 46 Hours",
    date: "Jan 2026",
    validUntil: "Jan 2029",
    credentialId: "72ZDKLJJLPYW",
    credentialUrl: "https://www.dicoding.com/certificates/72ZDKLJJLPYW",
    image: "/certificates/asset/webprograming.png",
    featured: false,
    category: "Certification & Bootcamp",
    source: "matched",
  },
  {
    id: "cert-basic-web",
    certNumber: "CERT #05",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    role: "Semantic HTML, CSS & Responsive Layout",
    date: "Jun 2026",
    validUntil: "Jun 2029",
    credentialId: "4EXG1RLDEPRL",
    credentialUrl: "https://www.dicoding.com/certificates/4EXG1RLDEPRL",
    image: "/certificates/asset/basicWeb.png",
    featured: false,
    category: "Certification & Bootcamp",
    source: "local",
  },
  {
    id: "cert-genai",
    certNumber: "CERT #06",
    title: "Dasar dan Penggunaan Generatif AI",
    issuer: "CODEPOLITAN · AI Opportunity Fund (Google.org & ADB)",
    role: "Generative AI Foundations · 15 JP",
    date: "Nov 2025",
    validUntil: "Nov 2030",
    credentialId: "CPRAI-CR/2025/XI/3451",
    image: "/certificates/asset/generatifAI.png",
    featured: false,
    category: "Certification & Bootcamp",
    source: "matched",
  },
  {
    id: "honor-senala",
    certNumber: "CERT #07",
    title:
      "Pemakalah Nasional — Seminar Nasional Linguistik Indonesia (SENALA) 2024",
    issuer: 'FISIP — UPN "Veteran" Jawa Timur',
    role: "Pemakalah (Presenter) Tingkat Nasional",
    date: "Oct 2024",
    credentialId: "320/SRT/LI/IX/2024",
    image: "/certificates/asset/senala.jpg",
    featured: false,
    category: "Honors, Presenter & IP/HKI",
    source: "matched",
  },
  {
    id: "comm-bcd",
    certNumber: "CERT #08",
    title: "Building Character Day (BCD) 2025",
    issuer: 'HIMATIFA — Informatika UPN "Veteran" Jawa Timur',
    role: "Anggota Divisi Perlengkapan (Logistik)",
    date: "Dec 2025",
    credentialId: "112/UN.63.7/IFA/KDR/XII/2025",
    image: "/certificates/asset/bcd.jpg",
    featured: false,
    category: "Committee & Volunteering",
    source: "matched",
  },
  {
    id: "comm-fasilkom-camp",
    certNumber: "CERT #09",
    title: "Fasilkom Camp 2025",
    issuer: 'BEM Fakultas Ilmu Komputer UPN "Veteran" Jawa Timur',
    role: "Anggota Divisi Sponsorship",
    date: "Nov 2025",
    credentialId: "66/UN63.7/BEM/SOSPOL-PM-FC/SRTV/I/2026",
    image: "/certificates/asset/fasilkom-camp.png",
    featured: false,
    category: "Committee & Volunteering",
    source: "matched",
  },
  {
    id: "comm-lanik",
    certNumber: "CERT #10",
    title: "Landasan Nikmat (LANIK) 2025",
    issuer: 'HIMATIFA — Program Studi Informatika UPN "Veteran" Jawa Timur',
    role: "Panitia — Divisi Pioner (Kaderisasi)",
    date: "Nov 2025",
    credentialId: "170/UN.63.7/IFA/KDR/IV/2026",
    image: "/certificates/asset/Lanik.png",
    featured: false,
    category: "Committee & Volunteering",
    source: "matched",
  },
  {
    id: "comm-pemaba",
    certNumber: "CERT #11",
    title: "Pekan Mahasiswa Baru (PEMABA) 2025",
    issuer: 'Informatika UPN "Veteran" Jawa Timur',
    role: "Anggota Divisi Komisi Disiplin (Komdis)",
    date: "2025",
    image: "/certificates/asset/komdis.jpg",
    featured: false,
    category: "Committee & Volunteering",
    source: "local",
  },
  {
    id: "comm-kader",
    certNumber: "CERT #12",
    title: "Pengkaderan Keluarga HIMATIFA 2024/2025",
    issuer: 'HIMATIFA — Informatika UPN "Veteran" Jawa Timur',
    role: "Peserta Pengkaderan Prodi Informatika",
    date: "Nov 2024",
    credentialId: "149/UN63.7/IFA/KDR/XI/2024",
    image: "/certificates/asset/kader.jpg",
    featured: false,
    category: "Committee & Volunteering",
    source: "local",
  },
  {
    id: "sem-kuliah-tamu",
    certNumber: "CERT #13",
    title:
      "Kuliah Tamu Informatika: Kecerdasan Buatan Berbasis Algoritma Evolusi",
    issuer: 'Program Studi Informatika UPN "Veteran" Jawa Timur',
    role: "Peserta Seminar",
    date: "Oct 2024",
    credentialId: "195/IF/KULTAM/SERT/X/2024",
    image: "/certificates/asset/kuliah-tamu.png",
    featured: false,
    category: "Seminar & Workshop",
    source: "local",
  },
] as const;

export const featuredCertificates = certificates.filter((cert) => cert.featured);
