import { NextResponse } from "next/server";
import { Resend } from "resend";

type JenisFormulir = "perusahaan" | "kandidat";

interface DefinisiKolom {
  kunci: string;
  label: string;
  wajib?: boolean;
  maks?: number;
}

const kolomPerusahaan: DefinisiKolom[] = [
  { kunci: "company", label: "Nama Perusahaan", wajib: true, maks: 150 },
  { kunci: "pic", label: "Nama PIC", wajib: true, maks: 120 },
  { kunci: "email", label: "Email Perusahaan", wajib: true, maks: 160 },
  { kunci: "phone", label: "Nomor Telepon", wajib: true, maks: 40 },
  { kunci: "position", label: "Posisi Dibutuhkan", wajib: true, maks: 150 },
  { kunci: "count", label: "Jumlah Kebutuhan", wajib: true, maks: 20 },
  { kunci: "location", label: "Lokasi Kerja", wajib: true, maks: 120 },
  { kunci: "level", label: "Level Jabatan", wajib: true, maks: 60 },
  { kunci: "salary", label: "Rentang Gaji", maks: 80 },
  { kunci: "language", label: "Bahasa Asing", maks: 120 },
  { kunci: "note", label: "Deskripsi Kebutuhan", maks: 2000 },
];

const kolomKandidat: DefinisiKolom[] = [
  { kunci: "name", label: "Nama Lengkap", wajib: true, maks: 120 },
  { kunci: "email", label: "Email", wajib: true, maks: 160 },
  { kunci: "phone", label: "Nomor Telepon", wajib: true, maks: 40 },
  { kunci: "city", label: "Domisili", wajib: true, maks: 120 },
  { kunci: "field", label: "Bidang Keahlian", wajib: true, maks: 100 },
  { kunci: "position", label: "Posisi Diminati", wajib: true, maks: 150 },
  { kunci: "experience", label: "Pengalaman Kerja", wajib: true, maks: 60 },
  { kunci: "salary", label: "Ekspektasi Gaji", maks: 80 },
  { kunci: "language", label: "Bahasa Asing", maks: 120 },
  { kunci: "notes", label: "Ringkasan Profil", maks: 2000 },
];

const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bersihkanBaris(nilai: unknown, maks = 200): string {
  if (typeof nilai !== "string") return "";
  return nilai.replace(/[\r\n]+/g, " ").trim().slice(0, maks);
}

function bersihkanTeks(nilai: unknown, maks = 2000): string {
  if (typeof nilai !== "string") return "";
  return nilai.trim().slice(0, maks);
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

export async function POST(request: Request) {
  let badan: Record<string, unknown>;
  try {
    badan = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, pesan: "Format data permintaan tidak valid." },
      { status: 400 }
    );
  }

  // Honeypot anti-bot: jika terisi bot, abaikan diam-diam
  if (bersihkanBaris(badan.website, 100)) {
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

  const recaptchaToken = bersihkanTeks(badan.recaptchaToken, 4096);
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
    const nilai = adalahCatatan
      ? bersihkanTeks(dataMentah[kolom.kunci], kolom.maks)
      : bersihkanBaris(dataMentah[kolom.kunci], kolom.maks);

    if (kolom.wajib && !nilai) {
      return NextResponse.json(
        { ok: false, pesan: `Kolom "${kolom.label}" wajib diisi.` },
        { status: 400 }
      );
    }

    nilaiTervalidasi.push({ label: kolom.label, nilai: nilai || "-" });
  }

  const emailPengirim = bersihkanBaris(dataMentah.email, 160);
  if (!polaEmail.test(emailPengirim)) {
    return NextResponse.json(
      { ok: false, pesan: "Format alamat email tidak valid." },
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
      ? `Permintaan Rekrutmen - ${bersihkanBaris(dataMentah.company, 100)}`
      : `Pendaftaran Kandidat - ${bersihkanBaris(dataMentah.name, 100)}`;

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
