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
  bio: "Mahasiswa Teknik Informatika yang terbiasa membuat website, merapikan data dengan Python, SQL, dan R, serta sedang belajar Golang untuk pengembangan sisi server.",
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
    description: "Kelas pengenalan pembuatan perangkat lunak di RevoU, membahas cara merancang alur aplikasi web dan menulis kode yang rapi sebelum masuk ke tahap pembuatan.",
  },
  {
    id: "dqlab-py",
    title: "Python Fundamental for Data Science",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "10 Jul 2024",
    code: "#DQLABINTP1VHSMVK",
    category: "Data Science",
    image: asset("certificates/dqlab_python.png"),
    skills: ["Python Dasar", "Pengolahan Tabel", "Pandas & NumPy", "Merapikan Data"],
    description: "Pelatihan dasar bahasa Python untuk mengolah data, mulai dari mengenal tipe data, merapikan data yang kosong, hingga menyiapkan tabel siap pakai.",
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
    description: "Belajar mengambil dan menyaring data dari database menggunakan perintah SQL, termasuk mengelompokkan data dan membuat ringkasan angka.",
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
    description: "Pengenalan bahasa R untuk mengolah data berbentuk tabel serta membuat tampilan grafik agar pola data lebih mudah dibaca.",
  },
  {
    id: "dqlab-freeclass",
    title: "Freeclass Data Science Fundamentals",
    issuer: "DQLab (UMN & Xeratic)",
    issueDate: "05 Jul 2024",
    code: "#DQLABFREECLASS01QERDSS",
    category: "Data Science",
    image: asset("certificates/dqlab_freeclass.png"),
    skills: ["Alur Kerja Data", "Pengumpulan Data", "Membaca Kebutuhan Data"],
    description: "Kelas pengantar cara kerja pengolahan data dari awal, mulai dari memahami masalah, mengumpulkan data mentah, sampai menyajikannya menjadi informasi.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "projectnasidarurat",
    name: "Project Nasi Darurat",
    repoName: "projectnasidarurat",
    category: "Website Bantuan Sosial",
    description: "Website untuk membantu warga mengajukan bantuan kebutuhan pokok, memantau status permintaan, dan mengecek kontak relawan resmi secara aman.",
    image: asset("projects/nasidarurat.jpg"),
    highlights: [
      "Formulir pengajuan bantuan makanan, sembako, dan kebutuhan mendesak",
      "Fitur cek status permintaan berdasarkan ID agar proses penyaluran jelas",
      "Menu verifikasi nomor WhatsApp, rekening, dan akun relawan resmi",
    ],
    techStack: ["Web Fullstack", "API Server", "Database", "Git"],
    githubUrl: "https://github.com/Hafidzrakha7/projectnasidarurat",
  },
  {
    id: "pawpie",
    name: "Pawpie",
    repoName: "pawpie",
    category: "Website Petshop & Grooming",
    description: "Website untuk memesan jadwal perawatan hewan peliharaan tanpa antre, memantau progres grooming secara langsung, dan berbelanja kebutuhan anabul.",
    image: asset("projects/pawpie.jpg"),
    highlights: [
      "Pemesanan jadwal grooming dengan pilihan waktu agar tidak bentrok",
      "Pantauan langsung progres hewan yang sedang dirawat di salon",
      "Halaman belanja makanan dan camilan hewan dalam satu website",
    ],
    techStack: ["Web Fullstack", "Tailwind CSS", "Komponen UI", "Kelola Data"],
    githubUrl: "https://github.com/Hafidzrakha7/Pawpie",
  },
  {
    id: "findit",
    name: "FindIt",
    repoName: "findit",
    category: "Website Barang Hilang Kampus",
    description: "Website untuk mahasiswa melaporkan barang hilang atau temuan di area kampus, lengkap dengan titik posko penitipan dan pemeriksaan bukti kepemilikan.",
    image: asset("projects/findit.jpg"),
    highlights: [
      "Pencarian barang berdasarkan nama barang dan lokasi temuan di kampus",
      "Informasi posko keamanan, lokasi serah terima, dan kontak petugas jaga",
      "Alur pencocokan identitas agar barang kembali ke pemilik yang tepat",
    ],
    techStack: ["React", "TypeScript", "Pencarian & Filter", "Tampilan Web"],
    githubUrl: "https://github.com/Hafidzrakha7/Tugas-FindIt",
  },
];

// ==========================================
// RINGKASAN & DAFTAR PENGALAMAN (Edit di sini)
// ==========================================
export const EXPERIENCE_INTRO =
  "Pengalaman kerja dan keterlibatan tim yang pernah saya jalani.";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "pengalaman-1",
    period: "2022–2024",
    current: true,
    title: "Staff Admin Data Entry",
    company: "Badan Nasional Penanggulangan Bencana (BNPB)",
    summary: "Bertanggung jawab atas penginputan data, pengecekan kerja tim entry, serta perapian arsip data di bagian Biro Perencanaan untuk bahan laporan pimpinan.",
    points: [
      "Mengawasi dan memeriksa proses penginputan data oleh tim agar tetap teliti dan tidak salah kelompok.",
      "Mengumpulkan dan menyatukan data yang sebelumnya terpisah menjadi satu arsip rapi untuk dilaporkan ke Kasubag terkait.",
      "Menyelesaikan perapian arsip data tahun 2002–2023 bersama tim dalam 4 bulan, lebih cepat dari target awal 6 bulan.",
    ],
  },
];
