import { BagianPartner } from "@/komponen/bagian-partner";
import { FormulirPerusahaan } from "@/komponen/formulir-perusahaan";
import { Ikon } from "@/komponen/ikon";
import { KakiHalaman } from "@/komponen/kaki-halaman";
import { KaruselKartu } from "@/komponen/karusel-kartu";
import { KepalaHalaman } from "@/komponen/kepala-halaman";
import { PilihanBahasa } from "@/komponen/pilihan-bahasa";
import { PiramidaJabatan } from "@/komponen/piramida-jabatan";
import {
  daftarIndustri,
  daftarLayanan,
  faktaPerusahaan,
  faqPerusahaan,
  langkahProsesRekrutmen,
  poinGaransi,
} from "@/data/perusahaan";

export default function HalamanPerusahaan() {
  const skemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EmploymentAgency",
        "@id": "https://pptks.aqnesia.com/#organization",
        name: "PT AQNESIA MULTI USAHA",
        alternateName: "AQNESIA Recruitment",
        url: "https://pptks.aqnesia.com/",
        logo: "https://pptks.aqnesia.com/assets/logo/logo%20pt%20aqnesia%20multi%20usaha.png",
        image: "https://pptks.aqnesia.com/assets/img/og-pt-aqnesia.png",
        description:
          "Mitra rekrutmen profesional dan penempatan tenaga kerja dalam negeri untuk perusahaan di seluruh Indonesia.",
        telephone: "+622717468132",
        email: "aqnesia.recruitment@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Dr. Moewardi No. 17, Purwosari, Laweyan",
          addressLocality: "Surakarta",
          addressRegion: "Jawa Tengah",
          postalCode: "57142",
          addressCountry: "ID",
        },
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqPerusahaan.map((item) => ({
          "@type": "Question",
          name: item.tanya,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.jawab,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(skemaJsonLd).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <KepalaHalaman halamanAktif="perusahaan" />

      <main>
        <section className="hero">
          <div className="bungkus grid-hero">
            <div>
              <div className="eyebrow">
                Professional Recruitment &amp; Talent Solutions
              </div>
              <h1>
                Temukan talenta terbaik untuk <span>perusahaan Anda</span>
              </h1>
              <p>
                Kami membantu perusahaan mendapatkan tenaga kerja profesional,
                spesialis, manajerial, dan eksekutif yang sesuai dengan
                kebutuhan bisnis.
              </p>
              <div className="aksi-hero">
                <a className="tombol tombol-utama" href="#kontak">
                  Cari Kandidat →
                </a>
                <a className="tombol tombol-hantu" href="#layanan">
                  Jelajahi Layanan
                </a>
              </div>
            </div>

            <div className="bingkai-foto foto-hero">
              <img
                alt="Tim profesional Asia berdiskusi di kantor modern"
                fetchPriority="high"
                height={1050}
                src="/assets/img/hero-perusahaan.jpg"
                width={1400}
              />
            </div>
          </div>
        </section>

        <div className="fakta-baris">
          <div className="bungkus grid-fakta">
            {faktaPerusahaan.map((fakta) => (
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

        <section className="seksi" id="layanan">
          <div className="bungkus">
            <div className="kepala-seksi">
              <div className="eyebrow">Layanan Kami</div>
              <h2>Solusi rekrutmen untuk setiap kebutuhan bisnis</h2>
              <p className="pengantar">
                Dari pengisian satu posisi hingga ekspansi tim, kami menyesuaikan
                proses pencarian dengan kebutuhan perusahaan Anda.
              </p>
            </div>

            <div className="grid4">
              {daftarLayanan.map((layanan) => (
                <article key={layanan.nomor} className="kartu kartu-layanan">
                  <span className="indeks-kartu">{layanan.nomor}</span>
                  <Ikon jenis={layanan.ikon} />
                  <h3>{layanan.judul}</h3>
                  <p>{layanan.deskripsi}</p>
                  <div className="baris-tag">
                    {layanan.tag.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a className="tautan-layanan" href="#kontak">
                    Diskusikan kebutuhan <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>

            <p className="catatan-penting">
              <Ikon jenis="peringatan" />
              <span>
                AQNESIA bertindak sebagai mitra rekrutmen dan penempatan tenaga
                kerja. Kandidat yang diterima bekerja langsung pada perusahaan
                pengguna; layanan ini bukan alih daya.
              </span>
            </p>
          </div>
        </section>

        <section className="seksi seksi-alt" id="tentang">
          <div className="bungkus belah-dua">
            <div className="bingkai-foto">
              <img
                alt="Kolaborasi tim bisnis dalam rapat"
                height={933}
                loading="lazy"
                src="/assets/img/tentang-perusahaan.jpg"
                width={1400}
              />
            </div>

            <div>
              <div className="kepala-seksi">
                <div className="eyebrow">Tentang AQNESIA</div>
                <h2>Mitra rekrutmen untuk pertumbuhan bisnis Anda</h2>
                <p className="pengantar">
                  Mendapatkan tenaga kerja yang tepat membutuhkan lebih dari
                  sekadar membuka lowongan.
                </p>
              </div>
              <p>
                AQNESIA Recruitment merupakan layanan rekrutmen profesional dan
                penempatan tenaga kerja dalam negeri yang dikelola PT AQNESIA
                MULTI USAHA. Kami membantu perusahaan mengidentifikasi dan
                menyeleksi kandidat berdasarkan kompetensi, pengalaman, serta
                kebutuhan organisasi.
              </p>
              <div className="baris-tag">
                <span className="tag">Seleksi terstruktur</span>
                <span className="tag">Biaya transparan</span>
                <span className="tag">Kerahasiaan kandidat</span>
              </div>
            </div>
          </div>
        </section>

        <section className="seksi" id="level-jabatan">
          <div className="bungkus">
            <div className="kepala-seksi">
              <div className="eyebrow">Level Jabatan</div>
              <h2>Talenta profesional di setiap level jabatan</h2>
              <p className="pengantar">
                Dari staf profesional hingga eksekutif, kami menyesuaikan
                pencarian dengan struktur organisasi Anda.
              </p>
            </div>
            <PiramidaJabatan />
          </div>
        </section>

        <section className="seksi seksi-alt" id="industri">
          <div className="bungkus">
            <div className="kepala-seksi">
              <div className="eyebrow">Cakupan Industri</div>
              <h2>Berbagai sektor, beragam keahlian</h2>
              <p className="pengantar">
                Contoh bidang dan posisi yang dapat kami tangani, sesuai
                kebutuhan dan kesepakatan pencarian.
              </p>
            </div>

            <KaruselKartu
              jumlahItem={daftarIndustri.length}
              kelasRel="rel-industri"
              kepalaKiri={
                <p className="keterangan-rel" style={{ margin: 0 }}>
                  Jelajahi sektor dan contoh bidang keahlian
                </p>
              }
              labelAria="Daftar sektor industri"
            >
              {daftarIndustri.map((industri) => (
                <article key={industri.nomor} className="kartu">
                  <span className="indeks-kartu">{industri.nomor}</span>
                  <Ikon jenis={industri.ikon} />
                  <h3>{industri.judul}</h3>
                  <p>{industri.bidang}</p>
                </article>
              ))}
            </KaruselKartu>
          </div>
        </section>

        <section className="seksi" id="multibahasa">
          <div className="bungkus belah-dua">
            <div>
              <div className="kepala-seksi">
                <div className="eyebrow">Keunggulan Khusus</div>
                <h2>Pusat Talenta Multibahasa</h2>
                <p className="pengantar">
                  Hubungkan bisnis Anda dengan profesional yang memiliki
                  kompetensi kerja dan kemampuan komunikasi bahasa asing sesuai
                  kebutuhan posisi.
                </p>
              </div>
              <p>
                Kemampuan bahasa dan sertifikasi dievaluasi apabila relevan.
                Pengalaman kerja serta komunikasi bisnis tetap menjadi bagian
                penting dalam seleksi.
              </p>
              <PilihanBahasa />
            </div>

            <div className="bingkai-foto">
              <img
                alt="Dua profesional dari latar belakang internasional berdiskusi"
                height={933}
                loading="lazy"
                src="/assets/img/talenta-multibahasa.jpg"
                width={1400}
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="proses-heading"
          className="seksi seksi-alt"
          id="proses"
        >
          <div className="bungkus">
            <div className="sorotan-proses">
              <div className="alur-proses">
                <div className="eyebrow">Proses Rekrutmen</div>
                <h2 id="proses-heading">
                  Lima langkah dari kebutuhan sampai kandidat bekerja
                </h2>
                <p className="pengantar-proses">
                  Proses rekrutmen terstruktur, dari konsultasi hingga
                  pendampingan setelah penempatan.
                </p>

                <div className="akordion-proses">
                  {langkahProsesRekrutmen.map((langkah, indeks) => (
                    <details
                      key={langkah.nomor}
                      className="item-proses"
                      open={indeks === 0}
                    >
                      <summary>
                        <span aria-hidden="true" className="nomor-proses">
                          {langkah.nomor}
                        </span>
                        <span className="label-proses">
                          <span className="judul-proses">{langkah.judul}</span>
                          <span className="subjudul-proses">
                            {langkah.subjudul}
                          </span>
                        </span>
                        <span aria-hidden="true" className="ikon-togel" />
                      </summary>
                      <div className="deskripsi-proses">
                        <p>{langkah.deskripsi}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              <aside aria-labelledby="garansi-heading" className="sorotan-garansi">
                <div className="panel-garansi">
                  <h3 id="garansi-heading">Garansi penggantian kandidat</h3>
                  <div className="angka-garansi">60–90</div>
                  <p className="keterangan-garansi">
                    hari sejak kandidat mulai bekerja
                  </p>

                  <div className="akordion-garansi">
                    {poinGaransi.map((poin) => (
                      <details key={poin.judul} className="item-garansi">
                        <summary>
                          <span>{poin.judul}</span>
                          <span aria-hidden="true" className="ikon-togel" />
                        </summary>
                        <p>{poin.isi}</p>
                      </details>
                    ))}
                  </div>

                  <p className="catatan-garansi">
                    Durasi, syarat dan ketentuan mengikuti perjanjian kerja sama.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <BagianPartner />

        <section className="seksi" id="faq">
          <div className="bungkus faq">
            <div className="kepala-seksi">
              <div className="eyebrow">FAQ</div>
              <h2>Pertanyaan yang sering diajukan</h2>
            </div>

            {faqPerusahaan.map((item) => (
              <details key={item.tanya}>
                <summary>{item.tanya}</summary>
                <p>
                  {item.jawab}
                  {item.tautanSumber ? (
                    <>
                      {" "}
                      <a
                        href={item.tautanSumber.href}
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline" }}
                        target="_blank"
                      >
                        {item.tautanSumber.label}
                      </a>
                      .
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="seksi kontak kontak-perusahaan" id="kontak">
          <div className="bungkus belah-dua">
            <div>
              <div className="eyebrow">Mulai Rekrutmen</div>
              <h2 id="judul-kontak-perusahaan">
                Konsultasikan kebutuhan talenta Anda
              </h2>
              <p style={{ marginTop: "18px" }}>
                Sampaikan posisi yang dibutuhkan. Tim kami akan mendiskusikan
                kebutuhan dan langkah pencarian bersama Anda.
              </p>

              <div className="tautan-kontak">
                <a href="mailto:aqnesia.recruitment@gmail.com">
                  <span>Email</span>
                  aqnesia.recruitment@gmail.com
                </a>
                <a href="tel:+622717468132">
                  <span>Telepon</span>
                  (0271) 7468132
                </a>
              </div>
            </div>

            <FormulirPerusahaan />
          </div>
        </section>
      </main>

      <KakiHalaman />
    </>
  );
}
