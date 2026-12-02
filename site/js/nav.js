(function () {
  var nav = document.querySelector('.an');
  if (!nav) return;
  var fly = document.querySelector('.an-flyout');
  var triggers = [].slice.call(nav.querySelectorAll('[data-menu]'));
  var panels = {};
  [].forEach.call(document.querySelectorAll('.an-panel'), function (p) { panels[p.id.slice(4)] = p; });
  var current = null, timer;

  function show(name) {
    if (current === name) return;
    clearTimeout(timer);
    Object.keys(panels).forEach(function (k) {
      var p = panels[k];
      if (k === name) { p.hidden = false; void p.offsetWidth; p.classList.add('is-on'); }
      else { p.classList.remove('is-on'); p.hidden = true; }
    });
    triggers.forEach(function (t) { t.setAttribute('aria-expanded', t.getAttribute('data-menu') === name ? 'true' : 'false'); });
    nav.classList.add('is-open');
    fly.setAttribute('aria-hidden', 'false');
    fly.style.top = (nav.offsetTop + 44) + 'px';
    fly.style.height = panels[name].offsetHeight + 'px';
    current = name;
    if (name === 'search') { var i = panels.search.querySelector('input'); setTimeout(function () { i.focus(); }, 60); }
  }
  function hide() {
    if (!current) return;
    nav.classList.remove('is-open');
    fly.style.height = '0px';
    fly.setAttribute('aria-hidden', 'true');
    triggers.forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });
    Object.keys(panels).forEach(function (k) { panels[k].classList.remove('is-on'); });
    var old = current; current = null;
    setTimeout(function () { if (!current) panels[old].hidden = true; }, 260);
  }
  function desktop() { return window.matchMedia('(min-width: 768px)').matches; }

  triggers.forEach(function (t) {
    var name = t.getAttribute('data-menu');
    var click = name === 'search' || name === 'bag';
    t.addEventListener('mouseenter', function () {
      if (!desktop() || click) return;
      clearTimeout(timer);
      timer = setTimeout(function () { show(name); }, current ? 0 : 120);
    });
    t.addEventListener('focus', function () { if (desktop() && !click) show(name); });
    if (click) t.addEventListener('click', function (e) {
      if (!desktop() && name === 'bag') return;
      e.preventDefault();
      if (current === name) hide(); else show(name);
    });
  });
  [nav, fly].forEach(function (el) {
    el.addEventListener('mouseleave', function () {
      if (!desktop() || current === 'search' || current === 'bag') return;
      clearTimeout(timer); timer = setTimeout(hide, 150);
    });
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
  });
  document.querySelector('.an-curtain').addEventListener('click', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hide(); closeMobile(); } });
  window.addEventListener('resize', function () { hide(); closeMobile(); });

  var mb = nav.querySelector('.an-menubtn'), mm = document.getElementById('an-mobile');
  function openMobile() { mm.hidden = false; void mm.offsetWidth; mm.classList.add('is-on'); mb.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
  function closeMobile() { if (!mm.classList.contains('is-on')) return; mm.classList.remove('is-on'); mb.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  mb.addEventListener('click', openMobile);
  mm.querySelector('.an-mclose').addEventListener('click', closeMobile);
  var bar = document.querySelector('.ac');
  if (bar) bar.querySelector('.ac-x').addEventListener('click', function () { bar.remove(); });
})();
