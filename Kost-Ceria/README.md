# Kost-Ceria — login page hotspot MikroTik untuk MikBoX

Author: **Endy Ardhie**

Untuk **kost, kontrakan, homestay, dan rusun**. Halaman adalah gedung kost: tiap bagian satu lantai, paket sebagai
pintu kamar, dan jendelanya menyala satu per satu saat kode voucher diketik.

Fungsinya sama dengan `New-MikBoX`: login voucher/member (CHAP), trial, beli voucher QRIS lewat MikBoX,
cek voucher, sisa waktu main & masa aktif di halaman status, info/FAQ.

| File | Isi |
|---|---|
| `config.js` | **Satu-satunya file yang perlu diedit** (nama, logo, warna, info/FAQ, kontak, MikBoX) |
| `login.html`, `status.html`, … | Halaman hotspot |
| `assets/` | `app.js` (mesin, sama di semua template), `konsep.js` (jendela menyala), `style.css`, `md5.js`, `fonts/` |

## Pasang

1. Edit `config.js`: `namaHotspot`, `slogan`, `warna` (`terakota`, `toska`, `kuning`, `biru`), `mikbox.idToko`.
2. Opsional: logo PNG/WebP transparan. Upload ke folder ini lalu isi `logo: "logo.png"`.
3. Upload seluruh folder `Kost-Ceria` ke router (Winbox → Files).
4. **IP → Hotspot → Server Profiles** → profil hotspot → **HTML Directory** = `Kost-Ceria`.
5. Walled-garden ke alamat MikBoX (lihat MikBoX → Router → Jual Online).

## Catatan

- Paket, harga, waktu main, dan masa aktif diambil otomatis dari MikBoX.
- Font dan gambar sudah ada di dalam folder, jadi tampil utuh walau pelanggan belum punya internet.

Lisensi: MIT (lihat `LICENSE`). Font di `assets/fonts/` berlisensi SIL OFL 1.1. Ilustrasi dan desain ditulis sendiri untuk MikBoX.
