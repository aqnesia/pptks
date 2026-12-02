import fs from "node:fs";
import path from "node:path";
import { daftarPartner, type DataPartner } from "@/data/perusahaan";

function cariFileLogo(jalurLogo: string): string | null {
  const direktori = path.join(process.cwd(), "public");
  const jalurRelatif = jalurLogo.replace(/^\//, "");
  if (fs.existsSync(path.join(direktori, jalurRelatif))) {
    return encodeURI(jalurLogo);
  }

  const dasar = jalurLogo.replace(/\.[^.]+$/, "");
  const ekstensi = [".png", ".svg", ".webp", ".jpg", ".jpeg"];

  for (const ext of ekstensi) {
    const kandidat = `${dasar}${ext}`;
    const jalurPenuh = path.join(direktori, kandidat.replace(/^\//, ""));
    if (fs.existsSync(jalurPenuh)) {
      return encodeURI(kandidat);
    }
  }
  return null;
}

function KartuPartner({
  partner,
  srcTersedia,
}: {
  partner: DataPartner;
  srcTersedia: string | null;
}) {
  return (
    <a
      className="kartu-partner"
      href={partner.tautan}
      rel="noopener noreferrer"
      target="_blank"
    >
      <div className="logo-partner">
        {srcTersedia ? (
          <img
            alt={partner.alt}
            height={partner.tinggi}
            loading="lazy"
            src={srcTersedia}
            width={partner.lebar}
          />
        ) : (
          <strong className="teks-cadangan-partner">{partner.kode}</strong>
        )}
      </div>
      <span>{partner.nama}</span>
    </a>
  );
}

export function BagianPartner() {
  return (
    <section
      aria-labelledby="judul-partner"
      className="seksi seksi-pembatas"
      id="partner"
    >
      <div className="bungkus">
        <div className="kepala-seksi-tengah">
          <div className="eyebrow">Jaringan &amp; Kolaborasi</div>
          <h2 id="judul-partner">PARTNER KAMI</h2>
        </div>

        <div className="grid-partner">
          {daftarPartner.map((partner) => (
            <KartuPartner
              key={partner.kode}
              partner={partner}
              srcTersedia={cariFileLogo(partner.logo)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
