import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  BATAS_KOLOM,
  POLA_EMAIL,
  POLA_RENTANG_RUPIAH,
  POLA_TELEPON,
  rapikanRentangRupiah,
} from "@/data/validasi-formulir";

type JenisFormulir = "perusahaan" | "kandidat";

interface DefinisiKolom {
  kunci: string;
  label: string;
  wajib?: boolean;
  maks: number;
}

const kolomPerusahaan: DefinisiKolom[] = [
  {
    kunci: "company",
    label: "Nama Perusahaan",
    wajib: true,
    maks: BATAS_KOLOM.perusahaan,
  },
  { kunci: "pic", label: "Nama PIC", wajib: true, maks: BATAS_KOLOM.pic },
  {
    kunci: "email",
    label: "Email Perusahaan",
    wajib: true,
    maks: BATAS_KOLOM.email,
  },
  {
    kunci: "phone",
    label: "Nomor Telepon",
    wajib: true,
    maks: BATAS_KOLOM.teleponMaks,
  },
  {
    kunci: "position",
    label: "Posisi Dibutuhkan",
    wajib: true,
    maks: BATAS_KOLOM.posisi,
  },
  {
    kunci: "count",
    label: "Jumlah Kebutuhan",
    wajib: true,
    maks: BATAS_KOLOM.jumlah,
  },
  {
    kunci: "location",
    label: "Lokasi Kerja",
    wajib: true,
    maks: BATAS_KOLOM.lokasi,
  },
  {
    kunci: "level",
    label: "Level Jabatan",
    wajib: true,
    maks: BATAS_KOLOM.level,
  },
  { kunci: "salary", label: "Rentang Gaji", maks: BATAS_KOLOM.gaji },
  { kunci: "language", label: "Bahasa Asing", maks: BATAS_KOLOM.bahasa },
  {
    kunci: "note",
    label: "Deskripsi Kebutuhan",
    maks: BATAS_KOLOM.deskripsi,
  },
];

const kolomKandidat: DefinisiKolom[] = [
  {
    kunci: "name",
    label: "Nama Lengkap",
    wajib: true,
    maks: BATAS_KOLOM.namaLengkap,
  },
  { kunci: "email", label: "Email", wajib: true, maks: BATAS_KOLOM.email },
  {
    kunci: "phone",
    label: "Nomor Telepon",
    wajib: true,
    maks: BATAS_KOLOM.teleponMaks,
  },
  { kunci: "city", label: "Domisili", wajib: true, maks: BATAS_KOLOM.lokasi },
  {
    kunci: "field",
    label: "Bidang Keahlian",
    wajib: true,
    maks: BATAS_KOLOM.bidang,
  },
  {
    kunci: "position",
    label: "Posisi Diminati",
    wajib: true,
    maks: BATAS_KOLOM.posisi,
  },
  {
    kunci: "experience",
    label: "Pengalaman Kerja",
    wajib: true,
    maks: BATAS_KOLOM.pengalaman,
  },
  { kunci: "salary", label: "Ekspektasi Gaji", maks: BATAS_KOLOM.gaji },
  { kunci: "language", label: "Bahasa Asing", maks: BATAS_KOLOM.bahasa },
  {
    kunci: "notes",
    label: "Ringkasan Profil",
    maks: BATAS_KOLOM.deskripsi,
  },
];

function bersihkanBaris(nilai: unknown): string {
  if (typeof nilai !== "string") return "";
  return nilai.replace(/[\r\n]+/g, " ").trim();
}

function bersihkanTeks(nilai: unknown): string {
  if (typeof nilai !== "string") return "";
  return nilai.trim();
}

function escapeHtml(teks: string): string {
  return teks
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifikasiRecaptcha(token: string): Promise<{
  lolos: boolean;
  konfigurasiAda: boolean;
}> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (!secretKey) {
    return { lolos: false, konfigurasiAda: false };
  }

  const parameter = new URLSearchParams({
    secret: secretKey,
    response: token,
  });

  const respon = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: parameter.toString(),
      signal: AbortSignal.timeout(8000),
    }
  );

  if (!respon.ok) {
    return { lolos: false, konfigurasiAda: true };
  }

  const hasil = (await respon.json()) as { success?: boolean };
  return { lolos: Boolean(hasil.success), konfigurasiAda: true };
}

const BATAS_BODY_BYTE = 16384;
const JENDELA_RATE_LIMIT_MS = 60_000;
const MAKS_PERMINTAAN_PER_JENDELA = 5;

const catatanRateLimit = new Map<string, { jumlah: number; resetPada: number }>();

function ambilIpKlien(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const ipPertama = forwarded.split(",")[0]?.trim();
    if (ipPertama) return ipPertama;
  }
  return request.headers.get("x-real-ip")?.trim() || "tidak-diketahui";
}

function periksaBatasPermintaan(ip: string): {
  diizinkan: boolean;
  tungguDetik: number;
} {
  const sekarang = Date.now();

  if (catatanRateLimit.size > 1000) {
    for (const [kunci, data] of catatanRateLimit.entries()) {
      if (data.resetPada <= sekarang) {
        catatanRateLimit.delete(kunci);
      }
    }
  }

  const entri = catatanRateLimit.get(ip);
  if (!entri || entri.resetPada <= sekarang) {
    catatanRateLimit.set(ip, {
      jumlah: 1,
      resetPada: sekarang + JENDELA_RATE_LIMIT_MS,
    });
    return { diizinkan: true, tungguDetik: 0 };
  }

  if (entri.jumlah >= MAKS_PERMINTAAN_PER_JENDELA) {
    const sisaDetik = Math.max(
      1,
      Math.ceil((entri.resetPada - sekarang) / 1000)
    );
    return { diizinkan: false, tungguDetik: sisaDetik };
  }

  entri.jumlah += 1;
  return { diizinkan: true, tungguDetik: 0 };
}

function periksaAsalPermintaan(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const urlOrigin = new URL(origin);
    const host =
      request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (host && urlOrigin.host === host) {
      return true;
    }
    return urlOrigin.origin === "https://pptks.aqnesia.com";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!periksaAsalPermintaan(request)) {
    return NextResponse.json(
      { ok: false, pesan: "Permintaan ditolak karena asal domain tidak valid." },
      { status: 403 }
    );
  }

  const ipKlien = ambilIpKlien(request);
  const batas = periksaBatasPermintaan(ipKlien);
  if (!batas.diizinkan) {
    return NextResponse.json(
      {
        ok: false,
        pesan: `Terlalu banyak percobaan pengiriman. Silakan coba lagi dalam ${batas.tungguDetik} detik.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(batas.tungguDetik) },
      }
    );
  }

  const panjangHeader = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(panjangHeader) && panjangHeader > BATAS_BODY_BYTE) {
    return NextResponse.json(
      { ok: false, pesan: "Ukuran data permintaan terlalu besar." },
      { status: 413 }
    );
  }

  let badan: Record<string, unknown>;
  try {
    const teksMentah = await request.text();
    if (teksMentah.length > BATAS_BODY_BYTE) {
      return NextResponse.json(
        { ok: false, pesan: "Ukuran data permintaan terlalu besar." },
        { status: 413 }
      );
    }
    badan = JSON.parse(teksMentah) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, pesan: "Format data permintaan tidak valid." },
      { status: 400 }
    );
  }

  // Honeypot anti-bot: jika terisi bot, abaikan diam-diam
  if (bersihkanBaris(badan.website)) {
    return NextResponse.json({
      ok: true,
      pesan: "Permintaan berhasil dikirim.",
    });
  }

  const jenis = badan.jenis as JenisFormulir;
  if (jenis !== "perusahaan" && jenis !== "kandidat") {
    return NextResponse.json(
      { ok: false, pesan: "Jenis formulir tidak dikenali." },
      { status: 400 }
    );
  }

  const recaptchaToken = bersihkanTeks(badan.recaptchaToken).slice(0, 4096);
  if (!recaptchaToken) {
    return NextResponse.json(
      {
        ok: false,
        pesan: "Mohon centang kotak verifikasi reCAPTCHA terlebih dahulu.",
      },
      { status: 400 }
    );
  }

  const dataMentah =
    badan.data && typeof badan.data === "object"
      ? (badan.data as Record<string, unknown>)
      : {};

  const daftarKolom = jenis === "perusahaan" ? kolomPerusahaan : kolomKandidat;
  const nilaiTervalidasi: Array<{ label: string; nilai: string }> = [];

  for (const kolom of daftarKolom) {
    const adalahCatatan = kolom.kunci === "note" || kolom.kunci === "notes";
    let nilai = adalahCatatan
      ? bersihkanTeks(dataMentah[kolom.kunci])
      : bersihkanBaris(dataMentah[kolom.kunci]);

    if (kolom.kunci === "salary") {
      nilai = rapikanRentangRupiah(nilai);
    }

    if (kolom.wajib && !nilai) {
      return NextResponse.json(
        { ok: false, pesan: `Kolom "${kolom.label}" wajib diisi.` },
        { status: 400 }
      );
    }

    if (nilai.length > kolom.maks) {
      return NextResponse.json(
        {
          ok: false,
          pesan: `Kolom "${kolom.label}" maksimal ${kolom.maks} karakter.`,
        },
        { status: 400 }
      );
    }

    if (kolom.kunci === "phone" && !POLA_TELEPON.test(nilai)) {
      return NextResponse.json(
        {
          ok: false,
          pesan:
            "Nomor telepon wajib angka 8 sampai 14 digit.",
        },
        { status: 400 }
      );
    }

    if (
      kolom.kunci === "count" &&
      (!/^\d{1,5}$/.test(nilai) || Number(nilai) < 1)
    ) {
      return NextResponse.json(
        { ok: false, pesan: "Jumlah kebutuhan minimal 1." },
        { status: 400 }
      );
    }

    if (
      kolom.kunci === "salary" &&
      nilai &&
      !POLA_RENTANG_RUPIAH.test(nilai)
    ) {
      return NextResponse.json(
        {
          ok: false,
          pesan:
            "Format gaji harus dalam Rupiah, contoh: Rp. 18.000.000 atau Rp. 10.000.000 - Rp. 18.000.000.",
        },
        { status: 400 }
      );
    }

    nilaiTervalidasi.push({ label: kolom.label, nilai: nilai || "-" });
  }

  const emailPengirim = bersihkanBaris(dataMentah.email);
  if (!POLA_EMAIL.test(emailPengirim)) {
    return NextResponse.json(
      { ok: false, pesan: "Format alamat email tidak valid (wajib menggunakan @)." },
      { status: 400 }
    );
  }

  try {
    const hasilCaptcha = await verifikasiRecaptcha(recaptchaToken);
    if (!hasilCaptcha.konfigurasiAda) {
      return NextResponse.json(
        {
          ok: false,
          pesan:
            "Kunci server reCAPTCHA (RECAPTCHA_SECRET_KEY) belum dikonfigurasi.",
        },
        { status: 503 }
      );
    }
    if (!hasilCaptcha.lolos) {
      return NextResponse.json(
        {
          ok: false,
          pesan:
            "Verifikasi reCAPTCHA gagal atau kedaluwarsa. Silakan centang ulang.",
        },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        pesan:
          "Gagal menghubungi layanan verifikasi reCAPTCHA. Silakan coba lagi.",
      },
      { status: 502 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        pesan:
          "Layanan email belum aktif karena RESEND_API_KEY belum diisi di pengaturan server.",
      },
      { status: 503 }
    );
  }

  const emailTujuan =
    process.env.TUJUAN_EMAIL_REKRUTMEN?.trim() ||
    "aqnesia.recruitment@gmail.com";
  const emailDari =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "AQNESIA Recruitment <onboarding@resend.dev>";

  const subjek =
    jenis === "perusahaan"
      ? `Permintaan Rekrutmen - ${bersihkanBaris(dataMentah.company).slice(0, 100)}`
      : `Pendaftaran Kandidat - ${bersihkanBaris(dataMentah.name).slice(0, 100)}`;

  const isiTeks = nilaiTervalidasi
    .map((item) => `${item.label}: ${item.nilai}`)
    .join("\n");

  const barisTabelHtml = nilaiTervalidasi
    .map(
      (item) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e2e2;font-weight:700;vertical-align:top;width:190px;">${escapeHtml(
          item.label
        )}</td><td style="padding:8px 12px;border:1px solid #e2e2e2;white-space:pre-line;">${escapeHtml(
          item.nilai
        )}</td></tr>`
    )
    .join("");

  const isiHtml = `<div style="font-family:Arial,sans-serif;color:#000000;max-width:680px;">
    <h2 style="margin:0 0 12px;font-size:20px;">${escapeHtml(subjek)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:14px;">${barisTabelHtml}</table>
  </div>`;

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: emailDari,
      to: [emailTujuan],
      replyTo: emailPengirim,
      subject: subjek,
      text: isiTeks,
      html: isiHtml,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          pesan: `Gagal mengirim email melalui Resend: ${error.message}`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      pesan:
        jenis === "perusahaan"
          ? "Permintaan rekrutmen berhasil dikirim. Tim kami akan segera menghubungi Anda."
          : "Profil kandidat berhasil dikirim. Tim rekrutmen kami akan meninjau data Anda.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        pesan: "Terjadi kendala saat mengirim email. Silakan coba lagi nanti.",
      },
      { status: 500 }
    );
  }
}
