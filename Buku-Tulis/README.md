# Buku-Tulis — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **sekolah, kampus, pesantren, dan bimbel**. Nama hotspot ada di label sampul buku, isinya kertas bergaris
dengan garis tepi merah, judul tulisan tangan, dan daftar paket berbentuk tabel jadwal pelajaran.

Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`biru`, `merah`, `hijau`, `ungu`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Buku-Tulis` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Buku-Tulis`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Paket, harga, waktu main, dan masa aktif diambil otomatis dari MikBoX.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.
- Tulisan tangan hanya dipakai untuk judul. Kode voucher memakai huruf cetak agar `0`/`O` dan `1`/`l` mudah dibedakan.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
