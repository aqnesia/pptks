import type { Metadata } from "next";
import { faktaKandidat } from "@/data/kandidat";
import { Ikon } from "@/komponen/ikon";
import { KakiHalaman } from "@/komponen/kaki-halaman";
import { KepalaHalaman } from "@/komponen/kepala-halaman";
import { KontenKandidat } from "@/komponen/konten-kandidat";

export const metadata: Metadata = {
  title: "AQNESIA Recruitment | Peluang Karier Profesional",
  description:
    "Daftarkan profil profesional untuk peluang karier di perusahaan nasional dan multinasional.",
};

export default function HalamanKandidat() {
  return (
    <>
      <KepalaHalaman halamanAktif="kandidat" />

      <main>
        <section className="hero">
          <div className="bungkus grid-hero">
            <div>
              <div className="eyebrow">AQNESIA Career Network</div>
              <h1>
                Langkah berikutnya dalam <span>karier Anda</span> dimulai di
                sini
              </h1>
              <p>
                Temukan peluang kerja yang sesuai dengan kompetensi, pengalaman,
                dan aspirasi karier Anda bersama perusahaan nasional dan
                multinasional.
              </p>
              <div className="aksi-hero">
                <a className="tombol tombol-utama" href="#daftar">
                  Daftarkan Profil Anda →
                </a>
                <a className="tombol tombol-hantu" href="#peluang">
                  Lihat Peluang Karier
                </a>
              </div>
            </div>

            <div className="bingkai-foto foto-hero">
              <img
                alt="Profesional perempuan di lingkungan kantor"
                fetchPriority="high"
                height={933}
                src="/assets/img/hero-kandidat.jpg"
                width={1400}
              />
            </div>
          </div>
        </section>

        <div className="fakta-baris">
          <div className="bungkus grid-fakta">
            {faktaKandidat.map((fakta) => (
              <div key={fakta.judul} className="item-fakta">
                <Ikon jenis={fakta.ikon} />
                <div>
                  <strong>{fakta.judul}</strong>
                  <p>{fakta.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <KontenKandidat />
      </main>

      <KakiHalaman />
    </>
  );
}
