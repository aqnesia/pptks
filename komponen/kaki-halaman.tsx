import Link from "next/link";

export function KakiHalaman() {
  return (
    <footer className="kaki-halaman">
      <div className="bungkus">
        <div className="grid-kaki">
          <div>
            <Link
              aria-label="AQNESIA Recruitment beranda"
              className="merek"
              href="/"
            >
              <img
                alt=""
                aria-hidden="true"
                className="logo-ikon-merek"
                height={1600}
                loading="lazy"
                src="/assets/logo/logo%20pptks.jpeg"
                width={1600}
              />
              <span className="kata-merek">
                AQNESIA<small>Recruitment</small>
              </span>
            </Link>
            <p>
              Layanan rekrutmen dan penempatan tenaga kerja dalam negeri oleh PT
              AQNESIA MULTI USAHA (PPTKS).
            </p>
            <p>
              Jl. Dr. Moewardi No. 17, Purwosari, Laweyan, Surakarta, Jawa
              Tengah 57142
            </p>
          </div>

          <div>
            <h3>Navigasi</h3>
            <Link href="/">Untuk Perusahaan</Link>
            <Link href="/kandidat">Untuk Kandidat</Link>
            <Link href="/#layanan">Layanan</Link>
            <Link href="/#partner">Partner Kami</Link>
          </div>

          <div>
            <h3>Hubungi Kami</h3>
            <a href="mailto:aqnesia.recruitment@gmail.com">
              aqnesia.recruitment@gmail.com
            </a>
            <a href="tel:+622717468132">(0271) 7468132</a>
            <Link href="/kandidat#privasi">Privasi Data</Link>
          </div>
        </div>

        <div className="bawah-kaki">
          <span>© 2026 PT AQNESIA MULTI USAHA</span>
        </div>
      </div>
    </footer>
  );
}
