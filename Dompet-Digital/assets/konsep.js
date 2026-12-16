/* Dompet-Digital: kode yang diketik tercetak di kartu tiket, dan paket jadi tumpukan kartu yang bisa dibuka. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var kode = $('tiketKode'), user = $('username'), paket = $('packages'), lama = '';

  function cetak() {
    var v = user.value.trim();
    kode.innerHTML = '';
    if (!v) { for (var k = 0; k < 6; k++) kode.appendChild(document.createElement('i')).className = 'kosong'; }
    v.slice(0, 24).split('').forEach(function (h, i) {
      var el = document.createElement('i');
      el.textContent = h;
      if (i >= lama.length) el.className = 'baru';
      kode.appendChild(el);
    });
    lama = v;
  }
  if (kode) {
    if (window.HS && HS.ip) $('tiketIp').textContent = HS.ip;
    user.addEventListener('input', cetak);
    $('tabs').addEventListener('click', function () { $('tiketJenis').textContent = $('passField').hidden ? 'Voucher' : 'Member'; });
    cetak();
  }

  function tumpuk() {
    var kartu = Array.prototype.slice.call(paket.querySelectorAll('.pkg'));
    kartu.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'pkg-buka';
      b.setAttribute('aria-label', 'Lihat ' + p.querySelector('b').textContent + ', ' + p.querySelector('.pkg-price').textContent);
      b.onclick = function () { buka(p); };
      p.insertBefore(b, p.firstChild);
    });
    buka(kartu[0]);
    function buka(p) {
      kartu.forEach(function (x) {
        x.classList.toggle('buka', x === p);
        x.querySelector('.pkg-buka').setAttribute('aria-expanded', x === p ? 'true' : 'false');
      });
    }
  }
  if (paket && window.MutationObserver) {
    var mo = new MutationObserver(function () { mo.disconnect(); tumpuk(); });
    mo.observe(paket, { childList: true });
  }
})();
