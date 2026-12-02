# Website CNC Router & Plasma Cutting

Website statis berbahasa Indonesia untuk Fannani AOC (Art of Cutting), layanan CNC Router dan plasma cutting. Dibangun dengan HTML, CSS, dan JavaScript murni; memakai palet kuning dan hitam, animasi interaktif, serta desain responsif.

## Struktur proyek

```text
.
├── index.html
├── layanan/
│   ├── cnc-router/index.html
│   └── plasma-cutting/index.html
├── portofolio/index.html
├── tentang-kami/index.html
├── kontak/index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/
├── docs/PANDUAN-PEMELIHARAAN.md
├── robots.txt
└── sitemap.xml
```

Folder halaman memakai `index.html` agar URL-nya ringkas, misalnya `/layanan/cnc-router/`. Path aset dibuat relatif agar bisa digunakan pada domain utama maupun alamat proyek GitHub Pages.

## Sebelum situs dipublikasikan

1. Nama brand sudah diatur sebagai Fannani AOC (Art of Cutting). Jika ada perubahan identitas, sesuaikan header, footer, judul, dan deskripsi tiap halaman.
2. Ganti foto Unsplash dengan foto mesin, proses, dan hasil kerja perusahaan. Foto yang terpasang sekarang hanya gambar contoh, bukan dokumentasi pekerjaan perusahaan.
3. Spesifikasi layanan sudah dicantumkan: PVC 3–6 mm, ACP 3–4 mm, MDF 3 mm, dan plat besi 1,2–3 mm. Lengkapi area layanan serta jam operasional pada halaman Tentang Kami.
4. Nomor WhatsApp Fannani AOC sudah diatur di `assets/js/main.js` sebagai `6282217429900`; ubah jika nomor kontak berubah. Form kontak kemudian membuka WhatsApp dengan pesan yang disusun dari isian pengunjung.
5. Domain `https://fannaniaoc.xo.je` sudah dipasang pada canonical, `robots.txt`, dan `sitemap.xml`. File verifikasi Google Search Console `google4efd4a02e231c2b2.html` harus tetap berada di root website.

## Publikasi

- **GitHub Pages:** unggah proyek ke repositori dan pilih branch/folder publikasi yang berisi `index.html` di root-nya.
- **InfinityFree:** workflow GitHub Actions tersedia di `.github/workflows/deploy-infinityfree.yml`. Tambahkan rahasia FTP dan variabel direktori server di pengaturan Actions repo agar setiap push ke `main` mengunggah situs melalui FTPS.

Font Awesome dan Google Fonts dimuat dari CDN sehingga membutuhkan koneksi internet. Foto Unsplash juga dimuat dari internet. Jika perlu semua aset dilayani sendiri, simpan berkas gambar/font di dalam proyek dan ganti URL sumbernya.

## Dokumentasi pemeliharaan

Lihat [`docs/PANDUAN-PEMELIHARAAN.md`](docs/PANDUAN-PEMELIHARAAN.md) untuk panduan mengubah konten, menambah layanan dan proyek, merawat SEO, memperbarui kontak, serta menerbitkan perubahan.



