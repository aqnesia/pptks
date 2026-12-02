# DESIGN.md — AQNESIA Recruitment

Dokumen ini mengunci sistem pewarnaan dan hierarki tipografi proyek Next.js **AQNESIA Recruitment** (`PT AQNESIA MULTI USAHA`).

## 1. Arah Desain & Dial
- **Produk:** Website resmi rekrutmen profesional & penempatan tenaga kerja dalam negeri untuk perusahaan (`/`) dan kandidat (`/kandidat`).
- **Gaya Visual:** Korporat profesional mengikuti palet referensi resmi (`referensi/`).
- **Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`

## 2. Sistem Warna (Sesuai Referensi)
- **Navy Utama (`--navy`):** `#131A2C` (latar Hero & seksi Kontak)
- **Merah Aksen (`--red`):** `#C33B3F` (tombol utama, mark logo, eyebrow, ikon, aksen kartu, Panel Garansi)
- **Tinta Utama (`--ink`):** `#192238`
- **Teks Sekunder (`--muted`):** `#59657A`
- **Garis Pemisah (`--line`):** `#E0E5ED`
- **Latar Seksi Alternatif (`--bg`):** `#F5F7FA`
- **Latar Dasar (`--white`):** `#FFFFFF`
- **Footer:** `#0E1525` dengan teks `#B9C3D4`
- **Logo partner:** tampil monochrome (`filter: grayscale(100%)`) secara bawaan, dan kembali ke warna asli saat kursor diarahkan (`:hover`).

## 3. Hierarki Tipografi (Terkunci)
- **Font Family:** `'Plus Jakarta Sans', Arial, sans-serif`
- **H1:** `clamp(2.35rem, 5vw, 4rem)`, weight `800`, line-height `1.18`, letter-spacing `-0.035em`
- **H2:** `clamp(1.75rem, 3.2vw, 2.55rem)`, weight `800`, line-height `1.18`, letter-spacing `-0.035em`
- **H2 (Proses Rekrutmen):** `clamp(2rem, 3.7vw, 3.2rem)`, weight `800`, line-height `1.15`, letter-spacing `-0.045em`
- **H3:** `1.17rem`, weight `700`, line-height `1.18`, letter-spacing `-0.02em`
- **Eyebrow:** `12px`, weight `800`, uppercase, letter-spacing `0.14em`
- **Lede:** `1.06rem`, weight `400`, line-height `1.7`
- **Body:** `16px`, weight `400`, line-height `1.7`
- **Angka Garansi (Display Metric):** `clamp(3.75rem, 7.6vw, 6rem)`, weight `800`, line-height `1.1`, letter-spacing `-0.065em`, `font-variant-numeric: lining-nums tabular-nums`

## 4. Aturan Komponen & Penamaan
- Seluruh halaman, komponen, dan data ditulis dalam bahasa Indonesia yang jelas.
- Foto ilustrasi disimpan lokal di `public/assets/img/` tanpa watermark atau label kredit Pexels.
- Logo partner disimpan di `public/assets/logo/` dengan fallback teks yang jujur jika file belum tersedia.
- Setiap kontrol interaktif minimal berukuran sentuh `44px`, memiliki indikator fokus `:focus-visible`, dan dapat dioperasikan dengan keyboard.
