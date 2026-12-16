# Warung-Tenda — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **warung, toko kelontong, pulsa, dan RT/RW Net**. Terinspirasi spanduk tenda kaki lima: atap terpal belang,
nama usaha dengan huruf besar berbayang, spanduk kain diikat di sudut, dan harga paket sebagai teks paling menonjol.

Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`merah`, `hijau`, `biru`, `oranye`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Warung-Tenda` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Warung-Tenda`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Paket, harga, waktu main, dan masa aktif diambil otomatis dari MikBoX.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
