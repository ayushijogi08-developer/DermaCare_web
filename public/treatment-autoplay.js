/* Treatments autoplay: advances every ~6s, pauses on hover/focus/off-screen,
   stops for good as soon as the visitor clicks something. Desktop only. */
(function () {
  var tries = 0;
  var wait = setInterval(function () {
    var sec = document.getElementById('treatments');
    if (!sec && ++tries < 100) return;
    clearInterval(wait);
    if (!sec) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sec.classList.add('tx-auto');

    sec.addEventListener('animationend', function (e) {
      if (e.animationName !== 'txfill') return;
      if (!matchMedia('(min-width: 900px)').matches || sec.classList.contains('tx-off')) return;
      var items = [].slice.call(sec.querySelectorAll('.tx-item'));
      var i = items.indexOf(sec.querySelector('.tx-item.is-open'));
      if (i >= 0 && i < items.length - 1) {
        items[i + 1].querySelector('.tx-trigger').click();
      } else {
        var tabs = [].slice.call(sec.querySelectorAll('.tx-tab'));
        var a = tabs.findIndex(function (t) { return t.classList.contains('is-active'); });
        tabs[(a + 1) % tabs.length].click();
      }
    });

    sec.addEventListener('click', function (e) {
      if (e.isTrusted) sec.classList.add('tx-off');
    });

    new IntersectionObserver(function (en) {
      sec.classList.toggle('tx-offscreen', en[0].intersectionRatio < 0.6);
    }, { threshold: [0, 0.6, 1] }).observe(sec);
  }, 100);
})();
