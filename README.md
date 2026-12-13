# SCA Arabica Cupping Form Digital

Aplikasi web interaktif untuk mengisi, menghitung, membandingkan, menyimpan, dan mencetak formulir penilaian kopi **Specialty Coffee Association (SCA) Arabica Cupping Form** secara digital dengan tata letak autentik standar kertas SCA.

## Fitur Utama

- **Formulir Standar SCA Interaktif**
  - Skala garis **6.00 – 10.00** (interval `0.25`) dengan dukungan klik/geser, input angka langsung, serta tombol panah atas/bawah pada keyboard untuk *Fragrance/Aroma, Flavor, Aftertaste, Acidity, Body, Balance,* dan *Overall*.
  - Skala vertikal 5 tingkat untuk *Dry, Break, Acidity Intensity,* dan *Body Level*, serta pemilihan tingkat sangrai (*Roast Level*) 5 level.
  - Penilaian 5 cangkir (*Uniformity, Clean Cup,* dan *Sweetness*) dengan status lulus (`✓`, +2 poin), cacat (`✕`, 0 poin), dan tombol cepat semua sempurna (`10`).
  - Kalkulasi **Total Score**, pengurangan **Defects** (*Taint -2* / *Fault -4* × jumlah cangkir × intensitas), dan **Final Score** beserta klasifikasi kualitas SCA secara otomatis.
- **Responsif di Desktop & Mobile**
  - Tampilan kartu sentuh yang nyaman di layar ponsel serta opsi **Lihat Format Kertas** untuk meninjau kisi lengkap formulir.
- **Ringkasan Skor & Grafik Radar Sensorik**
  - Tabel perbandingan seluruh atribut antar sampel dan grafik radar SVG interaktif untuk membandingkan profil sensorik.
- **Riwayat Sesi & Penyimpanan Otomatis**
  - Draf aktif dan riwayat sesi tersimpan otomatis di `localStorage` browser, lengkap dengan fitur pencarian, muat ulang sesi, duplikat/hapus sampel, dan **Isi Contoh**.
- **Ekspor CSV & Cetak PDF Standar A4 Lanskap**
  - Ekspor data sesi ke format `.csv` dan cetak langsung ke PDF standar **A4 Lanskap** dengan margin profesional, kotak **Quality Scale** selalu tampil, dan pemisahan halaman otomatis per blok sampel.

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

## Struktur Proyek

```text
├── public/
│   └── assets/aistudio/       # Aset logo resmi SCA & referensi formulir
├── src/
│   ├── components/
│   │   ├── FiveCupBoxes.tsx   # Komponen 5 kotak cangkir (Uniformity, Clean Cup, Sweetness)
│   │   ├── HistoryView.tsx    # Halaman riwayat sesi tersimpan
│   │   ├── MobileSampleCard.tsx # Tampilan formulir ramah layar ponsel
│   │   ├── SampleBlock.tsx    # Kisi lengkap baris sampel standar kertas SCA
│   │   ├── ScaHeader.tsx      # Header logo, judul, metadata cupper, & Quality Scale
│   │   ├── ScaleRuler.tsx     # Penggaris skor 6–10 interval 0.25
│   │   ├── SummaryView.tsx    # Ringkasan perbandingan skor & grafik radar SVG
│   │   └── VerticalScale.tsx  # Skala intensitas vertikal 5 tingkat
│   ├── types/
│   │   └── cupping.ts         # Definisi tipe TypeScript sesi & sampel cupping
│   ├── utils/
│   │   └── cuppingScoring.ts  # Logika perhitungan skor SCA, contoh sampel, & ekspor CSV
│   ├── App.tsx                # Komponen utama, navigasi, manajemen state & localStorage
│   ├── index.css              # Konfigurasi Tailwind CSS & aturan cetak A4 lanskap
│   └── main.tsx               # Entry point React
├── index.html
├── metadata.json
├── package.json
└── vite.config.ts
```
