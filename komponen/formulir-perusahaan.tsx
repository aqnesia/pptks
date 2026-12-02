"use client";

import type { FormEvent } from "react";
import { useCallback, useRef, useState } from "react";
import { kirimDataFormulir } from "./kirim-formulir-klien";
import { RecaptchaV2 } from "./recaptcha-v2";

export function FormulirPerusahaan() {
  const formulirRef = useRef<HTMLFormElement>(null);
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
      setGalat(
        "Mohon lengkapi semua kolom wajib dan centang persetujuan terlebih dahulu."
      );
      setStatus("");
      elemenSalah?.focus();
      return;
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
            inputMode="tel"
            name="phone"
            placeholder="08..."
            required
            type="tel"
          />
        </div>

        <div>
          <label htmlFor="position">Posisi yang dibutuhkan *</label>
          <input
            id="position"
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
            name="salary"
            placeholder="Rp..."
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="language">Bahasa asing (opsional)</label>
          <input
            id="language"
            name="language"
            placeholder="Jika dibutuhkan"
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="note">Deskripsi kebutuhan</label>
          <textarea
            id="note"
            name="note"
            placeholder="Kompetensi, pengalaman, target waktu dan persyaratan lainnya"
          />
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
