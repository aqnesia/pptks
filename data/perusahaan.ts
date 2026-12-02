export type JenisIkon =
  | "lokasi"
  | "perisai"
  | "bahasa"
  | "centang"
  | "tas"
  | "target"
  | "orang"
  | "grafik"
  | "peringatan"
  | "pabrik"
  | "kotak"
  | "hati"
  | "bank"
  | "layar"
  | "kunci";

export interface FaktaUtama {
  judul: string;
  deskripsi: string;
  ikon: JenisIkon;
}

export interface LayananRekrutmen {
  nomor: string;
  judul: string;
  deskripsi: string;
  tag: string[];
  ikon: JenisIkon;
}

export interface LevelJabatan {
  judul: string;
  label: string;
  deskripsi: string;
  contohPosisi: string[];
}

export interface SektorIndustri {
  nomor: string;
  judul: string;
  bidang: string;
  ikon: JenisIkon;
}

export interface DetailBahasa {
  nama: string;
  peran: string;
  sertifikasi: string;
}

export interface LangkahProses {
  nomor: string;
  judul: string;
  subjudul: string;
  deskripsi: string;
}

export interface PertanyaanUmum {
  tanya: string;
  jawab: string;
  tautanSumber?: {
    label: string;
    href: string;
  };
}

export interface DataPartner {
  kode: string;
  nama: string;
  tautan: string;
  logo: string;
  alt: string;
  lebar: number;
  tinggi: number;
}

export const faktaPerusahaan: FaktaUtama[] = [
  {
    judul: "Seluruh Indonesia",
    deskripsi: "Jangkauan layanan nasional",
    ikon: "lokasi",
  },
  {
    judul: "Berizin Resmi",
    deskripsi: "Kementerian Ketenagakerjaan",
    ikon: "perisai",
  },
  {
    judul: "Multibahasa",
    deskripsi: "Layanan penyediaan staf bilingual",
    ikon: "bahasa",
  },
  {
    judul: "Bergaransi",
    deskripsi: "Penggantian kandidat",
    ikon: "centang",
  },
];

export const daftarLayanan: LayananRekrutmen[] = [
  {
    nomor: "01",
    judul: "Professional Recruitment",
    deskripsi:
      "Pencarian staf profesional berpengalaman untuk mendukung berbagai fungsi bisnis.",
    tag: ["Finance", "HR", "Sales", "Marketing"],
    ikon: "tas",
  },
  {
    nomor: "02",
    judul: "Specialist Recruitment",
    deskripsi:
      "Pencarian tenaga ahli dengan kompetensi teknis dan keahlian khusus.",
    tag: ["Engineering", "IT", "Quality", "HSE"],
    ikon: "target",
  },
  {
    nomor: "03",
    judul: "Executive Search & Headhunting",
    deskripsi:
      "Pencarian aktif dan rahasia untuk posisi manajerial dan kepemimpinan.",
    tag: ["Manager", "GM", "Director", "C-Level"],
    ikon: "orang",
  },
  {
    nomor: "04",
    judul: "Corporate Project Hiring",
    deskripsi:
      "Rekrutmen beberapa posisi untuk kebutuhan proyek, pembukaan cabang, atau ekspansi.",
    tag: ["Ekspansi", "Proyek", "Tim baru"],
    ikon: "grafik",
  },
];

export const daftarLevelJabatan: LevelJabatan[] = [
  {
    judul: "Executive",
    label: "Direksi & C-Level",
    deskripsi:
      "Pencarian eksekutif untuk posisi strategis dan kepemimpinan perusahaan.",
    contohPosisi: ["CEO", "COO", "CFO", "Director"],
  },
  {
    judul: "Management",
    label: "Manajemen",
    deskripsi: "Rekrutmen pemimpin unit bisnis dan fungsi organisasi.",
    contohPosisi: ["General Manager", "Senior Manager", "Manager"],
  },
  {
    judul: "Supervisory",
    label: "Supervisor & Team Leader",
    deskripsi: "Penempatan profesional untuk pengawasan tim dan operasional.",
    contohPosisi: ["Supervisor", "Team Leader", "Foreman"],
  },
  {
    judul: "Specialist",
    label: "Tenaga Ahli",
    deskripsi:
      "Pencarian tenaga ahli dengan kompetensi teknis dan keahlian khusus.",
    contohPosisi: [
      "Engineer",
      "IT Specialist",
      "Legal Specialist",
      "Interpreter",
      "Tax Specialist",
    ],
  },
  {
    judul: "Professional Staff",
    label: "Staf Profesional",
    deskripsi: "Penempatan staf profesional di berbagai fungsi bisnis.",
    contohPosisi: [
      "HR Staff",
      "Accounting",
      "Sales",
      "Marketing",
      "Administration",
      "Purchasing",
    ],
  },
];

export const daftarIndustri: SektorIndustri[] = [
  {
    nomor: "01",
    judul: "Manufaktur",
    bidang: "Produksi, engineering, QC/QA, maintenance",
    ikon: "pabrik",
  },
  {
    nomor: "02",
    judul: "FMCG & Retail",
    bidang: "Sales, marketing, supply chain",
    ikon: "kotak",
  },
  {
    nomor: "03",
    judul: "Konstruksi",
    bidang: "Project manager, site manager, civil engineer",
    ikon: "tas",
  },
  {
    nomor: "04",
    judul: "Energi & Pertambangan",
    bidang: "HSE, procurement, technical specialist",
    ikon: "target",
  },
  {
    nomor: "05",
    judul: "Kesehatan",
    bidang: "Manajemen dan fungsi pendukung",
    ikon: "hati",
  },
  {
    nomor: "06",
    judul: "Keuangan & Perbankan",
    bidang: "Finance, accounting, tax, relationship manager",
    ikon: "bank",
  },
  {
    nomor: "07",
    judul: "Teknologi & IT",
    bidang: "Developer, IT support, data specialist",
    ikon: "layar",
  },
  {
    nomor: "08",
    judul: "Logistik & Perdagangan",
    bidang: "Export import, logistics, purchasing",
    ikon: "kotak",
  },
  {
    nomor: "09",
    judul: "Jasa Profesional",
    bidang: "HR, legal, administrasi, business development",
    ikon: "orang",
  },
];

export const daftarBahasa: DetailBahasa[] = [
  {
    nama: "Jepang",
    peran: "Japanese Interpreter, Liaison Officer, Engineer, HR & GA",
    sertifikasi: "JLPT atau bukti kompetensi lain sesuai kebutuhan jabatan.",
  },
  {
    nama: "Inggris",
    peran: "Export Manager, Finance Manager, Business Development",
    sertifikasi: "TOEIC, TOEFL, IELTS atau evaluasi komunikasi sesuai kebutuhan.",
  },
  {
    nama: "Mandarin",
    peran: "Mandarin Interpreter, Purchasing, Production Coordinator",
    sertifikasi: "HSK atau evaluasi komunikasi sesuai kebutuhan.",
  },
  {
    nama: "Korea",
    peran: "Korean Interpreter, GA, Production Coordinator",
    sertifikasi: "TOPIK atau evaluasi komunikasi sesuai kebutuhan.",
  },
  {
    nama: "Lainnya",
    peran: "Technical Translator, Regional Business Development",
    sertifikasi: "Ketersediaan kandidat dan asesmen dikonfirmasi saat konsultasi.",
  },
];

export const langkahProsesRekrutmen: LangkahProses[] = [
  {
    nomor: "1",
    judul: "Analisis kebutuhan perusahaan",
    subjudul: "Konsultasi dan pemetaan posisi",
    deskripsi:
      "Kami memahami kebutuhan jabatan, kompetensi, pengalaman, lokasi kerja, rentang remunerasi, dan target waktu rekrutmen Anda.",
  },
  {
    nomor: "2",
    judul: "Pencarian kandidat",
    subjudul: "Pencarian aktif dan jaringan profesional",
    deskripsi:
      "Kami mencari kandidat melalui publikasi lowongan, basis data, jaringan profesional, dan pendekatan langsung (headhunting) sesuai kebutuhan posisi.",
  },
  {
    nomor: "3",
    judul: "Seleksi dan asesmen",
    subjudul: "Evaluasi kompetensi dan kesesuaian",
    deskripsi:
      "Kami mengevaluasi profil, pengalaman, kompetensi, dan kesesuaian kandidat. Asesmen tambahan dan verifikasi referensi dilakukan sesuai kebutuhan jabatan.",
  },
  {
    nomor: "4",
    judul: "Rekomendasi kandidat",
    subjudul: "Daftar kandidat terpilih",
    deskripsi:
      "Anda menerima profil kandidat terpilih. Kami mendampingi koordinasi wawancara dan proses evaluasi bersama tim perekrut perusahaan Anda.",
  },
  {
    nomor: "5",
    judul: "Penawaran, penempatan dan garansi",
    subjudul: "Pendampingan hingga kandidat bekerja",
    deskripsi:
      "Kami mendampingi proses penawaran kerja hingga kandidat mulai bekerja. Pemantauan dan garansi penggantian berlaku sesuai perjanjian kerja sama.",
  },
];

export const poinGaransi = [
  {
    judul: "Apa yang dijamin",
    isi: "Pencarian kandidat pengganti tanpa biaya rekrutmen tambahan apabila kandidat mengundurkan diri dalam masa garansi, sesuai ketentuan perjanjian kerja sama.",
  },
  {
    judul: "Berapa lama",
    isi: "Periode garansi 60–90 hari sejak kandidat mulai bekerja. Durasi yang berlaku ditetapkan dalam perjanjian kerja sama.",
  },
  {
    judul: "Bagaimana prosesnya",
    isi: "Perusahaan menghubungi tim AQNESIA untuk menyampaikan permintaan penggantian. Proses pencarian pengganti dilakukan sesuai syarat dan ketentuan yang disepakati.",
  },
];

export const daftarPartner: DataPartner[] = [
  {
    kode: "UNS",
    nama: "Universitas Sebelas Maret",
    tautan: "https://uns.ac.id/",
    logo: "/assets/logo/logo uns.png",
    alt: "Logo Universitas Sebelas Maret",
    lebar: 366,
    tinggi: 137,
  },
  {
    kode: "UMS",
    nama: "Universitas Muhammadiyah Surakarta",
    tautan: "https://www.ums.ac.id/",
    logo: "/assets/logo/logo ums.jpg",
    alt: "Logo Universitas Muhammadiyah Surakarta",
    lebar: 1477,
    tinggi: 532,
  },
  {
    kode: "LPK AQNESIA",
    nama: "LPK AQNESIA GLOBAL SOLO",
    tautan: "https://lpkaqnesia.com/",
    logo: "/assets/logo/logo lpk aqnesia-warna-2.png",
    alt: "Logo LPK AQNESIA GLOBAL SOLO",
    lebar: 2941,
    tinggi: 1440,
  },
];

export const faqPerusahaan: PertanyaanUmum[] = [
  {
    tanya: "Apa yang dimaksud dengan PPTKS atau LPTKS?",
    jawab:
      "Menurut Pasal 1 Permenaker Nomor 18 Tahun 2024 tentang Penempatan Tenaga Kerja Dalam Negeri, PPTKS adalah \"badan usaha yang berbadan hukum yang telah memperoleh perizinan berusaha untuk menyelenggarakan pelayanan PTKDN.\" Lembaga penempatan tenaga kerja swasta merupakan kategori pelaksana yang mencakup PPTKS.",
    tautanSumber: {
      label: "Sumber: JDIH Kemnaker",
      href: "https://jdih.kemnaker.go.id/peraturan/detail/2622/peraturan-menteri-ketenagakerjaan-nomor-18-tahun-2024",
    },
  },
  {
    tanya:
      "Bagaimana ketentuan biaya layanan dan garansi penggantian kandidat?",
    jawab:
      "Biaya layanan ditentukan berdasarkan kebutuhan posisi dan ruang lingkup pencarian. Skema biaya serta durasi dan ketentuan garansi dituangkan dalam perjanjian kerja sama sebelum proses dimulai.",
  },
  {
    tanya:
      "Informasi apa yang perlu disiapkan untuk memulai proses rekrutmen?",
    jawab:
      "Siapkan nama posisi, jumlah kebutuhan, lokasi kerja, kompetensi dan pengalaman yang dipersyaratkan, kisaran remunerasi, serta target waktu penempatan. Tim kami akan membantu menyusun kebutuhan pencarian melalui sesi konsultasi.",
  },
];
