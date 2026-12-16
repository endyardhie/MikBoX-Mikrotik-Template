/* =====================================================================
 *  KOST-CERIA — PENGATURAN LOGIN PAGE (satu-satunya file yang perlu diedit)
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
  namaHotspot: "Kost Ceria",
  slogan: "Wi-Fi untuk semua penghuni",
  logo: "",                          // "" = ikon bawaan. Contoh: "logo.png" (upload ke folder yang sama)
  pengumuman: "",                    // "" = mati. Contoh: "Gangguan jaringan pukul 22.00–23.00"
  footer: "Kost Ceria",

  /* ---------- Tampilan ---------- */
  warna: "terakota",                 // "terakota", "toska", "kuning", "biru"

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
    { judul: "Satu voucher untuk berapa perangkat?", isi: "Tergantung paketnya. Tanyakan ke pengelola kost bila perlu lebih dari satu perangkat." },
    { judul: "Di mana melihat sisa waktu?", isi: "Saat terhubung, buka http://wi.fi untuk melihat kode voucher dan sisa waktunya." },
    { judul: "", isi: "Tolong jaga ketenangan setelah pukul 22.00." },
  ],

  /* ---------- Menu Kontak ("" = disembunyikan) ---------- */
  whatsapp: "",                      // contoh: "6281234567890"
  instagram: "",                     // contoh: "https://instagram.com/namaakun"
  facebook: "",
  tiktok: "",
};
