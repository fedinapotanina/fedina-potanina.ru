// 28.12.2026: облако сигналов на картинке (аудит, ведение, самообучающийся маркетинг).
// Карточки-проблемы беспорядочно падают на картинку, потом по одной встают в аккуратную сетку
// по центру картинки (3 колонки, на узком экране 2 или 1) и показывают решение.
(function () {
  var box = document.querySelector('.alerts');
  if (!box) return;
  var A = [].slice.call(box.querySelectorAll('.al'));
  var visible = function (el) { return getComputedStyle(el).display !== 'none'; };

  // высота карточки в итоговом виде (с решением) при ширине w: меряем копию
  function measure(el, w) {
    var c = el.cloneNode(true);
    c.className = 'al in done';
    c.style.cssText += ';display:block;transition:none;visibility:hidden;left:0;top:0;width:' + w + 'px';
    box.appendChild(c);
    var h = c.offsetHeight;
    box.removeChild(c);
    return h;
  }

  function layout() {
    var cards = A.filter(visible);
    var W = box.clientWidth, H = box.clientHeight;
    var cols = W >= 900 ? 3 : (W >= 600 ? 2 : 1);
    var gap = 14, pad = Math.max(16, Math.round(W * 0.05));
    var fw = Math.floor((W - 2 * pad - (cols - 1) * gap) / cols);
    var hs = cards.map(function (el) { return measure(el, fw); });
    var rows = [];
    hs.forEach(function (h, i) { var r = Math.floor(i / cols); rows[r] = Math.max(rows[r] || 0, h); });
    var total = rows.reduce(function (a, b) { return a + b; }, 0) + gap * (rows.length - 1);
    var y0 = Math.max(16, Math.round((H - total) / 2));
    cards.forEach(function (el, i) {
      var r = Math.floor(i / cols), c = i % cols, y = y0;
      for (var k = 0; k < r; k++) y += rows[k] + gap;
      el.style.setProperty('--fw', fw + 'px');
      el.style.setProperty('--fx', (pad + c * (fw + gap)) + 'px');
      el.style.setProperty('--fy', y + 'px');
    });
  }

  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    layout();
    A.forEach(function (el) { el.classList.add('in', 'done'); });
    return;
  }

  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    layout();
    var drop = 380, t0 = 300 + A.length * drop + 1400;
    A.forEach(function (el, i) { setTimeout(function () { el.classList.add('in'); }, 300 + i * drop); });
    A.forEach(function (el, i) { setTimeout(function () { el.classList.add('done'); }, t0 + i * 700); });
  }, { threshold: 0.3 });
  io.observe(box);

  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(layout, 150); });
})();
