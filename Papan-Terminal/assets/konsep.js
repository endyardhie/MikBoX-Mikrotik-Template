/* Papan-Terminal: harga paket tampil sebagai kepingan papan keberangkatan. MIT. */
(function () {
  var list = document.getElementById('packages');
  if (!list || !window.MutationObserver) return;
  new MutationObserver(function (_, seen) {   // app.js mengisi daftar sekali, setelah MikBoX menjawab
    seen.disconnect();
    Array.prototype.forEach.call(list.querySelectorAll('.pkg-price'), function (price) {
      var text = price.textContent;
      price.setAttribute('role', 'img');
      price.setAttribute('aria-label', text);
      price.innerHTML = text.split('').map(function (c, i) { return '<i style="--n:' + i + '">' + c + '</i>'; }).join('');
    });
  }).observe(list, { childList: true });
})();
