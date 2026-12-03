"use client";

import type { FormEvent, RefObject } from "react";
import { useCallback, useState } from "react";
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
        "Mohon lengkapi semua kolom wajib dan centang persetujuan privasi.";

      if (elemenSalah?.id === "email") {
        pesanSalah = "Format email tidak valid (wajib menggunakan @).";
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
      setGalat("Format email tidak valid (wajib menggunakan @).");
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
        "Format ekspektasi gaji harus dalam Rupiah, contoh: Rp. 18.000.000."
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
        jenis: "kandidat",
        formulir,
        recaptchaToken,
      });

      if (hasil.ok) {
        setStatus(hasil.pesan);
        formulir.reset();
        onUbahPosisi("");
        setTelepon("");
        setGaji("");
        setCatatan("");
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
        onChange={() => {
          if (galat) setGalat("");
        }}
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
            maxLength={BATAS_KOLOM.namaLengkap}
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
            maxLength={BATAS_KOLOM.email}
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
          <label htmlFor="city">Domisili *</label>
          <input
            autoComplete="address-level2"
            id="city"
            maxLength={BATAS_KOLOM.lokasi}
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
            maxLength={BATAS_KOLOM.posisi}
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
            placeholder="Bahasa dan tingkat kemampuan"
            type="text"
          />
        </div>

        <div className="penuh">
          <label htmlFor="notes">Ringkasan profil (opsional)</label>
          <textarea
            aria-describedby="hitung-notes"
            id="notes"
            maxLength={BATAS_KOLOM.deskripsi}
            name="notes"
            placeholder="Keahlian utama, pengalaman, dan aspirasi karier"
            value={catatan}
            onChange={(event) => setCatatan(event.target.value)}
          />
          <div className="penghitung-karakter" id="hitung-notes">
            {catatan.length} / {BATAS_KOLOM.deskripsi} karakter
          </div>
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
