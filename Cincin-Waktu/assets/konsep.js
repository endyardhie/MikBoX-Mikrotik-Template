/* Cincin-Waktu: pulau status di atas layar, cincin yang terisi saat mengetik, dan cincin sisa waktu. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, hal = document.body.getAttribute('data-page');
  var pulau = $('pulau'), user = $('username'), paket = $('packages');
  var lingkar = function (kelas, r) { return '<circle class="' + kelas + '" cx="100" cy="100" r="' + r + '" pathLength="100"/>'; };

  function kabar(kelas, teks) { pulau.className = 'pulau ' + kelas; $('pulauTeks').textContent = teks; }
  // "1d2h3m4s" dari RouterOS → detik
  function detik(s) {
    var n = 0;
    String(s || '').replace(/(\d+)([wdhms])/g, function (_, a, u) { n += a * { w: 604800, d: 86400, h: 3600, m: 60, s: 1 }[u]; });
    return n;
  }

  if (hal === 'login') {
    var isi = document.querySelectorAll('#cincin .isi'), diam = [14, 30, 48];
    var segar = function () {
      var n = user.value.trim().length, p = Math.min(n / 8, 1) * 100;
      Array.prototype.forEach.call(isi, function (c, i) { c.style.setProperty('--p', Math.max(diam[i] * (n ? .3 : 1), p * (1 - i * .12))); });
      if (root.classList.contains('menghubungkan')) kabar('', 'Menghubungkan…');
      else if (n) kabar('ketik', 'Memasukkan kode');
      else if (window.HS && HS.error) kabar('gagal', 'Login gagal');
      else kabar('', 'Belum terhubung');
    };
    user.addEventListener('input', segar);
    if (window.MutationObserver) new MutationObserver(segar).observe(root, { attributes: true, attributeFilter: ['class'] });
    segar();
  } else if (hal === 'status') {
    kabar('online', 'Terhubung');
    var sisa = detik(HS.timeLeft), sejak = detik(HS.uptime), teks = $('cincinTeks'), label = $('cincinLabel');
    var tile = document.querySelector('#stats .stat b'), mbx = $('timeLeft');
    if (sisa) {
      // Penuh saat baru masuk, menyusut sampai waktu sesi ini habis.
      label.textContent = 'Sisa waktu';
      teks.textContent = tile.textContent;
      $('cincinIsi').style.setProperty('--p', Math.max(sisa / (sisa + sejak) * 100, 1));
    } else {
      var salin = function () {
        var el = $('timeLeft'), t = el && el.querySelector('b').textContent;
        label.textContent = t && t !== '…' ? 'Sisa waktu' : 'Status';
        teks.textContent = t && t !== '…' ? t : 'Online';
      };
      salin();
      if (mbx && window.MutationObserver) new MutationObserver(salin).observe($('stats'), { childList: true, subtree: true, characterData: true });
    }
  } else if (hal === 'alogin') kabar('online', 'Terhubung');
  else if (hal === 'error') kabar('gagal', 'Ada masalah');
  else kabar('putus', 'Sudah keluar');

  // Cincin tiap paket: makin lama masa pakainya, makin penuh (urutan, bukan skala).
  function cincinPaket() {
    var kartu = Array.prototype.slice.call(paket.querySelectorAll('.pkg')), satuan = { menit: 60, jam: 3600, hari: 86400 };
    var data = kartu.map(function (p) {
      var t = p.querySelector('.pkg-time'), m = t && /(\d+) (menit|jam|hari)/.exec(t.textContent);
      return { p: p, m: m, s: m ? m[1] * satuan[m[2]] : 0 };
    });
    var urut = data.map(function (d) { return d.s; }).filter(function (s, i, a) { return s && a.indexOf(s) === i; }).sort(function (a, b) { return a - b; });
    data.forEach(function (d) {
      if (!d.m) return;
      var el = document.createElement('div');
      el.className = 'cincin'; el.setAttribute('aria-hidden', 'true');
      el.style.setProperty('--p', (urut.indexOf(d.s) + 1) / urut.length * 100);
      el.innerHTML = '<svg viewBox="0 0 200 200">' + lingkar('alur', 88) + lingkar('isi', 88) + '</svg><div class="cincin-tengah"><b>' + d.m[1] + '</b><small>' + d.m[2] + '</small></div>';
      d.p.insertBefore(el, d.p.firstChild);
    });
  }
  if (paket && window.MutationObserver) {
    var mo = new MutationObserver(function () { mo.disconnect(); cincinPaket(); });
    mo.observe(paket, { childList: true });
  }

  // Cincin di sekeliling ikon navbar yang aktif
  function cincinNav() {
    Array.prototype.forEach.call(document.querySelectorAll('.nav-ikon'), function (n) {
      if (!n.querySelector('.nav-cincin')) n.insertAdjacentHTML('beforeend', '<svg class="nav-cincin" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.5" pathLength="100"/></svg>');
    });
  }
  var nav = $('nav');
  if (nav) { cincinNav(); if (window.MutationObserver) new MutationObserver(cincinNav).observe(nav, { childList: true }); }
})();
