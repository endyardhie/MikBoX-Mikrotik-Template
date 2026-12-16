# Buku-Tulis — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **sekolah, kampus, pesantren, dan bimbel**. Gaya aplikasi Catatan di iPad: pensil menulis di kertas bergaris saat kode
diketik, dan paket berupa kertas tempel warna. Navbar berupa kotak alat tulis, alat yang dipakai naik ke atas.

Halaman login dibagi menjadi empat menu di **navbar bawah**: Masuk, Paket, Bantuan, dan Kontak. Menu yang isinya kosong
tidak ditampilkan. Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `navbar.js` (navbar bawah), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`biru`, `merah`, `hijau`, `ungu`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Buku-Tulis` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Buku-Tulis`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Menu **Paket** muncul setelah `idToko` diisi dan daftar paket berhasil diambil dari MikBoX.
- Menu **Kontak** muncul bila minimal satu kontak di `config.js` diisi.
- Animasi mati bila HP meminta gerak dikurangi.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
