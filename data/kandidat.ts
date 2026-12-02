import type { FaktaUtama, JenisIkon, PertanyaanUmum } from "./perusahaan";

export interface KeunggulanKandidat {
  judul: string;
  deskripsi: string;
  ikon: JenisIkon;
}

export interface BidangKeahlian {
  judul: string;
  bidang: string;
  ikon: JenisIkon;
}

export interface LowonganKerja {
  kategori: string;
  tipe: string;
  posisi: string;
  lokasi: string;
  gaji: string;
}

export interface LangkahKandidat {
  judul: string;
  deskripsi: string;
}

export const faktaKandidat: FaktaUtama[] = [
  {
    judul: "Tanpa Biaya Penempatan",
    deskripsi: "Pendaftaran kandidat gratis",
    ikon: "centang",
  },
  {
    judul: "Kerahasiaan Data",
    deskripsi: "Profil dikelola untuk rekrutmen",
    ikon: "kunci",
  },
  {
    judul: "Karier Profesional",
    deskripsi: "Beragam bidang dan level jabatan",
    ikon: "tas",
  },
  {
    judul: "Jaringan Luas",
    deskripsi: "Pencocokan peluang di seluruh Indonesia",
    ikon: "lokasi",
  },
];

export const keunggulanKandidat: KeunggulanKandidat[] = [
  {
    judul: "Peluang yang Relevan",
    deskripsi:
      "Pencocokan berdasarkan kompetensi, pengalaman dan aspirasi karier.",
    ikon: "target",
  },
  {
    judul: "Pendampingan Rekrutmen",
    deskripsi:
      "Informasi tahapan seleksi, wawancara, dan penawaran kerja apabila tersedia.",
    ikon: "orang",
  },
  {
    judul: "Privasi & Kerahasiaan",
    deskripsi:
      "Profil kandidat diteruskan kepada perusahaan sesuai persetujuan dan ketentuan yang berlaku.",
    ikon: "kunci",
  },
];

export const bidangKeahlianKandidat: BidangKeahlian[] = [
  {
    judul: "Finance & Accounting",
    bidang: "Accounting, tax, financial planning",
    ikon: "bank",
  },
  {
    judul: "Human Resources",
    bidang: "HR, recruitment, GA",
    ikon: "orang",
  },
  {
    judul: "Engineering & Manufacturing",
    bidang: "Produksi, QC/QA, maintenance",
    ikon: "pabrik",
  },
  {
    judul: "IT & Technology",
    bidang: "Developer, IT support, data",
    ikon: "layar",
  },
  {
    judul: "Sales & Marketing",
    bidang: "Sales, branding, business development",
    ikon: "grafik",
  },
  {
    judul: "Language Specialist",
    bidang: "Interpreter, translator, liaison",
    ikon: "bahasa",
  },
  {
    judul: "Logistics & Supply Chain",
    bidang: "Purchasing, warehouse, export import",
    ikon: "kotak",
  },
  {
    judul: "Administration & Business Support",
    bidang: "Administrasi, legal, sekretariat",
    ikon: "tas",
  },
  {
    judul: "Management & Executive",
    bidang: "Supervisor, manager, general manager",
    ikon: "target",
  },
];

export const daftarLowongan: LowonganKerja[] = [
  {
    kategori: "Bahasa & Administrasi",
    tipe: "Full-time",
    posisi: "Staf Bahasa Jepang",
    lokasi: "Cikarang, Jawa Barat",
    gaji: "Rp8–12 juta",
  },
  {
    kategori: "Bahasa & Administrasi",
    tipe: "Full-time",
    posisi: "Staf Bahasa Mandarin",
    lokasi: "Jakarta Utara",
    gaji: "Rp9–14 juta",
  },
  {
    kategori: "Manufaktur",
    tipe: "Full-time",
    posisi: "Japanese Interpreter",
    lokasi: "Karawang, Jawa Barat",
    gaji: "Rp10–15 juta",
  },
  {
    kategori: "Finance",
    tipe: "Full-time",
    posisi: "Accounting Staff",
    lokasi: "Surakarta, Jawa Tengah",
    gaji: "Rp3,5–5,5 juta",
  },
  {
    kategori: "Human Resources",
    tipe: "Full-time",
    posisi: "HR Supervisor",
    lokasi: "Semarang, Jawa Tengah",
    gaji: "Rp6–9 juta",
  },
  {
    kategori: "Engineering",
    tipe: "Full-time",
    posisi: "Quality Control Engineer",
    lokasi: "Bekasi, Jawa Barat",
    gaji: "Rp7–10 juta",
  },
  {
    kategori: "Teknologi",
    tipe: "Full-time",
    posisi: "IT Support Specialist",
    lokasi: "Jakarta Selatan",
    gaji: "Rp7–11 juta",
  },
  {
    kategori: "Sales & Marketing",
    tipe: "Full-time",
    posisi: "Sales Executive",
    lokasi: "Surabaya, Jawa Timur",
    gaji: "Rp5,5–8 juta",
  },
  {
    kategori: "Supply Chain",
    tipe: "Full-time",
    posisi: "Purchasing Staff",
    lokasi: "Tangerang, Banten",
    gaji: "Rp6–8,5 juta",
  },
  {
    kategori: "Manufaktur",
    tipe: "Full-time",
    posisi: "Production Manager",
    lokasi: "Karawang, Jawa Barat",
    gaji: "Rp18–26 juta",
  },
];

export const langkahKandidat: LangkahKandidat[] = [
  {
    judul: "Daftarkan profil",
    deskripsi:
      "Siapkan CV terbaru dan sampaikan bidang serta posisi yang diminati.",
  },
  {
    judul: "Pencocokan profil",
    deskripsi: "Tim meninjau profil berdasarkan kebutuhan posisi yang tersedia.",
  },
  {
    judul: "Seleksi & wawancara",
    deskripsi:
      "Jika sesuai, kandidat dihubungi untuk tahapan seleksi dan wawancara.",
  },
  {
    judul: "Penawaran & penempatan",
    deskripsi: "Jika lolos, perusahaan pengguna menyampaikan penawaran kerja.",
  },
];

export const faqKandidat: PertanyaanUmum[] = [
  {
    tanya: "Apakah saya harus menguasai bahasa asing?",
    jawab:
      "Tidak. Kemampuan bahasa asing hanya menjadi persyaratan pada posisi tertentu.",
  },
  {
    tanya: "Apakah pendaftaran dikenakan biaya?",
    jawab:
      "Tidak. Pendaftaran dan biaya penempatan kandidat pada layanan ini tidak dipungut dari pencari kerja.",
  },
  {
    tanya: "Bolehkah mendaftar jika masih bekerja?",
    jawab:
      "Ya. Anda dapat mendaftarkan profil dan mendiskusikan peluang karier yang relevan secara rahasia.",
  },
  {
    tanya: "Apakah pendaftaran menjamin saya mendapatkan pekerjaan?",
    jawab:
      "Tidak. Proses bergantung pada kebutuhan perusahaan, kesesuaian profil, dan hasil seleksi.",
  },
  {
    tanya: "Dokumen apa yang diperlukan?",
    jawab:
      "CV terbaru. Sertifikat kompetensi dan bahasa dapat disertakan jika relevan; tidak wajib untuk pendaftaran awal.",
  },
];
