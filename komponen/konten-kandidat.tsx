"use client";

import { useRef, useState } from "react";
import {
  bidangKeahlianKandidat,
  faqKandidat,
  keunggulanKandidat,
  langkahKandidat,
} from "@/data/kandidat";
import { DaftarLowongan } from "./daftar-lowongan";
import { FormulirKandidat } from "./formulir-kandidat";
import { Ikon } from "./ikon";

export function KontenKandidat() {
  const [posisiTerpilih, setPosisiTerpilih] = useState("");
  const inputPosisiRef = useRef<HTMLInputElement>(null);

  function tanganiPilihPosisi(posisi: string) {
    setPosisiTerpilih(posisi);
    const bagianDaftar = document.getElementById("daftar");
    const kurangiGerak = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    bagianDaftar?.scrollIntoView({
      behavior: kurangiGerak ? "auto" : "smooth",
    });
    window.setTimeout(() => {
      inputPosisiRef.current?.focus({ preventScroll: true });
    }, 50);
  }

  return (
    <>
      <section className="seksi">
        <div className="bungkus">
          <div className="kepala-seksi">
            <div className="eyebrow">Untuk Profesional</div>
            <h2>Karier yang sesuai dengan potensi Anda</h2>
            <p className="pengantar">
              Baik Anda sedang bekerja, mencari tantangan baru, maupun memulai
              karier, kami membantu menghubungkan profil Anda dengan kebutuhan
              perusahaan.
            </p>
          </div>
          <div className="grid3">
            {keunggulanKandidat.map((item) => (
              <article key={item.judul} className="kartu">
                <Ikon jenis={item.ikon} />
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seksi seksi-pembatas" id="peluang">
        <div className="bungkus">
          <div className="kepala-seksi">
            <div className="eyebrow">Peluang Karier</div>
            <h2>Temukan bidang yang sesuai dengan keahlian Anda</h2>
            <p className="pengantar">
              Cakupan bidang rekrutmen kami. Daftar bidang berikut bukan lowongan
              aktif.
            </p>
          </div>
          <div className="grid3">
            {bidangKeahlianKandidat.map((bidang) => (
              <article key={bidang.judul} className="kartu">
                <Ikon jenis={bidang.ikon} />
                <h3>{bidang.judul}</h3>
                <p>{bidang.bidang}</p>
              </article>
            ))}
          </div>

          <DaftarLowongan onPilihPosisi={tanganiPilihPosisi} />
        </div>
      </section>

      <section className="seksi seksi-pembatas">
        <div className="bungkus belah-dua">
          <div className="bingkai-foto">
            <img
              alt="Profesional bekerja bersama di kantor modern"
              height={935}
              loading="lazy"
              src="/assets/img/peluang-bahasa-kandidat.jpg"
              width={1400}
            />
          </div>
          <div>
            <div className="kepala-seksi">
              <div className="eyebrow">Kesempatan untuk Semua Keahlian</div>
              <h2>Kemampuan bahasa asing adalah nilai tambah</h2>
              <p className="pengantar">
                Kami menerima profil profesional dari berbagai latar belakang
                pendidikan, industri, dan kompetensi.
              </p>
            </div>
            <p>
              Anda tidak harus menguasai bahasa asing untuk mendaftar. Untuk
              posisi yang memerlukan komunikasi internasional, kemampuan bahasa
              dan sertifikat yang relevan dapat menjadi nilai tambah.
            </p>
            <div className="baris-tag">
              <span className="tag">Jepang</span>
              <span className="tag">Inggris</span>
              <span className="tag">Mandarin</span>
              <span className="tag">Korea</span>
              <span className="tag">Lainnya</span>
            </div>
          </div>
        </div>
      </section>

      <section className="seksi seksi-pembatas" id="proses">
        <div className="bungkus">
          <div className="kepala-seksi">
            <div className="eyebrow">Proses Kandidat</div>
            <h2>Empat langkah menuju peluang karier</h2>
          </div>
          <div className="linimasa">
            {langkahKandidat.map((langkah) => (
              <article key={langkah.judul} className="langkah">
                <h3>{langkah.judul}</h3>
                <p>{langkah.deskripsi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seksi seksi-pembatas" id="faq">
        <div className="bungkus faq">
          <div className="kepala-seksi">
            <div className="eyebrow">FAQ</div>
            <h2>Pertanyaan yang sering diajukan</h2>
          </div>
          {faqKandidat.map((item) => (
            <details key={item.tanya}>
              <summary>{item.tanya}</summary>
              <p>{item.jawab}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="seksi kontak" id="daftar">
        <div className="bungkus belah-dua">
          <div>
            <div className="eyebrow">Daftar Kandidat</div>
            <h2 id="judul-daftar-kandidat">Daftarkan profil profesional Anda</h2>
            <p style={{ marginTop: "18px" }}>
              Siapkan CV terbaru dan ceritakan keahlian serta posisi yang Anda
              minati. Tim kami dapat menghubungi Anda apabila ada kebutuhan yang
              sesuai.
            </p>
            <div className="tautan-kontak">
              <a href="mailto:aqnesia.recruitment@gmail.com">
                <span>Email rekrutmen</span>
                aqnesia.recruitment@gmail.com
              </a>
              <a href="tel:+622717468132">
                <span>Telepon</span>
                (0271) 7468132
              </a>
            </div>
          </div>

          <FormulirKandidat
            inputPosisiRef={inputPosisiRef}
            posisiTerpilih={posisiTerpilih}
            onUbahPosisi={setPosisiTerpilih}
          />
        </div>
      </section>

      <section className="seksi seksi-pembatas" id="privasi">
        <div className="bungkus faq">
          <div className="kepala-seksi">
            <div className="eyebrow">Privasi</div>
            <h2>Informasi pemrosesan data kandidat</h2>
          </div>
          <div className="kartu kartu-privasi">
            <p>
              Data kontak, profil profesional, dan CV yang Anda kirim digunakan
              untuk menilai kesesuaian dengan kebutuhan rekrutmen, menghubungi
              Anda mengenai peluang kerja, serta menjalankan proses seleksi.
              Profil kandidat hanya diteruskan kepada perusahaan sesuai
              persetujuan dan dasar pemrosesan yang berlaku.
            </p>
            <p>
              Anda dapat menghubungi{" "}
              <a
                href="mailto:aqnesia.recruitment@gmail.com"
                style={{ textDecoration: "underline" }}
              >
                aqnesia.recruitment@gmail.com
              </a>{" "}
              untuk meminta akses, koreksi, atau penghapusan data sesuai
              ketentuan yang berlaku. Informasi ini merupakan ringkasan prototipe
              dan perlu dilengkapi kebijakan privasi resmi sebelum publikasi.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
