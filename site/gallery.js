(function () {
  var g = document.getElementById('tv-gallery');
  if (!g) return;
  var items = [].slice.call(g.querySelectorAll('.media-gallery-item'));
  var dots = [].slice.call(g.querySelectorAll('.media-gallery-dotnav-link'));
  var box = g.querySelector('.media-gallery-item-container');
  var cur = 0, timer, playing = true;
  function size() {
    var cs = getComputedStyle(g);
    var w = parseFloat(cs.getPropertyValue('--media-gallery-tile-width')) || items[0].offsetWidth;
    var gap = parseFloat(cs.getPropertyValue('--media-gallery-tile-gap')) || 13;
    return w + gap;
  }
  function go(i, instant) {
    cur = (i + items.length) % items.length;
    var s = size();
    items.forEach(function (it, n) {
      var d = n - cur;
      if (d > items.length / 2) d -= items.length;
      if (d < -items.length / 2) d += items.length;
      it.style.transition = instant ? 'none' : 'transform .6s cubic-bezier(.4,0,.2,1), opacity .6s';
      it.style.transform = 'translateX(' + d * s + 'px)';
      it.style.opacity = Math.abs(d) > 1 ? 0 : 1;
      it.setAttribute('aria-hidden', n === cur ? 'false' : 'true');
    });
    dots.forEach(function (a, n) {
      a.setAttribute('aria-selected', n === cur ? 'true' : 'false');
      a.parentNode.classList.toggle('current', n === cur);
    });
  }
  function play() { clearInterval(timer); if (playing) timer = setInterval(function () { go(cur + 1); }, 5500); }
  dots.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); go(n); play(); }); });
  var btn = g.querySelector('.media-gallery-dotnav-iconcontrol, .dotnav-iconcontrol, button');
  if (btn) btn.addEventListener('click', function () { playing = !playing; g.querySelector('.dotnav').classList.toggle('dotnav-timed-paused', !playing); play(); });
  var sx = null;
  g.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  g.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); } sx = null; });
  window.addEventListener('resize', function () { go(cur, true); });
  go(0, true); play();
})();
