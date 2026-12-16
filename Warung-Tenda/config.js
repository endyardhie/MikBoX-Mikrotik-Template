/* =====================================================================
 *  WARUNG-TENDA — PENGATURAN LOGIN PAGE (satu-satunya file yang perlu diedit)
 *  Author : Endy Ardhie
 *
 *  Ubah nilai di antara tanda kutip "...", simpan, lalu upload ulang file ini
 *  ke folder hotspot router (Winbox → Files).
 *    - Teks selalu di dalam tanda kutip:  "seperti ini"
 *    - true = aktif, false = mati
 *    - Isian kosong "" = bagian itu disembunyikan
 *    - Jangan hapus tanda koma di akhir baris
 * ===================================================================== */

var CONFIG = {

  /* ---------- Identitas ---------- */
  namaHotspot: "Warung Berkah",
  slogan: "Sedia Wi-Fi, murah dan kencang",
  logo: "",                          // "" = ikon bawaan. Contoh: "logo.png" (upload ke folder yang sama)
  pengumuman: "",                    // "" = mati. Contoh: "Gangguan jaringan pukul 22.00–23.00"
  footer: "Warung Berkah",

  /* ---------- Tampilan ---------- */
  warna: "merah",                    // "merah", "hijau", "biru", "oranye"

  /* ---------- Form login ---------- */
  loginMember: true,                 // true = ada pilihan Username + Password
  hurufVoucher: "biasa",             // "biasa", "besar" (otomatis HURUF BESAR), "kecil"
  tombolTrial: true,                 // tampil hanya bila trial aktif di server profile router

  /* ---------- Jual voucher online (MikBoX + QRIS) ---------- */
  mikbox: {
    alamat: "https://mikbox.mediakomputer.com",
    idToko: "",                      // dari MikBoX → Router → Jual Online. "" = menu Paket disembunyikan
    // Daftar paket & harga diambil otomatis dari MikBoX, tidak perlu ditulis di sini.
  },

  /* ---------- Info / tanya jawab di menu Bantuan ([] = disembunyikan) ---------- */
  judulInfo: "Info & tanya jawab",
  info: [
    // judul diisi = pertanyaan yang bisa diketuk untuk membuka jawabannya (FAQ)
    // judul ""    = teks biasa (pengumuman, aturan, jam operasional, dll). Baris baru: \n
    { judul: "Bagaimana cara beli voucher?", isi: "Buka menu Paket, pilih paketnya, lalu bayar QRIS dari aplikasi bank atau e-wallet apa saja, voucher langsung aktif." },
    { judul: "Bisa bayar tunai?", isi: "Bisa. Beli voucher langsung di warung, lalu ketik kodenya di menu Masuk." },
    { judul: "Di mana melihat sisa waktu?", isi: "Saat terhubung, buka http://wi.fi untuk melihat kode voucher dan sisa waktunya." },
    { judul: "", isi: "Terima kasih sudah mampir." },
  ],

  /* ---------- Menu Kontak ("" = disembunyikan) ---------- */
  whatsapp: "",                      // contoh: "6281234567890"
  instagram: "",                     // contoh: "https://instagram.com/namaakun"
  facebook: "",
  tiktok: "",
};
