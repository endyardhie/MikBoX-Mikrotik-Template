# Papan-Terminal — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **terminal, stasiun, bandara, pelabuhan, travel, dan rest area**. Nama hotspot di rambu gantung, formulir
berbentuk boarding pass, dan harga paket di papan keberangkatan yang kepingannya berputar.

Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `konsep.js` (kepingan harga), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`kuning`, `biru`, `hijau`, `merah`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Papan-Terminal` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Papan-Terminal`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Paket, harga, waktu main, dan masa aktif diambil otomatis dari MikBoX.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
