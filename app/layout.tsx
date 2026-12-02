import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GulirKeAtas } from "@/komponen/gulir-ke-atas";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const judulUtama =
  "AQNESIA Recruitment | Layanan Pencarian Talent Profesional";
const deskripsiUtama =
  "Mitra rekrutmen profesional dan penempatan tenaga kerja dalam negeri untuk perusahaan di seluruh Indonesia.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pptks.aqnesia.com"),
  title: judulUtama,
  description: deskripsiUtama,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://pptks.aqnesia.com/",
    siteName: "PT AQNESIA MULTI USAHA",
    title: judulUtama,
    description: deskripsiUtama,
    images: [
      {
        url: "/assets/img/og-pt-aqnesia.png",
        width: 1200,
        height: 630,
        alt: "PT AQNESIA MULTI USAHA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: judulUtama,
    description: deskripsiUtama,
    images: ["/assets/img/og-pt-aqnesia.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TataLetakUtama({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body>
        <GulirKeAtas />
        {children}
      </body>
    </html>
  );
}
