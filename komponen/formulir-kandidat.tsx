"use client";

import type { FormEvent, RefObject } from "react";
import { useCallback, useState } from "react";
import { kirimDataFormulir } from "./kirim-formulir-klien";
import { RecaptchaV2 } from "./recaptcha-v2";

interface PropertiFormulirKandidat {
  posisiTerpilih: string;
  onUbahPosisi: (nilai: string) => void;
  inputPosisiRef: RefObject<HTMLInputElement | null>;
}

export function FormulirKandidat({
  posisiTerpilih,
  onUbahPosisi,
  inputPosisiRef,
}: PropertiFormulirKandidat) {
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
        "Mohon lengkapi semua kolom wajib dan centang persetujuan privasi."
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
        jenis: "kandidat",
        formulir,
        recaptchaToken,
      });

      if (hasil.ok) {
        setStatus(hasil.pesan);
        formulir.reset();
        onUbahPosisi("");
        setResetCaptcha((nilai) => nilai + 1);
      } else {
        setGalat(hasil.pesan);
        setResetCaptcha((nilai) => nilai + 1);
      }
    } catch {
      setGalat("Koneksi terputus saat mengirim pendaftaran. Silakan coba lagi.");
      setResetCaptcha((nilai) => nilai + 1);
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <div className="kartu-formulir">
      <h3>Profil Kandidat</h3>
      <p style={{ marginTop: "8px" }}>
        Isi formulir di bawah ini untuk mengirim profil Anda langsung ke tim
        rekrutmen kami.
      </p>

      <form
        aria-labelledby="judul-daftar-kandidat"
        className="grid-formulir"
        noValidate
        onSubmit={tanganiKirim}
      >
        <div aria-hidden="true" className="tersembunyi-visual">
          <label htmlFor="hp-candidate">Jangan diisi</label>
          <input
            autoComplete="off"
            id="hp-candidate"
            name="website"
            tabIndex={-1}
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="name">Nama lengkap *</label>
          <input
            autoComplete="name"
            id="name"
            name="name"
            placeholder="Nama lengkap"
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="email">Email *</label>
          <input
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect="off"
            id="email"
            name="email"
            placeholder="nama@email.com"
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
          <label htmlFor="city">Domisili *</label>
          <input
            autoComplete="address-level2"
            id="city"
            name="city"
            placeholder="Kota / Kabupaten"
            required
            type="text"
          />
        </div>

        <div>
          <label htmlFor="field">Bidang keahlian *</label>
          <select defaultValue="" id="field" name="field" required>
            <option value="">Pilih</option>
            <option value="Finance & Accounting">Finance &amp; Accounting</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Engineering & Manufacturing">
              Engineering &amp; Manufacturing
            </option>
            <option value="IT & Technology">IT &amp; Technology</option>
            <option value="Sales & Marketing">Sales &amp; Marketing</option>
            <option value="Logistics & Supply Chain">
              Logistics &amp; Supply Chain
            </option>
            <option value="Administration">Administration</option>
            <option value="Language Specialist">Language Specialist</option>
            <option value="Management">Management</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <div className="penuh">
          <label htmlFor="position">Posisi yang diminati *</label>
          <input
            ref={inputPosisiRef}
            id="position"
            name="position"
            placeholder="Contoh: HR Supervisor"
            required
            type="text"
            value={posisiTerpilih}
            onChange={(event) => onUbahPosisi(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="experience">Pengalaman kerja *</label>
          <select defaultValue="" id="experience" name="experience" required>
            <option value="">Pilih</option>
            <option value="Fresh Graduate">Fresh Graduate</option>
            <option value="Kurang dari 1 tahun">Kurang dari 1 tahun</option>
            <option value="1–3 tahun">1–3 tahun</option>
            <option value="3–5 tahun">3–5 tahun</option>
            <option value="5–10 tahun">5–10 tahun</option>
            <option value="Lebih dari 10 tahun">Lebih dari 10 tahun</option>
          </select>
        </div>

        <div>
          <label htmlFor="salary">Ekspektasi gaji (opsional)</label>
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
            placeholder="Bahasa dan tingkat kemampuan"
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="notes">Ringkasan profil (opsional)</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Keahlian utama, pengalaman, dan aspirasi karier"
          />
        </div>

        <p className="penuh catatan-formulir">
          CV dan sertifikat dapat diminta melalui email balasan tim rekrutmen
          setelah pendaftaran diterima.
        </p>

        <label className="persetujuan penuh">
          <input name="persetujuan" required type="checkbox" />
          <span>
            Saya telah membaca{" "}
            <a href="#privasi" style={{ textDecoration: "underline" }}>
              informasi privasi
            </a>{" "}
            dan menyetujui pemrosesan data untuk rekrutmen.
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
          {sedangMengirim ? "Mengirim Pendaftaran..." : "Kirim Pendaftaran →"}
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
