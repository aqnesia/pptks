"use client";

import type { FormEvent } from "react";
import { useCallback, useRef, useState } from "react";
import {
  BATAS_KOLOM,
  bersihkanInputTelepon,
  formatInputRentangRupiah,
  POLA_EMAIL,
  POLA_RENTANG_RUPIAH,
  POLA_TELEPON,
  rapikanRentangRupiah,
} from "@/data/validasi-formulir";
import { kirimDataFormulir } from "./kirim-formulir-klien";
import { RecaptchaV2 } from "./recaptcha-v2";

export function FormulirPerusahaan() {
  const formulirRef = useRef<HTMLFormElement>(null);
  const [telepon, setTelepon] = useState("");
  const [gaji, setGaji] = useState("");
  const [catatan, setCatatan] = useState("");
  const [status, setStatus] = useState("");
  const [galat, setGalat] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [resetCaptcha, setResetCaptcha] = useState(0);

  const tanganiToken = useCallback((token: string) => {
    setRecaptchaToken(token);
    if (token) setGalat("");
  }, []);

  async function tanganiKirim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulir = event.currentTarget;

    if (!formulir.checkValidity()) {
      const elemenSalah = formulir.querySelector<HTMLElement>(":invalid");
      let pesanSalah =
        "Mohon lengkapi semua kolom wajib dan centang persetujuan terlebih dahulu.";

      if (elemenSalah?.id === "email") {
        pesanSalah = "Format email perusahaan tidak valid (wajib menggunakan @).";
      } else if (elemenSalah?.id === "phone") {
        pesanSalah = "Nomor telepon wajib angka 8 sampai 14 digit.";
      }

      setGalat(pesanSalah);
      setStatus("");
      elemenSalah?.focus();
      return;
    }

    const emailNilai =
      formulir.querySelector<HTMLInputElement>("#email")?.value.trim() || "";
    if (!POLA_EMAIL.test(emailNilai)) {
      setGalat("Format email perusahaan tidak valid (wajib menggunakan @).");
      setStatus("");
      formulir.querySelector<HTMLInputElement>("#email")?.focus();
      return;
    }

    if (!POLA_TELEPON.test(telepon)) {
      setGalat("Nomor telepon wajib angka 8 sampai 14 digit.");
      setStatus("");
      formulir.querySelector<HTMLInputElement>("#phone")?.focus();
      return;
    }

    const gajiBersih = rapikanRentangRupiah(gaji);
    if (gajiBersih && !POLA_RENTANG_RUPIAH.test(gajiBersih)) {
      setGalat(
        "Format rentang gaji harus dalam Rupiah, contoh: Rp. 18.000.000."
      );
      setStatus("");
      formulir.querySelector<HTMLInputElement>("#salary")?.focus();
      return;
    }
    if (gajiBersih !== gaji) {
      setGaji(gajiBersih);
    }

    if (!recaptchaToken) {
      setGalat(
        "Mohon centang kotak verifikasi 'Saya bukan robot' terlebih dahulu."
      );
      setStatus("");
      return;
    }

    setGalat("");
    setStatus("");
    setSedangMengirim(true);

    try {
      const hasil = await kirimDataFormulir({
        jenis: "perusahaan",
        formulir,
        recaptchaToken,
      });

      if (hasil.ok) {
        setStatus(hasil.pesan);
        formulir.reset();
        setTelepon("");
        setGaji("");
        setCatatan("");
        setResetCaptcha((nilai) => nilai + 1);
      } else {
        setGalat(hasil.pesan);
        setResetCaptcha((nilai) => nilai + 1);
      }
    } catch {
      setGalat("Koneksi terputus saat mengirim permintaan. Silakan coba lagi.");
      setResetCaptcha((nilai) => nilai + 1);
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <div className="kartu-formulir">
      <h3>Permintaan Rekrutmen</h3>
      <p style={{ marginTop: "8px" }}>
        Isi formulir di bawah ini untuk mengirim permintaan konsultasi rekrutmen
        langsung ke tim kami.
      </p>

      <form
        ref={formulirRef}
        aria-labelledby="judul-kontak-perusahaan"
        className="grid-formulir grid-formulir-3"
        noValidate
        onChange={() => {
          if (galat) setGalat("");
        }}
        onSubmit={tanganiKirim}
      >
        <div aria-hidden="true" className="tersembunyi-visual">
          <label htmlFor="hp-company">Jangan diisi</label>
          <input
            autoComplete="off"
            id="hp-company"
            name="website"
            tabIndex={-1}
            type="text"
          />
        </div>

        <div>
          <label htmlFor="company">Nama perusahaan *</label>
          <input
            autoComplete="organization"
            id="company"
            maxLength={BATAS_KOLOM.perusahaan}
            name="company"
            placeholder="PT ..."
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="pic">Nama PIC *</label>
          <input
            autoComplete="name"
            id="pic"
            maxLength={BATAS_KOLOM.pic}
            name="pic"
            placeholder="Nama lengkap"
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="email">Email perusahaan *</label>
          <input
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect="off"
            id="email"
            maxLength={BATAS_KOLOM.email}
            name="email"
            placeholder="nama@perusahaan.com"
            required
            spellCheck={false}
            type="email"
          />
        </div>

        <div>
          <label htmlFor="phone">Nomor telepon *</label>
          <input
            autoComplete="tel"
            id="phone"
            inputMode="numeric"
            maxLength={BATAS_KOLOM.teleponMaks}
            minLength={BATAS_KOLOM.teleponMin}
            name="phone"
            pattern="\d{8,14}"
            placeholder="08..."
            required
            type="tel"
            value={telepon}
            onChange={(event) =>
              setTelepon(bersihkanInputTelepon(event.target.value))
            }
          />
        </div>

        <div>
          <label htmlFor="position">Posisi yang dibutuhkan *</label>
          <input
            id="position"
            maxLength={BATAS_KOLOM.posisi}
            name="position"
            placeholder="Contoh: Finance Manager"
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="count">Jumlah kebutuhan *</label>
          <input
            defaultValue="1"
            id="count"
            inputMode="numeric"
            min={1}
            name="count"
            placeholder="1"
            required
            type="number"
          />
        </div>

        <div>
          <label htmlFor="location">Lokasi kerja *</label>
          <input
            id="location"
            maxLength={BATAS_KOLOM.lokasi}
            name="location"
            placeholder="Kota / Kabupaten"
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="level">Level jabatan *</label>
          <select id="level" name="level" required defaultValue="">
            <option value="">Pilih</option>
            <option value="Professional Staff">Professional Staff</option>
            <option value="Specialist">Specialist</option>
            <option value="Supervisor">Supervisor</option>
            <option value="Manager">Manager</option>
            <option value="Executive">Executive</option>
          </select>
        </div>

        <div>
          <label htmlFor="salary">Rentang gaji (opsional)</label>
          <input
            id="salary"
            inputMode="text"
            maxLength={BATAS_KOLOM.gaji}
            name="salary"
            placeholder="Rp. 18.000.000"
            type="text"
            value={gaji}
            onBlur={() => setGaji((sebelum) => rapikanRentangRupiah(sebelum))}
            onChange={(event) =>
              setGaji((sebelum) =>
                formatInputRentangRupiah(event.target.value, sebelum)
              )
            }
          />
        </div>

        <div className="penuh">
          <label htmlFor="language">Bahasa asing (opsional)</label>
          <input
            id="language"
            maxLength={BATAS_KOLOM.bahasa}
            name="language"
            placeholder="Jika dibutuhkan"
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="note">Deskripsi kebutuhan</label>
          <textarea
            aria-describedby="hitung-note"
            id="note"
            maxLength={BATAS_KOLOM.deskripsi}
            name="note"
            placeholder="Kompetensi, pengalaman, target waktu dan persyaratan lainnya"
            value={catatan}
            onChange={(event) => setCatatan(event.target.value)}
          />
          <div className="penghitung-karakter" id="hitung-note">
            {catatan.length} / {BATAS_KOLOM.deskripsi} karakter
          </div>
        </div>

        <label className="persetujuan penuh">
          <input name="persetujuan" required type="checkbox" />
          <span>
            Saya menyetujui penggunaan data kontak untuk menindaklanjuti
            permintaan ini.
          </span>
        </label>

        <RecaptchaV2
          resetCounter={resetCaptcha}
          onTokenChange={tanganiToken}
        />

        <button
          className="tombol tombol-utama penuh"
          disabled={sedangMengirim}
          type="submit"
        >
          {sedangMengirim ? "Mengirim Permintaan..." : "Kirim Permintaan →"}
        </button>
      </form>

      {galat ? (
        <p className="pesan-galat" role="alert">
          {galat}
        </p>
      ) : null}

      <p aria-live="polite" className="status-formulir" role="status">
        {status}
      </p>
    </div>
  );
}
