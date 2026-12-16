/* Klinik-Teduh: tombol A+ memperbesar semua tulisan dan diingat di perangkat. MIT. */
(function () {
  var root = document.documentElement, btn = document.getElementById('huruf'), saved = null;
  function set(big) {
    root.setAttribute('data-huruf', big ? 'besar' : 'biasa');
    btn.setAttribute('aria-pressed', big ? 'true' : 'false');
  }
  try { saved = localStorage.getItem('mbx-huruf'); } catch (e) {}
  set(saved === 'besar');
  btn.onclick = function () {
    var big = root.getAttribute('data-huruf') !== 'besar';
    set(big);
    try { localStorage.setItem('mbx-huruf', big ? 'besar' : 'biasa'); } catch (e) {}
  };
})();
