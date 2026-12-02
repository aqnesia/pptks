"use client";

import { useState } from "react";
import { daftarBahasa } from "@/data/perusahaan";

export function PilihanBahasa() {
  const [bahasaAktif, setBahasaAktif] = useState(daftarBahasa[0].nama);
  const detail =
    daftarBahasa.find((item) => item.nama === bahasaAktif) ?? daftarBahasa[0];

  return (
    <>
      <div aria-label="Pilih bahasa" className="tab-bahasa" role="group">
        {daftarBahasa.map((item) => (
          <button
            key={item.nama}
            aria-pressed={item.nama === bahasaAktif}
            type="button"
            onClick={() => setBahasaAktif(item.nama)}
          >
            {item.nama}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="detail-bahasa">
        <strong>{detail.nama}</strong>
        <p>{detail.peran}</p>
        <p>{detail.sertifikasi}</p>
      </div>
    </>
  );
}
