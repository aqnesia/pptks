"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface TautanNavigasi {
  label: string;
  href: string;
}

interface PropertiKepalaHalaman {
  halamanAktif: "perusahaan" | "kandidat";
}

const navPerusahaan: TautanNavigasi[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Industri", href: "#industri" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Proses", href: "#proses" },
  { label: "FAQ", href: "#faq" },
];

const navKandidat: TautanNavigasi[] = [
  { label: "Peluang Karier", href: "#peluang" },
  { label: "Proses", href: "#proses" },
  { label: "FAQ", href: "#faq" },
];

export function KepalaHalaman({ halamanAktif }: PropertiKepalaHalaman) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const tombolMenuRef = useRef<HTMLButtonElement>(null);

  const daftarNav =
    halamanAktif === "perusahaan" ? navPerusahaan : navKandidat;

  const tautanSekunder =
    halamanAktif === "perusahaan"
      ? { label: "Untuk Kandidat", href: "/kandidat" }
      : { label: "Untuk Perusahaan", href: "/" };

  const tautanUtama =
    halamanAktif === "perusahaan"
      ? { label: "Cari Kandidat", href: "#kontak" }
      : { label: "Daftar Kandidat", href: "#daftar" };

  useEffect(() => {
    if (!menuTerbuka) return;
    function tanganiTombol(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuTerbuka(false);
        tombolMenuRef.current?.focus();
      }
    }
    window.addEventListener("keydown", tanganiTombol);
    return () => window.removeEventListener("keydown", tanganiTombol);
  }, [menuTerbuka]);

  return (
    <header className="kepala-halaman">
      <div className="bungkus baris-nav">
        <Link
          aria-label="AQNESIA Recruitment beranda"
          className="merek"
          href="/"
        >
          <img
            alt=""
            aria-hidden="true"
            className="logo-ikon-merek"
            fetchPriority="high"
            height={1600}
            src="/assets/logo/logo%20pptks.jpeg"
            width={1600}
          />
          <span className="kata-merek">
            AQNESIA<small>Recruitment</small>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className={menuTerbuka ? "nav-utama terbuka" : "nav-utama"}
          id="navigasi-utama"
        >
          {daftarNav.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="aksi-header">
          <Link className="tombol tombol-garis" href={tautanSekunder.href}>
            {tautanSekunder.label}
          </Link>
          <a className="tombol tombol-utama" href={tautanUtama.href}>
            {tautanUtama.label}
          </a>
          <button
            ref={tombolMenuRef}
            aria-controls="navigasi-utama"
            aria-expanded={menuTerbuka}
            aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="tombol-menu"
            type="button"
            onClick={() => setMenuTerbuka((sebelumnya) => !sebelumnya)}
          >
            <span aria-hidden="true">{menuTerbuka ? "✕" : "☰"}</span>{" "}
            <span>{menuTerbuka ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
