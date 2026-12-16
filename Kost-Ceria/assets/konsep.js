/* Kost-Ceria: satu jendela menyala untuk tiap huruf kode yang diketik. MIT. */
(function () {
  var user = document.getElementById('username'), win = document.querySelectorAll('.jendela i');
  if (!user) { Array.prototype.forEach.call(win, function (w) { w.className = 'on'; }); return; }
  var light = function () {
    Array.prototype.forEach.call(win, function (w, i) { w.className = i < user.value.length ? 'on' : ''; });
  };
  user.addEventListener('input', light);
  light();
})();
