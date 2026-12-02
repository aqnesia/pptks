import type { JenisIkon } from "@/data/perusahaan";

interface PropertiIkon {
  jenis: JenisIkon;
  className?: string;
}

export function Ikon({ jenis, className }: PropertiIkon) {
  const kelas = className ? `ikon ${className}` : "ikon";

  switch (jenis) {
    case "lokasi":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "perisai":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M12 3 20 6v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );
    case "bahasa":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M3 5h12M9 3v2m4 0c0 5-4 9-9 11m1-9c2 4 4 6 8 8m1 5 4-10 4 10m-6-3h4" />
        </svg>
      );
    case "centang":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );
    case "tas":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <rect height="14" rx="2" width="18" x="3" y="7" />
          <path d="M8 7V3h8v4M3 13h18m-11 0v2h4v-2" />
        </svg>
      );
    case "target":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case "orang":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3" />
          <path d="M2 21v-3a7 7 0 0 1 14 0v3m2-16a3 3 0 0 1 0 6m1 3a6 6 0 0 1 3 5v2" />
        </svg>
      );
    case "grafik":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M4 4v16h16M7 15l5-5 4 3 5-7" />
        </svg>
      );
    case "peringatan":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M12 3 2 20h20L12 3Z" />
          <path d="M12 9v4m0 3v.1" />
        </svg>
      );
    case "pabrik":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M3 21V7h4v6l7-5v5l7-5v13ZM7 17h1m4 0h1m4 0h1" />
        </svg>
      );
    case "kotak":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="m3 7 9-4 9 4v10l-9 4-9-4Zm0 0 9 4 9-4m-9 4v10" />
        </svg>
      );
    case "hati":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="M20 5a5 5 0 0 0-8 2 5 5 0 0 0-8-2c-5 5 1 10 8 16 7-6 13-11 8-16Z" />
        </svg>
      );
    case "bank":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <path d="m3 8 9-5 9 5ZM4 21h16M6 10v8m6-8v8m6-8v8" />
        </svg>
      );
    case "layar":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <rect height="13" rx="2" width="18" x="3" y="4" />
          <path d="M12 17v4m-5 0h10" />
        </svg>
      );
    case "kunci":
      return (
        <svg aria-hidden="true" className={kelas} viewBox="0 0 24 24">
          <rect height="11" rx="2" width="16" x="4" y="10" />
          <path d="M8 10V6a4 4 0 0 1 8 0v4" />
        </svg>
      );
  }
}
