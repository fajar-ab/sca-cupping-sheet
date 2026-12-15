# SCA Arabica Cupping Form Digital

Aplikasi web untuk mengisi, menghitung, membandingkan, dan mencetak
formulir cupping SCA Arabica secara digital, dengan tata letak yang
mengikuti formulir kertas standar SCA.

[Demo Langsung](https://sca-cupping-sheet-blush.vercel.app/)

> Proyek independen, tidak berafiliasi dengan Specialty Coffee Association (SCA).

## Fitur

- **Formulir SCA interaktif**: skala 6.00–10.00 (interval 0.25) lewat
  klik, geser, input angka.
- **Penilaian 5 cangkir**: Uniformity, Clean Cup, dan Sweetness dengan
  status lulus/cacat.
- **Kalkulasi otomatis**: Total Score, pengurangan Defects (Taint -2 /
  Fault -4), Final Score, dan klasifikasi kualitas SCA.
- **Ringkasan dan grafik radar**: skor tertinggi, rata-rata, perbandingan
  10 atribut, serta radar SVG 7 sumbu.
- **Responsif**: nyaman di desktop, tablet, dan ponsel, plus tombol
  "Lihat Format Kertas".
- **Penyimpanan otomatis**: draf dan riwayat sesi tersimpan di
  `localStorage`, dengan pencarian dan muat ulang sesi.
- **Ekspor/impor CSV**: nama file otomatis
  `SCA-Cupping <nama> <table no> <date>.csv`.
- **Cetak PDF A4 Lanskap**: 2 sampel di halaman pertama, hingga 3 sampel
  di halaman berikutnya.

## Cara Menggunakan

1. Buka [demo](https://sca-cupping-sheet-blush.vercel.app/) atau jalankan lokal.
2. Isi nama, nomor meja, dan tanggal, lalu nilai tiap sampel.
3. Lihat ringkasan skor dan grafik radar.
4. Ekspor ke CSV atau cetak ke PDF.

## Teknologi

- **React 19** & **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React**

## Menjalankan Secara Lokal

Pastikan **Node.js** (disarankan versi 18 atau lebih baru) sudah terpasang.

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Cek tipe TypeScript
npm run lint

# 4. Build produksi
npm run build

# 5. Pratinjau hasil build produksi
npm run preview
```

## Deploy ke Vercel

Proyek ini adalah aplikasi SPA berbasis Vite dan dapat langsung di-deploy ke **Vercel**:

1. Hubungkan repositori GitHub Anda ke proyek baru di Vercel.
2. Gunakan konfigurasi build berikut (terdeteksi otomatis oleh preset **Vite**):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Klik **Deploy**.

## Catatan Data

Data disimpan hanya di browser (`localStorage`) dan tidak dikirim ke server.
