export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  code: string;
  category: 'Software Engineering' | 'Data Science';
  image: string;
  skills: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  repoName: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
}

export interface ExperienceProduct {
  name: string;
  period: string;
  work: { area: string; detail: string }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  current?: boolean;
  title: string;
  company: string;
  summary?: string;
  points?: string[];
  products?: ExperienceProduct[];
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  name: "Hafidz Muhammad Rakha Shidqi",
  shortName: "Hafidz",
  title: "Software Engineer & Data Science Enthusiast",
  status: "Tersedia untuk Magang / Junior Roles",
  location: "Indonesia",
  email: "hafidzrakha17@gmail.com",
  github: "https://github.com/rakha69",
  linkedin: "https://linkedin.com",
  avatar: asset("profile.jpg"),
  bio: "Mendalami rekayasa perangkat lunak dan analisis data. Berpengalaman membedah alur logika backend, manipulasi dataframe dengan Python & Pandas, query database relasional SQL, serta komputasi statistik menggunakan R.",
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "revou-se",
    title: "Intro to Software Engineering",
    issuer: "RevoU Coding Camp",
    issueDate: "12 June 2026",
    code: "CCSE-080626-01-1-00078",
    category: "Software Engineering",
    image: asset("certificates/revou_se.png"),
    skills: ["Software Engineering Fundamentals", "Web Architecture", "Logic & Problem Solving", "Git Workflow"],
    description: "Program intensif fundamental software engineering di RevoU: memahami flow arsitektur aplikasi, best practice penulisan kode terstruktur, dan pemahaman logic sebelum implementasi sistem.",
  },
  {
    id: "dqlab-py",
    title: "Python Fundamental for Data Science",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "10 Jul 2024",
    code: "#DQLABINTP1VHSMVK",
    category: "Data Science",
    image: asset("certificates/dqlab_python.png"),
    skills: ["Python Scripting", "Data Structures", "Pandas & NumPy", "Data Cleaning"],
    description: "Kurikulum penguasaan dasar Python untuk data science: struktur data (list, tuple, dict), manipulasi dataframe, pembersihan missing value, dan penyiapan data untuk analisis kuantitatif.",
  },
  {
    id: "dqlab-sql",
    title: "Fundamental SQL Using SELECT Statement",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "12 Jul 2024",
    code: "#DQLABSQLT1CMNSHP",
    category: "Data Science",
    image: asset("certificates/dqlab_sql.png"),
    skills: ["SQL Relational DB", "SELECT Statements", "WHERE Filtering", "Aggregate Functions"],
    description: "Penguasaan query database relasional: filtering data kondisional, penggunaan fungsi agregat (COUNT, SUM, AVG), pengelompokan GROUP BY, dan ekstraksi data analitik.",
  },
  {
    id: "dqlab-r",
    title: "R Fundamental for Data Science",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "12 Jul 2024",
    code: "#DQLABINTR1OVPHKA",
    category: "Data Science",
    image: asset("certificates/dqlab_r.png"),
    skills: ["R Programming", "Vector & Matrix", "Dataframe Operations", "Exploratory Analysis"],
    description: "Pemrograman R untuk eksplorasi data: pembuatan objek vektor, manipulasi data frame, dan visualisasi distribusi data statistik.",
  },
  {
    id: "dqlab-freeclass",
    title: "Freeclass Data Science Fundamentals",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "05 Jul 2024",
    code: "#DQLABFREECLASS01QERDSS",
    category: "Data Science",
    image: asset("certificates/dqlab_freeclass.png"),
    skills: ["Data Pipeline Overview", "Data Lifecycle", "Business Problem Formulation"],
    description: "Fondasi siklus proyek data science: perumusan kebutuhan bisnis, tahapan pengumpulan data mentah, eksplorasi awal (EDA), hingga penyampaian insight berbasis data.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "projectnasidarurat",
    name: "Project Nasi Darurat",
    repoName: "projectnasidarurat",
    category: "Food Logistics & Emergency Relief Platform",
    description: "Platform tanggap darurat untuk koordinasi pendataan, permintaan, dan distribusi bantuan pangan siap saji secara terorganisir bagi masyarakat terdampak musibah.",
    image: asset("projects/nasidarurat.jpg"),
    highlights: [
      "Manajemen alur pelaporan kebutuhan logistik pangan secara real-time",
      "Pencatatan data penerima manfaat dan pelacakan status distribusi",
      "Struktur database relasional untuk transparansi penyaluran bantuan",
    ],
    techStack: ["Fullstack Web", "Backend API", "PostgreSQL / Relational DB", "Git Workflow"],
    githubUrl: "https://github.com",
  },
  {
    id: "pawpie",
    name: "Pawpie",
    repoName: "pawpie",
    category: "Pet Care & Grooming Spa Ecosystem",
    description: "Platform terintegrasi untuk reservasi grooming salon, live tracking proses perawatan hewan, dan katalog petshop generasi baru.",
    image: asset("projects/pawpie.jpg"),
    highlights: [
      "Sistem reservasi slot grooming spa anti antri dengan estimasi waktu",
      "Fitur Live Tracker aktif untuk memantau proses perawatan anabul",
      "Katalog petshop terintegrasi dengan rekomendasi nutrisi",
    ],
    techStack: ["Fullstack Web", "Component Architecture", "Tailwind CSS", "Data Management"],
    githubUrl: "https://github.com",
  },
  {
    id: "findit",
    name: "FindIt",
    repoName: "findit",
    category: "Campus Lost & Found Community System",
    description: "Platform kolaboratif sivitas akademika untuk melaporkan barang hilang, mengamankan barang temuan, dan memverifikasi bukti kepemilikan terpadu.",
    image: asset("projects/findit.jpg"),
    highlights: [
      "Sistem pelaporan barang hilang & temuan dengan detail posko penitipan & satpam",
      "Pencarian terarah berdasarkan kategori, titik lokasi kampus, dan ciri fisik",
      "Alur verifikasi klaim kepemilikan aman sebelum serah terima resmi",
    ],
    techStack: ["React", "TypeScript", "Search & Filter Engine", "Modular UI Architecture"],
    githubUrl: "https://github.com",
  },
];

// ==========================================
// RINGKASAN & DAFTAR PENGALAMAN (Edit di sini)
// ==========================================
export const EXPERIENCE_INTRO =
  "Ringkasan pengalaman kerja, magang, proyek tim, maupun organisasi yang pernah saya jalani.";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "pengalaman-1",
    period: "2022-2024",
    current: true,
    title: "Staff Admin Data Entry",
    company: "Badan Nasioanal Penanggulangan Bencana (BNPB)",
    summary: "Bertanggung jawab atas pengelolaan input data, pengawasan kualitas kerja tim entry, serta konsolidasi arsip data historis di Biro Perencanaan untuk mendukung pelaporan kepada pimpinan.",
    points: [
      "Mengawasi dan mengontrol proses entry data oleh tim untuk menjaga ketelitian serta mencegah kesalahan saat pengelompokan data.",
      "Mengonsolidasikan data yang sebelumnya tersebar menjadi satu kesatuan arsip terstruktur untuk kebutuhan pelaporan kepada Kasubag terkait.",
      "Menyelesaikan pengelompokan arsip data periode 2002–2023 bersama tim dalam waktu 4 bulan, lebih cepat dari target awal selama 6 bulan.",
    ],
  },
];
