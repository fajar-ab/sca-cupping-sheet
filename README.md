# SCA Arabica Cupping Form Digital

Aplikasi web interaktif untuk mengisi, menghitung, membandingkan, menyimpan, dan mencetak formulir penilaian kopi **Specialty Coffee Association (SCA) Arabica Cupping Form** secara digital dengan tata letak autentik standar kertas SCA.

## Fitur Utama

- **Formulir Standar SCA Interaktif**
  - Skala garis **6.00 – 10.00** (interval `0.25`) dengan dukungan klik/geser, input angka langsung, serta tombol panah atas/bawah pada keyboard untuk *Fragrance/Aroma, Flavor, Aftertaste, Acidity, Body, Balance,* dan *Overall*.
  - Skala vertikal 5 tingkat untuk *Dry, Break, Acidity Intensity,* dan *Body Level*, serta pemilihan tingkat sangrai (*Roast Level*) 5 level.
  - Penilaian 5 cangkir (*Uniformity, Clean Cup,* dan *Sweetness*) dengan status lulus (`✓`, +2 poin), cacat (`✕`, 0 poin), dan tombol cepat semua sempurna (`10`).
  - Kalkulasi **Total Score**, pengurangan **Defects** (*Taint -2* / *Fault -4* × jumlah cangkir × intensitas), dan **Final Score** beserta klasifikasi kualitas SCA secara otomatis.
  - Penanda warna vertikal di sisi kiri tiap baris sampel pada tampilan web untuk membedakan antar-sampel saat menggulir, konsisten dengan warna pada ringkasan skor.
- **Responsif di Desktop, Tablet, & Mobile**
  - Tampilan kartu sentuh yang nyaman di layar ponsel maupun tablet serta tombol **Lihat Format Kertas** yang menyamakan tata letak kanvas formulir persis seperti mode desktop.
- **Ringkasan Skor & Grafik Radar Sensorik**
  - Ringkasan skor tertinggi, rata-rata skor akhir, jumlah sampel lolos kategori *Specialty*, tabel perbandingan 10 atribut, dan grafik radar SVG 7-sumbu interaktif dengan warna sampel.
- **Riwayat Sesi, Penyimpanan Otomatis, & Notifikasi**
  - Draf aktif dan riwayat sesi tersimpan otomatis di `localStorage` browser, lengkap dengan fitur pencarian, muat ulang sesi, tambah/duplikat/hapus sampel, **Isi Contoh**, dan notifikasi toast mengambang untuk setiap aksi.
- **Ekspor & Impor CSV**
  - Ekspor data sesi ke format `.csv` dengan penamaan otomatis `SCA-Cupping <nama> <table no> <date>.csv`.
  - Impor ulang file CSV hasil ekspor dari halaman Formulir maupun Riwayat dengan validasi struktur/nilai skor dan pesan status berhasil atau gagal.
- **Cetak PDF Standar A4 Lanskap**
  - Cetak langsung ke PDF standar **A4 Lanskap** yang rapi di desktop, tablet, maupun mobile, halaman yang proporsional (2 sampel di halaman pertama dan hingga 3 sampel per halaman berikutnya).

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
