/* Bottom navbar: satu halaman login dibagi menjadi beberapa layar (Masuk, Paket, Bantuan, Kontak).
   File ini sama di semua template bergaya iOS. Layar yang isinya kosong tidak muncul di navbar. */
(function () {
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var nav = $('nav'), btn = $('loginBtn'), shop = $('shop');

  var IKON = {
    masuk: '<circle cx="8" cy="8" r="4.6"/><path d="M11.3 11.3L20.5 20.5M15.6 15.6l2.6-2.6M18.9 18.9l2-2"/>',
    status: '<path d="M4.6 18.5a9 9 0 1 1 14.8 0"/><path d="M12 13.5l3.6-4.6"/><circle cx="12" cy="13.5" r="1.3" fill="currentColor"/>',
    paket: '<path d="M4 6h16a1.5 1.5 0 0 1 1.5 1.5V10a2 2 0 0 0 0 4v2.5A1.5 1.5 0 0 1 20 18H4a1.5 1.5 0 0 1-1.5-1.5V14a2 2 0 0 0 0-4V7.5A1.5 1.5 0 0 1 4 6z"/><path d="M14.5 6v2M14.5 11v2M14.5 16v2"/>',
    bantuan: '<path d="M12 3.5c5 0 9 3.5 9 8s-4 8-9 8c-1 0-2-.1-2.9-.4L4.5 20.5l1-3.6A7.5 7.5 0 0 1 3 11.5c0-4.5 4-8 9-8z"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.8-1.1 1.5"/><circle cx="12" cy="15.6" r=".6" fill="currentColor"/>',
    kontak: '<path d="M6.6 3.5h2.2l1.7 4.3-2.2 1.6a12 12 0 0 0 5.8 5.8l1.6-2.2 4.3 1.7v2.2a3 3 0 0 1-3.2 3A15.5 15.5 0 0 1 3.6 6.7a3 3 0 0 1 3-3.2z"/>'
  };

  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var aktif = null, minta = location.hash.slice(1), sentuh = false;

  function berisi(v) {
    var isi = v.querySelector('[data-isi]');
    return !isi || (!isi.hidden && isi.childElementCount > 0);
  }
  function tampil() { return views.filter(berisi); }

  function pergi(id) {
    var ada = tampil(), i = ada.map(function (v) { return v.id; }).indexOf(id);
    if (i < 0) return;
    var dulu = aktif ? ada.indexOf(aktif) : i;
    if (aktif !== ada[i]) {
      aktif = ada[i];
      views.forEach(function (v) { v.hidden = v !== aktif; });
      root.setAttribute('data-arah', i > dulu ? 'maju' : i < dulu ? 'mundur' : 'awal');
      root.setAttribute('data-layar', aktif.id);
      if (sentuh) window.scrollTo(0, 0);
    }
    root.style.setProperty('--i', i);
    root.style.setProperty('--n', ada.length);
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function susun() {
    var ada = tampil();
    nav.innerHTML = '<span class="nav-pil" aria-hidden="true"></span>' + ada.map(function (v) {
      return '<a href="#' + v.id + '"><span class="nav-ikon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + IKON[v.id] + '</svg></span><span class="nav-teks">' + v.getAttribute('aria-label') + '</span></a>';
    }).join('');
    nav.hidden = ada.length < 2;
    var mau = !sentuh && minta && ada.some(function (v) { return v.id === minta; }) ? minta : (aktif || ada[0]).id;
    pergi(mau);
  }

  if (nav) {
    susun();
    // Daftar paket datang belakangan dari MikBoX: tab Paket baru muncul saat isinya ada.
    if (shop && window.MutationObserver) new MutationObserver(function () { urutkan(); ajak(); susun(); }).observe(shop, { attributes: true, attributeFilter: ['hidden'] });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      sentuh = true;
      pergi(a.hash.slice(1));
      // Alamat ikut berubah supaya layar tetap sama saat halaman status memuat ulang sendiri.
      try { history.replaceState(null, '', a.hash); } catch (err) {}
    });
  }

  // "Belum punya voucher? Beli mulai Rp5.0"
  function ajak() {
    var el = $('ajakan');
    if (!el || shop.hidden) return;
    var harga = Array.prototype.map.call(shop.querySelectorAll('.pkg-price'), function (p) { return +p.textContent.replace(/\D/g, ''); });
    el.querySelector('b').textContent = 'Beli mulai Rp' + String(Math.min.apply(null, harga)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    el.hidden = false;
  }

  // Pil pilihan Voucher / Member bergeser
  var tabs = $('tabs');
  if (tabs) tabs.addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (t) tabs.classList.toggle('kanan', t.getAttribute('data-mode') === 'member');
  });

  // Papan ketik HP terbuka: navbar menyingkir supaya tidak menutupi kolom isian
  var sempit = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  document.addEventListener('focusin', function (e) { if (sempit && e.target.matches('input')) root.classList.add('mengetik'); });
  document.addEventListener('focusout', function () { root.classList.remove('mengetik'); });

  // Bahan animasi untuk CSS: --ketik (0–1) = panjang kode yang diketik, --lama (0–1) = urutan masa pakai paket
  var user = $('username');
  if (user) {
    var isi = function () { var n = user.value.trim().length; root.style.setProperty('--ketik', Math.min(n / 8, 1)); root.classList.toggle('sudah-isi', n > 0); };
    user.addEventListener('input', isi);
    isi();
  }
  function urutkan() {
    var satuan = { menit: 60, jam: 3600, hari: 86400 }, pk = Array.prototype.slice.call(shop.querySelectorAll('.pkg'));
    var detik = pk.map(function (p) { var m = /(\d+) (menit|jam|hari)/.exec(p.textContent.replace(p.querySelector('b').textContent, '')); return m ? m[1] * satuan[m[2]] : 0; });
    var urut = detik.filter(function (d, i) { return detik.indexOf(d) === i; }).sort(function (a, b) { return a - b; });
    pk.forEach(function (p, i) { p.style.setProperty('--lama', (urut.indexOf(detik[i]) + 1) / urut.length); });
  }

  // Tombol Masuk dimatikan app.js saat data dikirim: tampilkan "sedang menghubungkan"
  if (btn) {
    var kirim = function () { root.classList.toggle('menghubungkan', btn.disabled); };
    if (window.MutationObserver) new MutationObserver(kirim).observe(btn, { attributes: true, attributeFilter: ['disabled'] });
    kirim();
    window.addEventListener('pageshow', function (e) { if (e.persisted) btn.disabled = false; });
  }
})();
