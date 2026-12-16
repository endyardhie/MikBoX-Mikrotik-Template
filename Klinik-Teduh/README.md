# Klinik-Teduh — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **klinik, rumah sakit, apotek, kantor pelayanan, dan ruang tunggu**. Huruf besar dan kontras tinggi, panduan
3 langkah, tombol **A+** untuk memperbesar tulisan, kode voucher berbentuk tiket antrean, dan bayangan daun di latar.

Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `konsep.js` (tombol perbesar huruf), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`hijau`, `biru`, `ungu`, `jingga`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Klinik-Teduh` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Klinik-Teduh`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Paket, harga, waktu main, dan masa aktif diambil otomatis dari MikBoX.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
