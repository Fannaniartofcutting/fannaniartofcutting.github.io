# Panduan Pemeliharaan Website

Panduan ini menjelaskan cara memperbarui website statis CNC Router dan plasma cutting tanpa framework. Semua halaman dibuat dengan HTML, tampilannya diatur dengan CSS, dan interaksi browser ditangani JavaScript.

## 1. Peta berkas

| Lokasi | Kegunaan |
| --- | --- |
| `index.html` | Beranda dan pengantar layanan utama |
| `layanan/cnc-router/index.html` | Informasi khusus layanan CNC Router |
| `layanan/plasma-cutting/index.html` | Informasi khusus layanan plasma cutting |
| `portofolio/index.html` | Foto dan cerita hasil pekerjaan |
| `tentang-kami/index.html` | Profil, pengalaman, dan area layanan perusahaan |
| `kontak/index.html` | Nomor telepon, WhatsApp, alamat, dan cara meminta penawaran |
| `assets/css/style.css` | Aturan tampilan bersama untuk seluruh halaman |
| `assets/js/main.js` | Menu seluler, tahun footer, dan pengiriman formulir konsultasi ke WhatsApp |
| `assets/img/` | Logo, foto mesin, produk, dan hasil proyek |
| `robots.txt` | Petunjuk akses perayap mesin pencari |
| `sitemap.xml` | Daftar URL publik untuk mesin pencari |

## 2. Memperbarui konten halaman

1. Buka berkas `index.html` di folder halaman yang ingin diperbarui.
2. Edit teks di antara tag HTML yang sesuai. Pertahankan struktur tag pembuka dan penutup.
3. Gunakan satu judul utama `<h1>` yang menjelaskan isi halaman. Susun subjudul berikutnya berurutan dengan `<h2>` dan `<h3>`.
4. Perbarui judul tab (`<title>`) dan deskripsi meta (`<meta name="description">`) secara khusus untuk halaman itu.
5. Pastikan tautan navigasi dan tombol kontak menuju alamat yang benar.

Jangan menyalin teks identik ke banyak halaman. Terangkan layanan, bahan, ukuran kerja, area layanan, dan proses pemesanan berdasarkan fakta bisnis yang benar.

## 3. Menambah layanan baru

1. Buat folder ber-slug sederhana di dalam `layanan/`, misalnya `layanan/laser-cutting/`.
2. Buat `index.html` di folder tersebut dengan struktur semantik yang sama seperti halaman layanan lain.
3. Gunakan URL konsisten, huruf kecil, dan tanda hubung. Hindari spasi, tanggal, dan perubahan slug setelah halaman dipublikasikan.
4. Salin header dan footer dari halaman layanan yang sudah ada, lalu sesuaikan tautan relatifnya. Tambahkan tautan menuju halaman baru dari navigasi dan halaman yang relevan.
5. Tambahkan URL kanonis halaman baru ke `sitemap.xml` pada domain `https://fannaniaoc.xo.je`.

## 4. Menambah foto portofolio

1. Simpan foto di `assets/img/` dan gunakan nama deskriptif huruf kecil, misalnya `panel-akrilik-cnc-router.webp`.
2. Kompres foto sebelum mengunggah agar halaman tetap cepat. Pertahankan berkas asli di penyimpanan terpisah jika perlu.
3. Tambahkan gambar di halaman dengan teks alternatif yang menjelaskan isi foto, misalnya `alt="Panel akrilik hasil potong CNC Router"`.
4. Gunakan foto pekerjaan yang memang dikerjakan perusahaan dan jangan memakai teks alternatif untuk menjejalkan kata kunci.

## 5. Memperbarui gaya dan interaksi

- Ubah warna, ukuran huruf, jarak, dan tata letak di `assets/css/style.css`.
- Warna identitas kuning dan hitam diatur pada bagian `Fannani AOC palette` di bagian bawah `assets/css/style.css`.
- Animasi hero, efek hover, dan animasi saat elemen masuk ke layar diatur di bagian akhir `assets/css/style.css`; pemicunya ada di `assets/js/main.js`. Aturan `prefers-reduced-motion` mengurangi animasi bagi pengunjung yang memilih gerakan minimum di perangkatnya.
- Ubah perilaku interaktif di `assets/js/main.js`. JavaScript sebaiknya hanya menangani interaksi; konten utama harus tetap terbaca di HTML.
- Jika menambah komponen navigasi atau footer, samakan markup dan tautannya di seluruh halaman statis.
- Tautan aset harus relatif agar tetap bekerja pada GitHub Pages dengan alamat proyek. Dari beranda gunakan `assets/...`; dari halaman seperti `portofolio/index.html` gunakan `../assets/...`; dari halaman layanan seperti `layanan/cnc-router/index.html` gunakan `../../assets/...`.

Untuk mengganti foto sementara, cari URL Unsplash di atribut `src` pada halaman dan ganti dengan foto perusahaan. Foto Unsplash yang dipakai saat ini hanya visual contoh dan bukan bukti hasil pekerjaan perusahaan. Ikon memakai Font Awesome dari CDN jsDelivr; font tampilan memakai Google Fonts. Keduanya memerlukan koneksi internet pengunjung. Jika ingin aset di-host sendiri, unduh berkas yang sesuai dan ganti URL stylesheet di `<head>`.

### Mengaktifkan formulir WhatsApp

1. Buka `assets/js/main.js`.
2. Nomor Fannani AOC sudah terpasang sebagai `6282217429900`. Jika berubah, perbarui variabel `nomorWhatsApp` dengan kode negara dan nomor tanpa tanda `+`, spasi, atau strip.
3. Simpan, unggah perubahan, lalu kirim pesan percobaan dari formulir kontak.

Website ini tidak mengirim atau menyimpan data formulir sendiri. Formulir hanya menyusun pesan dan membuka WhatsApp di perangkat pengunjung.

Nama brand yang dipakai adalah **Fannani AOC (Art of Cutting)**. Sesuaikan teks brand, judul halaman, profil, dan footer jika identitas perusahaan berubah. Halaman Tentang Kami masih perlu dilengkapi dengan kota/area layanan serta jam operasional.

## 6. SEO dan domain

Untuk setiap halaman yang dapat diakses publik:

- Tulis `<title>` yang unik dan ringkas, serta deskripsi meta yang sesuai isi halaman.
- Gunakan satu `<h1>`, subjudul yang teratur, tautan internal yang relevan, dan teks gambar yang membantu.
- Isi fakta bisnis yang dapat diverifikasi: nama usaha, alamat/area, jam kerja, nomor kontak, jenis mesin, bahan, dan kemampuan produksi. Jangan mengarang klaim.
- Domain saat ini `https://fannaniaoc.xo.je`; canonical setiap halaman, `robots.txt`, dan `sitemap.xml` mengarah ke domain ini.
- File verifikasi Google Search Console harus tetap bernama `google4efd4a02e231c2b2.html` dan berada di root agar URL verifikasinya `/google4efd4a02e231c2b2.html`.
- Jika URL atau domain berubah, periksa tautan internal, canonical (jika dipakai), sitemap, profil bisnis, dan tautan yang telah dibagikan.

Jika domain berubah, perbarui canonical semua halaman, `robots.txt`, `sitemap.xml`, serta URL property di Google Search Console. Unggah file verifikasi Google ke root domain tanpa mengubah nama atau isinya.

## 7. Publikasi dan pembaruan

### GitHub Pages

1. Simpan perubahan ke repositori GitHub.
2. Pastikan sumber publikasi Pages menunjuk branch dan folder yang berisi `index.html` di root publikasi.
3. Tunggu proses Pages selesai, lalu buka URL situs dan periksa halaman yang diubah.
4. Jika memakai domain proyek `username.github.io/nama-repo/`, gunakan tautan relatif; path yang diawali `/` dapat mengarah ke root domain dan membuat aset gagal dimuat.

### InfinityFree

1. Workflow otomatis tersedia di `.github/workflows/deploy-infinityfree.yml`; workflow berjalan saat ada push ke branch `main`.
2. Di GitHub, buka **Settings → Secrets and variables → Actions**. Buat repository secrets `FTP_SERVER` (`ftpupload.net`), `FTP_USERNAME`, dan `FTP_PASSWORD` dari bagian FTP Details InfinityFree.
3. Buat repository variable `FTP_SERVER_DIR` dengan direktori tujuan yang tepat, misalnya `/htdocs/` atau `/namadomain/htdocs/` sesuai lokasi domain di akun FTP. Nilainya harus berakhir dengan `/`.
4. Workflow menggunakan FTPS pada port 21. Setelah secret dan variable dibuat, jalankan workflow **Deploy to InfinityFree** dari tab **Actions**, atau push perubahan baru ke `main`.
5. Jangan unggah folder pembungkus proyek. Workflow mengirim isi situs ke direktori tujuan dan mengecualikan dokumentasi serta halaman belajar.
6. Setelah deployment berhasil, kunjungi domain dan muat ulang tanpa cache jika browser masih menampilkan versi lama.

Jangan pernah menaruh password FTP di berkas proyek, commit, atau log Actions. Masukkan password hanya ke GitHub repository secret.

## 8. Pemeriksaan sebelum rilis

- Buka beranda dan setiap halaman baru; pastikan tidak ada halaman kosong atau tautan rusak.
- Periksa tampilan ponsel dan desktop, menu, tombol telepon/WhatsApp, serta foto.
- Pastikan halaman penting punya judul, deskripsi, `<h1>`, dan tautan navigasi.
- Pastikan nama domain di sitemap dan `robots.txt` benar setelah domain aktif.
- Formulir HTML saja tidak mengirim atau menyimpan pesan. Gunakan tautan WhatsApp/telepon atau sambungkan formulir ke layanan/backend yang memang dikonfigurasi.




