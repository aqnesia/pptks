export const BATAS_KOLOM = {
  perusahaan: 255,
  pic: 100,
  namaLengkap: 100,
  email: 160,
  teleponMin: 8,
  teleponMaks: 14,
  posisi: 150,
  jumlah: 20,
  lokasi: 120,
  level: 60,
  bidang: 100,
  pengalaman: 60,
  gaji: 60,
  bahasa: 150,
  deskripsi: 2000,
} as const;

export const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const POLA_TELEPON = /^\d{8,14}$/;
export const POLA_RENTANG_RUPIAH =
  /^Rp\. \d{1,3}(?:\.\d{3})*(?: - Rp\. \d{1,3}(?:\.\d{3})*)?$/;

function formatRibuan(digit: string): string {
  const tanpaNolDepan = digit.replace(/^0+(?=\d)/, "");
  return tanpaNolDepan.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function bersihkanInputTelepon(nilai: string): string {
  return nilai.replace(/\D/g, "").slice(0, BATAS_KOLOM.teleponMaks);
}

export function formatInputRentangRupiah(
  nilaiBaru: string,
  nilaiLama = ""
): string {
  const memilikiPemisah = /[-–]/.test(nilaiBaru);

  if (!memilikiPemisah) {
    const digit = nilaiBaru.replace(/\D/g, "").slice(0, 12);
    if (!digit) return "";
    return `Rp. ${formatRibuan(digit)}`;
  }

  const indeksPemisah = nilaiBaru.search(/[-–]/);
  const bagianKiri = nilaiBaru.slice(0, indeksPemisah);
  const bagianKanan = nilaiBaru.slice(indeksPemisah + 1);

  const digitKiri = bagianKiri.replace(/\D/g, "").slice(0, 12);
  const digitKanan = bagianKanan.replace(/\D/g, "").slice(0, 12);

  if (!digitKiri) return "";

  const kiriTerformat = `Rp. ${formatRibuan(digitKiri)}`;

  if (digitKanan) {
    return `${kiriTerformat} - Rp. ${formatRibuan(digitKanan)}`;
  }

  const sedangMenghapus = nilaiBaru.length < nilaiLama.length;
  if (sedangMenghapus) {
    return kiriTerformat;
  }

  return `${kiriTerformat} - `;
}

export function rapikanRentangRupiah(nilai: string): string {
  const trimmed = nilai.trim();
  if (!trimmed) return "";
  return trimmed.replace(/\s*[-–]\s*$/, "").trim();
}
