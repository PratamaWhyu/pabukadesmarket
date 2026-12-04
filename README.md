# PabukaDes — Marketplace Promosi UMKM Desa

Aplikasi frontend React + Vite untuk marketplace promosi produk UMKM desa. Model bisnis mengikuti keputusan proyek:

- PabukaDes menjadi etalase/promosi dan penghubung pembeli dengan UMKM.
- Pembeli dapat menjelajahi produk dan toko dari beberapa desa.
- Keranjang dapat berisi produk dari banyak toko.
- Pembeli memilih produk melalui checkbox dan dapat mengubah kuantitas.
- Setiap proses checkout hanya untuk satu toko.
- Checkout menyusun rincian produk dan membuka WhatsApp milik toko terpilih.
- Pembayaran, ongkos kirim, dan penyelesaian transaksi dilakukan langsung oleh pembeli dan penjual di luar PabukaDes.

## Fitur halaman

1. Beranda: hero, kategori, produk unggulan, toko pilihan, dan jelajah desa.
2. Katalog produk: pencarian, filter kategori, filter desa, batas harga, pengurutan.
3. Detail produk: deskripsi, harga, stok, toko, tambah keranjang, favorit.
4. Direktori UMKM dan halaman profil toko.
5. Jelajahi desa.
6. Keranjang multi-toko: checkbox per produk/toko, tambah-kurang kuantitas, hapus item, subtotal pilihan, validasi satu toko per checkout, pesan WhatsApp.
7. Favorit.
8. Form masuk demo dan pendaftaran UMKM demo.
9. Dashboard UMKM: tambah, edit, hapus produk; informasi toko.
10. Dashboard admin: ringkasan, daftar UMKM, verifikasi demo, daftar produk.

## Menjalankan secara lokal

Memerlukan Node.js versi LTS.

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (umumnya `http://localhost:5173`). Untuk memeriksa hasil build lokal:

```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages

Proyek ini sudah dilengkapi GitHub Actions pada `.github/workflows/deploy.yml` dan konfigurasi Vite yang membaca nama repository secara otomatis saat proses build GitHub Actions. Aplikasi menggunakan hash-based navigation (`#/produk`, `#/keranjang`, dan seterusnya), sehingga halaman internal tetap dapat dibuka saat di-host di GitHub Pages.

1. Buat repository baru di GitHub, misalnya `pabukades-marketplace`.
2. Ekstrak ZIP, lalu buka terminal di folder proyek yang berisi `package.json`.
3. Jalankan perintah berikut (ganti URL repository sesuai milikmu):

   ```bash
   git init
   git add .
   git commit -m "Initial PabukaDes marketplace"
   git branch -M main
   git remote add origin https://github.com/USERNAME/pabukades-marketplace.git
   git push -u origin main
   ```

4. Di GitHub, buka repository → **Settings** → **Pages**.
5. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
6. Buka tab **Actions**. Workflow `Deploy PabukaDes to GitHub Pages` akan berjalan otomatis setelah push.
7. Setelah workflow berstatus sukses, buka alamat Pages yang ditampilkan di **Settings → Pages**. Untuk repository bernama `pabukades-marketplace`, format alamat umumnya `https://USERNAME.github.io/pabukades-marketplace/`.

Setiap perubahan yang di-push ke branch `main` atau `master` akan memicu build dan deploy ulang secara otomatis. Jika branch default repository menggunakan nama lain, tambahkan nama branch tersebut pada bagian `on.push.branches` di workflow.

### Jika memakai repository `USERNAME.github.io`

Konfigurasi Vite otomatis memakai base `/` untuk repository user/organization site. Untuk repository proyek biasa (`USERNAME.github.io/NAMA-REPOSITORY/`), nama repository dipakai otomatis sebagai base path.

## Data demo

Data contoh berada pada `src/App.jsx`, pada variabel `initialShops` dan `initialProducts`. Data toko, produk, keranjang, favorit, dan user demo disimpan di `localStorage` browser. Gunakan menu akun untuk masuk sebagai pembeli, UMKM, atau admin (mode demo).

Nomor WhatsApp toko adalah nomor dummy. Sebelum digunakan, ganti nilai `phone` pada `initialShops` dengan nomor WhatsApp UMKM yang benar (format internasional tanpa `+`, contoh `62812...`). Foto produk menggunakan URL gambar eksternal sebagai ilustrasi.

## Batasan versi GitHub Pages

GitHub Pages hanya meng-host file frontend statis. Artinya, versi ini dapat dipakai untuk demo tampilan dan interaksi browser, tetapi belum menjadi sistem multi-user produksi:

- Data tersimpan di `localStorage` masing-masing browser/perangkat, bukan database bersama.
- Login, role, verifikasi admin, dan dashboard masih simulasi frontend; jangan gunakan untuk mengamankan data atau akses sungguhan.
- Produk yang ditambahkan penjual hanya tersimpan di browser yang digunakan.
- Nomor WhatsApp masih nomor dummy sampai diganti.
- Tidak ada Laravel API, MySQL, autentikasi server, upload gambar server-side, atau transaksi pembayaran.
- Tautan WhatsApp hanya membuka chat dan mengisi draft pesan; pembeli tetap harus menekan tombol kirim di WhatsApp.

Untuk marketplace yang benar-benar digunakan banyak UMKM dari perangkat berbeda, frontend dapat tetap di-host di GitHub Pages, tetapi data dan autentikasi perlu dihubungkan ke backend/API yang di-host terpisah.

## Struktur

```text
pabukades-marketplace/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```
