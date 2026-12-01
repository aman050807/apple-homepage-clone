(function () {
  var mq = window.matchMedia('(min-width: 735px)');
  var secs = [].slice.call(document.querySelectorAll('.af-sec'));
  function sync() { secs.forEach(function (d) { d.open = mq.matches; }); }
  secs.forEach(function (d) {
    d.firstElementChild.addEventListener('click', function (e) { if (mq.matches) e.preventDefault(); });
  });
  mq.addEventListener('change', sync); sync();
})();
