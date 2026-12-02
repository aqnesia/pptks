"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

interface PropertiKaruselKartu {
  labelAria: string;
  jumlahItem: number;
  keterangan?: string;
  kepalaKiri?: ReactNode;
  kelasRel?: string;
  children: ReactNode;
}

export function KaruselKartu({
  labelAria,
  jumlahItem,
  keterangan,
  kepalaKiri,
  kelasRel,
  children,
}: PropertiKaruselKartu) {
  const relRef = useRef<HTMLDivElement>(null);
  const [dijeda, setDijeda] = useState(false);
  const [diHover, setDiHover] = useState(false);
  const [statusSlide, setStatusSlide] = useState("");
  const [kurangiGerak, setKurangiGerak] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setKurangiGerak(media.matches);
    if (media.matches) setDijeda(true);
    const ubah = (event: MediaQueryListEvent) => {
      setKurangiGerak(event.matches);
      if (event.matches) setDijeda(true);
    };
    media.addEventListener("change", ubah);
    return () => media.removeEventListener("change", ubah);
  }, []);

  function geser(arah: -1 | 1, dariPengguna = true) {
    const rel = relRef.current;
    if (!rel) return;
    const item = rel.firstElementChild as HTMLElement | null;
    if (!item) return;

    const langkah = item.getBoundingClientRect().width + 16;
    const akhir = rel.scrollWidth - rel.clientWidth;
    const perilaku: ScrollBehavior = kurangiGerak ? "auto" : "smooth";

    let targetPosisi = rel.scrollLeft + arah * langkah;
    if (arah > 0 && rel.scrollLeft >= akhir - 8) {
      targetPosisi = 0;
    } else if (arah < 0 && rel.scrollLeft <= 8) {
      targetPosisi = akhir;
    }

    rel.scrollTo({ left: Math.max(0, Math.min(akhir, targetPosisi)), behavior: perilaku });

    if (dariPengguna && jumlahItem > 0) {
      const indeksPerkiraan =
        Math.min(
          jumlahItem,
          Math.max(1, Math.round(targetPosisi / langkah) + 1)
        );
      setStatusSlide(`Menampilkan kartu ${indeksPerkiraan} dari ${jumlahItem}`);
    }
  }

  useEffect(() => {
    if (dijeda || diHover || kurangiGerak) return;

    const timer = window.setInterval(() => {
      const rel = relRef.current;
      if (!rel || document.hidden) return;
      if (rel.contains(document.activeElement)) return;
      const kotak = rel.getBoundingClientRect();
      if (kotak.bottom > 0 && kotak.top < window.innerHeight) {
        geser(1, false);
      }
    }, 3800);

    return () => window.clearInterval(timer);
  });

  return (
    <div
      onMouseEnter={() => setDiHover(true)}
      onMouseLeave={() => setDiHover(false)}
    >
      <div className="kepala-rel">
        {kepalaKiri ?? <div />}
        <div className="kontrol-rel">
          <button
            aria-label="Sebelumnya"
            type="button"
            onClick={() => geser(-1)}
          >
            ‹
          </button>
          <button
            aria-label="Berikutnya"
            type="button"
            onClick={() => geser(1)}
          >
            ›
          </button>
          <button
            aria-label={dijeda ? "Putar geser otomatis" : "Jeda geser otomatis"}
            aria-pressed={dijeda}
            className="jeda-rel"
            type="button"
            onClick={() => setDijeda((sebelumnya) => !sebelumnya)}
          >
            {dijeda ? "Putar" : "Jeda"}
          </button>
        </div>
      </div>

      {keterangan ? <p className="keterangan-rel">{keterangan}</p> : null}

      <div
        ref={relRef}
        aria-label={labelAria}
        className={kelasRel ? `rel ${kelasRel}` : "rel"}
        role="region"
        tabIndex={0}
      >
        {children}
      </div>

      <p aria-live="polite" className="tersembunyi-visual" role="status">
        {statusSlide}
      </p>
    </div>
  );
}
