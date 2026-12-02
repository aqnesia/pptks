"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { daftarLevelJabatan } from "@/data/perusahaan";

const lebarPiramida = ["48%", "61%", "74%", "87%", "100%"];
const warnaPiramida = ["#c33b3f", "#1f2a44", "#35466b", "#46587a", "#566781"];

export function PiramidaJabatan() {
  const [indeksAktif, setIndeksAktif] = useState(0);
  const levelTerpilih = daftarLevelJabatan[indeksAktif];

  return (
    <div className="belah-dua tata-piramida">
      <div className="piramida" role="group" aria-label="Pilih level jabatan">
        {daftarLevelJabatan.map((level, indeks) => {
          const aktif = indeks === indeksAktif;
          return (
            <button
              key={level.judul}
              aria-pressed={aktif}
              style={
                {
                  "--lebar": lebarPiramida[indeks],
                  "--warna": warnaPiramida[indeks],
                } as CSSProperties
              }
              type="button"
              onClick={() => setIndeksAktif(indeks)}
            >
              <b>{level.judul}</b>
              <small>{level.label}</small>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="kartu detail-piramida">
        <div className="eyebrow">Level jabatan</div>
        <h3>{levelTerpilih.judul}</h3>
        <p>{levelTerpilih.deskripsi}</p>
        <div className="baris-tag">
          {levelTerpilih.contohPosisi.map((posisi) => (
            <span key={posisi} className="tag">
              {posisi}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
