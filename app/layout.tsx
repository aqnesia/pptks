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

export const metadata: Metadata = {
  title: "AQNESIA Recruitment | Jasa Rekrutmen & Headhunting Indonesia",
  description:
    "Mitra rekrutmen profesional dan penempatan tenaga kerja dalam negeri untuk perusahaan di seluruh Indonesia.",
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
