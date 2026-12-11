# Portofolio Gilland Ghazali Hartono

Website portofolio satu halaman yang dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa proses build.

**Demo:** https://gillandghaz-portofolio.vercel.app

## Fitur

- **Menu HP:** di layar di bawah 768px, navigasi dibuka lewat tombol menu. Menu tertutup saat link dipilih, saat tombol Esc ditekan (fokus kembali ke tombol), dan saat layar melebar.
- **Kartu proyek dari data:** kartu dibuat oleh JavaScript dari `js/data/projects.js` memakai elemen `<template>`. Teks diisi lewat `textContent`, dan bagian yang datanya kosong tidak ditampilkan.
- **Tombol Salin email:** menyalin alamat email dari link `mailto:`, lalu menampilkan pesan status yang dibacakan pembaca layar (`aria-live`). Tombol hanya muncul jika browser mendukung Clipboard API.
- **Mode gelap:**
  - Pilihan tema disimpan di `localStorage`.
  - Jika belum ada pilihan, tema mengikuti setelan sistem (`prefers-color-scheme`).
  - Tema dipasang oleh script kecil di `<head>` sebelum CSS dimuat, jadi tidak ada kedip.
- **Responsif mobile-first:** gaya dasar untuk HP, lalu diperluas di breakpoint 768px dan 1024px.
- **Gerakan dikurangi:** gulir halus, transisi warna tombol, dan efek naik kartu proyek hanya aktif jika pengguna tidak meminta gerakan dikurangi di setelan sistem (`prefers-reduced-motion`).
- **Skip link:** link "Lewati ke konten utama" muncul saat ditekan Tab pertama kali.
- **HTML semantik:** `<header>`, `<nav>`, `<main>`, `<section>` dengan judul yang terhubung lewat `aria-labelledby`, `<footer>`, dan `<time>` untuk tanggal.

## Teknologi

- HTML
- CSS: custom properties (variabel) dan penamaan class BEM
- Vanilla JavaScript (ES modules)
- Google Fonts: Plus Jakarta Sans
- Deploy: Vercel
- Pemindaian kode: GitHub CodeQL

## Struktur folder

```text
.
├── index.html              # Satu-satunya halaman: semua section dan template kartu proyek
├── favicon.svg             # Ikon tab browser
├── css/
│   └── style.css           # Semua gaya: variabel warna (terang dan gelap), tata letak, komponen
├── js/
│   ├── main.js             # Titik masuk: memanggil semua modul
│   ├── data/
│   │   └── projects.js     # Data kartu proyek
│   └── modules/
│       ├── nav.js          # Tombol menu di HP
│       ├── theme.js        # Tombol ganti tema terang/gelap
│       ├── projects.js     # Membuat kartu proyek dari data dan template
│       └── copy-email.js   # Tombol Salin email dan pesan statusnya
├── assets/
│   └── images/             # Foto profil dan gambar proyek (.webp)
├── .gitignore
└── README.md
```

## Cara menjalankan

1. Clone repositori:

   ```bash
   git clone https://github.com/gillandghaz/gillandghaz-portofolio.git
   cd gillandghaz-portofolio
   ```

2. Jalankan lewat server lokal, pilih salah satu:
   - **VS Code:** pasang ekstensi Live Server, buka `index.html`, lalu klik **Go Live**.
   - **Python:** jalankan perintah di bawah (di macOS/Linux mungkin `python3`), lalu buka http://localhost:8000.

     ```bash
     python -m http.server
     ```

Jangan membuka `index.html` langsung dengan klik dua kali (alamat `file://`). JavaScript di proyek ini memakai ES modules (`<script type="module">`), dan browser seperti Chrome dan Edge memblokir modul yang dimuat dari `file://`. Akibatnya, kartu proyek tidak tampil, tombol menu HP tidak berfungsi, dan tombol tema serta tombol Salin email tidak muncul.

## Cara memperbarui proyek

1. Buka `js/data/projects.js`. Setiap proyek adalah satu objek di dalam array `projects`, dengan field berikut:

   | Field | Isi |
   |---|---|
   | `featured` | `true` untuk kartu utama (selebar penuh di layar ≥1024px), selain itu `false` |
   | `label` | Jenis proyek, misalnya "Proyek Tim" |
   | `title` | Nama proyek |
   | `meta` | Peran dan periode, atau `null` |
   | `description` | Deskripsi singkat |
   | `role` | Teks setelah "Peran saya:", atau `null` |
   | `contributions` | Daftar kontribusi (array teks), atau `[]` |
   | `technologies` | Daftar teknologi (array teks) |
   | `demoUrl` | Alamat demo, atau `null` |
   | `repoUrl` | Alamat repositori, atau `null` |
   | `note` | Catatan kecil di bawah tombol, atau `null` |
   | `image` | Objek berisi `src`, `alt`, `width`, dan `height` |

   Field yang bernilai `null` atau `[]` tidak ditampilkan di kartu.

2. Simpan gambar proyek berukuran 1280×720 dalam format `.webp` di `assets/images/`, lalu isi `image.src` dengan path-nya, `image.alt` dengan deskripsi gambar, serta `width: 1280` dan `height: 720`.

## Alur kerja

1. Buat branch baru dari `main` (misalnya `feat/...`, `fix/...`, atau `docs/...`).
2. Commit perubahan dengan format [Conventional Commits](https://www.conventionalcommits.org/), misalnya `feat: ...`, `fix: ...`, `style: ...`, atau `docs: ...`.
3. Push, lalu buka pull request ke `main`.
4. Tunggu cek Vercel (preview deployment) dan CodeQL selesai dan hijau.
5. Merge pull request, lalu hapus branch-nya.
