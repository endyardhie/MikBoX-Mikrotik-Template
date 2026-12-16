/* Layar-Utama: widget jam analog memakai jam HP pelanggan. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  if (!$('jam')) return;
  var d = new Date(), det = d.getSeconds();
  $('jDetik').style.animationDelay = -det + 's';
  function putar() {
    var t = new Date(), m = t.getMinutes() + t.getSeconds() / 60;
    $('jMenit').style.transform = 'rotate(' + m * 6 + 'deg)';
    $('jJam').style.transform = 'rotate(' + (t.getHours() % 12 * 30 + m / 2) + 'deg)';
    $('jam').setAttribute('aria-label', 'Pukul ' + ('0' + t.getHours()).slice(-2) + '.' + ('0' + t.getMinutes()).slice(-2));
  }
  putar(); setInterval(putar, 5000);
})();
