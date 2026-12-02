"use client";

import { daftarLowongan } from "@/data/kandidat";
import { Ikon } from "./ikon";
import { KaruselKartu } from "./karusel-kartu";

interface PropertiDaftarLowongan {
  onPilihPosisi: (posisi: string) => void;
}

export function DaftarLowongan({ onPilihPosisi }: PropertiDaftarLowongan) {
  return (
    <div className="seksi-lowongan">
      <KaruselKartu
        jumlahItem={daftarLowongan.length}
        kelasRel="rel-lowongan"
        kepalaKiri={
          <div>
            <div className="eyebrow">Peluang Karier</div>
            <h2>Lowongan Saat ini</h2>
          </div>
        }
        keterangan="Kisaran gaji dan lokasi bersifat indikatif. Ketersediaan posisi dikonfirmasi oleh tim rekrutmen."
        labelAria="Daftar lowongan saat ini"
      >
        {daftarLowongan.map((lowongan) => (
          <article key={lowongan.posisi} className="kartu kartu-lowongan">
            <div className="atas-lowongan">
              <span className="tag">{lowongan.kategori}</span>
              <span className="tipe-lowongan">{lowongan.tipe}</span>
            </div>
            <h3>{lowongan.posisi}</h3>
            <p className="lokasi-lowongan">
              <Ikon jenis="lokasi" />
              {lowongan.lokasi}
            </p>
            <div className="gaji-lowongan">
              {lowongan.gaji}
              <small>/ bulan</small>
            </div>
            <button
              className="tombol tombol-garis tombol-minat"
              type="button"
              onClick={() => onPilihPosisi(lowongan.posisi)}
            >
              Nyatakan Minat →
            </button>
          </article>
        ))}
      </KaruselKartu>
    </div>
  );
}
