(function () {
  var g = document.querySelector('.av');
  if (!g) return;
  var items = [].slice.call(g.querySelectorAll('.av-item'));
  var dots = [].slice.call(g.querySelectorAll('.av-dots a'));
  var btn = g.querySelector('.av-play');
  var cur = 0, timer, playing = true;
  function size() {
    var cs = getComputedStyle(g);
    return parseFloat(cs.getPropertyValue('--w')) + parseFloat(cs.getPropertyValue('--gap'));
  }
  function go(i, instant) {
    cur = (i + items.length) % items.length;
    var s = size();
    items.forEach(function (it, n) {
      var d = n - cur;
      if (d > items.length / 2) d -= items.length;
      if (d < -items.length / 2) d += items.length;
      it.style.transition = instant || Math.abs(d) > 1 ? 'none' : 'transform .6s cubic-bezier(.4,0,.2,1), opacity .6s';
      it.style.transform = 'translateX(' + d * s + 'px)';
      it.style.opacity = Math.abs(d) > 1 ? 0 : 1;
      it.setAttribute('aria-hidden', n === cur ? 'false' : 'true');
    });
    dots.forEach(function (a, n) { a.parentNode.classList.toggle('current', n === cur); });
    items.forEach(function (it, n) { it.classList.toggle('cur', n === cur); });
  }
  function schedule() { clearInterval(timer); if (playing) timer = setInterval(function () { go(cur + 1); }, 5500); }
  dots.forEach(function (a, n) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(n); schedule(); });
  });
  btn.addEventListener('click', function () {
    playing = !playing;
    g.classList.toggle('is-paused', !playing);
    btn.setAttribute('aria-label', playing ? 'Pause gallery' : 'Play gallery');
    schedule();
  });
  var x0 = null;
  g.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  g.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); schedule(); }
  });
  window.addEventListener('resize', function () { go(cur, true); });
  go(0, true); schedule();
})();
