# DESIGN.md — AQNESIA Recruitment

Dokumen ini mengunci aturan desain dan hierarki tipografi proyek Next.js **AQNESIA Recruitment** (`PT AQNESIA MULTI USAHA`).

## 1. Arah Desain & Dial
- **Produk:** Website resmi rekrutmen profesional & penempatan tenaga kerja dalam negeri untuk perusahaan (`/`) dan kandidat (`/kandidat`).
- **Gaya Visual:** Editorial korporat monokrom, bersih, tegas, dan berpusat pada konten.
- **Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`

## 2. Sistem Warna (Monokrom Hitam–Putih)
- **Warna dasar halaman:** `#FFFFFF` (putih)
- **Warna panel kontras & tombol utama:** `#000000` (hitam)
- **Warna font (WAJIB):** hanya `#000000` (di atas latar putih) dan `#FFFFFF` (di atas latar hitam). Tidak ada teks berwarna abu-abu, merah, atau biru.
- **Warna ikon (WAJIB):** hanya `#000000` (di atas latar putih) dan `#FFFFFF` (di atas latar hitam).
- **Garis pemisah & bingkai netral:** `#E2E2E2` untuk garis struktur ringan, `#000000` untuk penekanan aktif/terpilih dan tombol sekunder.
- **Logo partner:** tampil monochrome (`filter: grayscale(100%)`) secara bawaan, dan kembali ke warna asli saat kursor diarahkan (`:hover`).
- **Kontras WCAG AA:** `#000000` pada `#FFFFFF` dan `#FFFFFF` pada `#000000` bernilai `21.00:1` (jauh melampaui syarat 4.5:1 teks normal dan 3:1 teks besar/kontrol).

## 3. Hierarki Tipografi (Terkunci)
Perubahan tema di masa depan hanya mengubah token warna/permukaan, **hierarki ukuran dan bobot huruf tetap dipertahankan**:

- **Font Family:** `'Plus Jakarta Sans', Arial, sans-serif`
- **H1:** `clamp(2.35rem, 5vw, 4rem)`, weight `800`, line-height `1.18`, letter-spacing `-0.035em`
- **H2:** `clamp(1.75rem, 3.2vw, 2.55rem)`, weight `800`, line-height `1.18`, letter-spacing `-0.035em`
- **H2 (Proses Rekrutmen):** `clamp(2rem, 3.7vw, 3.2rem)`, weight `800`, line-height `1.15`, letter-spacing `-0.045em`
- **H3:** `1.17rem`, weight `700`, line-height `1.18`, letter-spacing `-0.02em`
- **Eyebrow:** `12px`, weight `800`, uppercase, letter-spacing `0.14em`
- **Lede:** `1.06rem`, weight `400`, line-height `1.7`
- **Body:** `16px`, weight `400`, line-height `1.7`
- **Angka Garansi (Display Metric):** `clamp(3.75rem, 7.6vw, 6rem)`, weight `800`, line-height `1.1`, letter-spacing `-0.065em`, `font-variant-numeric: lining-nums tabular-nums`
- **Catatan / Label Kecil:** `12px–14px`, dibedakan dari body melalui ukuran dan bobot (`400` untuk deskripsi, `600–700` untuk label/navigasi/tag).

## 4. Aturan Komponen & Penamaan
- Seluruh halaman, komponen, dan data ditulis dalam bahasa Indonesia yang jelas.
- Foto ilustrasi disimpan lokal di `public/assets/img/` tanpa watermark atau label kredit Pexels.
- Logo partner disimpan di `public/assets/logo/` (`logo-uns.png`, `logo-ums.png`, `logo-lpk-aqnesia.png`) dengan fallback teks yang jujur jika file belum tersedia.
- Setiap kontrol interaktif minimal berukuran sentuh `44px`, memiliki indikator fokus `:focus-visible`, dan dapat dioperasikan dengan keyboard.
