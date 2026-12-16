/* Peta-Sinyal: pin di peta berganti nama dan ikon mengikuti layar yang dibuka. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, pin = $('pin'), badan = $('pinBadan'), awal = badan.innerHTML;
  var hotspot = (window.CONFIG && CONFIG.namaHotspot) || 'Hotspot';
  var NAMA = { paket: 'Kios voucher', bantuan: 'Pusat bantuan', kontak: 'Hubungi kami' };
  function pasang() {
    var id = root.getAttribute('data-layar'), ikon = NAMA[id] && document.querySelector('.nav a[href="#' + id + '"] svg');
    $('pinNama').textContent = NAMA[id] || hotspot;
    badan.innerHTML = ikon ? ikon.outerHTML : awal;
    pin.classList.remove('jatuh'); void pin.offsetWidth; pin.classList.add('jatuh');
  }
  pasang();
  if (window.MutationObserver) new MutationObserver(pasang).observe(root, { attributes: true, attributeFilter: ['data-layar'] });
})();
