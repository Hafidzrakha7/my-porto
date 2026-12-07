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
  title: "Mahasiswa Teknik Informatika & Web Developer",
  status: "Terbuka untuk Magang / Junior Developer",
  location: "Indonesia",
  email: "hafidzrakha17@gmail.com",
  github: "https://github.com/Hafidzrakha7",
  linkedin: "https://linkedin.com",
  avatar: asset("profile.jpg"),
  bio: "Mahasiswa S1 Teknik Informatika (Semester 5 menuju Semester 6) yang berfokus pada pengembangan web, pengolahan data (Python, SQL, R), dan sedang mendalami Golang untuk backend.",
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
    skills: ["Dasar Pemrograman Web", "Alur Aplikasi", "Pemecahan Masalah", "Git"],
    description: "Pelatihan dasar rekayasa perangkat lunak di RevoU yang membahas perancangan alur aplikasi web serta praktik penulisan kode yang rapi sebelum masuk ke tahap pengembangan.",
  },
  {
    id: "dqlab-py",
    title: "Python Fundamental for Data Science",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "10 Jul 2024",
    code: "#DQLABINTP1VHSMVK",
    category: "Data Science",
    image: asset("certificates/dqlab_python.png"),
    skills: ["Python Dasar", "Pengolahan Tabel", "Pandas & NumPy", "Pembersihan Data"],
    description: "Pelatihan dasar bahasa Python untuk pengolahan data, mulai dari pengenalan tipe data, pembersihan data kosong, hingga penyiapan tabel siap olah.",
  },
  {
    id: "dqlab-sql",
    title: "Fundamental SQL Using SELECT Statement",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "12 Jul 2024",
    code: "#DQLABSQLT1CMNSHP",
    category: "Data Science",
    image: asset("certificates/dqlab_sql.png"),
    skills: ["SQL Dasar", "Perintah SELECT", "Filter Data", "Perhitungan Data"],
    description: "Pembelajaran pengambilan dan penyaringan data dari basis data relasional menggunakan perintah SQL, termasuk pengelompokan dan ringkasan angka.",
  },
  {
    id: "dqlab-r",
    title: "R Fundamental for Data Science",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "12 Jul 2024",
    code: "#DQLABINTR1OVPHKA",
    category: "Data Science",
    image: asset("certificates/dqlab_r.png"),
    skills: ["Bahasa R", "Olah Data", "Grafik Sederhana", "Pembacaan Data"],
    description: "Pengenalan bahasa R untuk mengolah data berbentuk tabel serta menyajikan visualisasi grafik agar pola data lebih mudah dipahami.",
  },
  {
    id: "dqlab-freeclass",
    title: "Freeclass Data Science Fundamentals",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "05 Jul 2024",
    code: "#DQLABFREECLASS01QERDSS",
    category: "Data Science",
    image: asset("certificates/dqlab_freeclass.png"),
    skills: ["Alur Kerja Data", "Pengumpulan Data", "Analisis Kebutuhan Data"],
    description: "Kelas pengantar alur kerja pengolahan data, mulai dari memahami kebutuhan masalah, mengumpulkan data mentah, hingga menyajikannya menjadi informasi.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "projectnasidarurat",
    name: "Project Nasi Darurat",
    repoName: "projectnasidarurat",
    category: "Aplikasi Layanan Bantuan Sosial",
    description: "Aplikasi web untuk membantu warga mengajukan permohonan bantuan kebutuhan pokok, memantau status pengajuan, serta memverifikasi kontak relawan resmi.",
    image: asset("projects/nasidarurat.jpg"),
    highlights: [
      "Formulir pengajuan bantuan sembako, makanan, dan kebutuhan mendesak",
      "Pelacakan status permintaan berdasarkan ID pengajuan agar penyaluran jelas",
      "Fitur verifikasi nomor WhatsApp, rekening, dan akun media sosial relawan resmi",
    ],
    techStack: ["Web Fullstack", "API Server", "Database", "Git"],
    githubUrl: "https://github.com/Hafidzrakha7/projectnasidarurat",
  },
  {
    id: "pawpie",
    name: "Pawpie",
    repoName: "pawpie",
    category: "Aplikasi Reservasi Petshop & Grooming",
    description: "Aplikasi web untuk pemesanan jadwal perawatan hewan peliharaan tanpa antre, pemantauan progres layanan secara langsung, serta katalog belanja kebutuhan hewan.",
    image: asset("projects/pawpie.jpg"),
    highlights: [
      "Sistem pemesanan slot jadwal grooming untuk mencegah bentrok antrean",
      "Pemantauan progres perawatan hewan secara langsung selama layanan berlangsung",
      "Katalog produk pakan dan perlengkapan hewan yang terintegrasi dalam satu layanan",
    ],
    techStack: ["Web Fullstack", "Tailwind CSS", "Komponen UI", "Manajemen Data"],
    githubUrl: "https://github.com/Hafidzrakha7/Pawpie",
  },
  {
    id: "findit",
    name: "FindIt",
    repoName: "findit",
    category: "Aplikasi Pelaporan Barang Hilang Kampus",
    description: "Aplikasi web bagi mahasiswa untuk melaporkan barang hilang atau temuan di lingkungan kampus, lengkap dengan titik posko penitipan dan alur verifikasi kepemilikan.",
    image: asset("projects/findit.jpg"),
    highlights: [
      "Pencarian laporan barang berdasarkan nama barang dan lokasi temuan di kampus",
      "Informasi posko pengamanan, lokasi serah terima, serta kontak petugas jaga",
      "Alur verifikasi identitas pemilik sebelum proses serah terima barang dilakukan",
    ],
    techStack: ["React", "TypeScript", "Pencarian & Filter", "Antarmuka Web"],
    githubUrl: "https://github.com/Hafidzrakha7/Tugas-FindIt",
  },
];

// ==========================================
// RINGKASAN & DAFTAR PENGALAMAN (Edit di sini)
// ==========================================
export const EXPERIENCE_INTRO =
  "Pengalaman kerja dan kontribusi tim yang pernah saya jalani.";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "pengalaman-1",
    period: "2022–2024",
    current: false,
    title: "Staff Admin Data Entry",
    company: "Badan Nasional Penanggulangan Bencana (BNPB)",
    summary: "Bertanggung jawab atas penginputan data, pengawasan kualitas kerja tim entry, serta konsolidasi arsip data pada bagian Biro Perencanaan sebagai bahan laporan pimpinan.",
    points: [
      "Mengawasi dan memeriksa proses penginputan data oleh tim guna menjaga ketelitian serta mencegah kesalahan pengelompokan.",
      "Menghimpun dan menyatukan data yang tersebar menjadi satu arsip terstruktur untuk dilaporkan kepada Kasubag terkait.",
      "Menyelesaikan pengelompokan arsip data periode 2002–2023 bersama tim dalam waktu 4 bulan, lebih cepat dari target awal 6 bulan.",
    ],
  },
];
