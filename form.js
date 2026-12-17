// Заявка с сайта → письмо на почту через FormSubmit (без аккаунтов и сервера).
(function () {
  var f = document.getElementById('lead');
  if (!f) return;
  var lang = f.dataset.lang || 'ru';

  // Свои выпадающие списки поверх скрытых <select>: значение пишем в select,
  // поэтому отправка формы и FormData работают как раньше.
  var SVG = 'http://www.w3.org/2000/svg';
  function chevron() {
    var s = document.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'dd-arrow');
    var p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', 'M3.5 6l4.5 4.5L12.5 6');
    s.appendChild(p);
    return s;
  }
  var all = [];
  f.querySelectorAll('select').forEach(function (sel, n) {
    var wrap = document.createElement('div'); wrap.className = 'dd';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'dd-btn';
    btn.setAttribute('role', 'combobox'); btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    var txt = document.createElement('span'); txt.className = 'dd-val';
    btn.appendChild(txt); btn.appendChild(chevron());
    var list = document.createElement('ul');
    list.className = 'dd-list'; list.setAttribute('role', 'listbox'); list.id = 'dd' + n + '-list';
    btn.setAttribute('aria-controls', list.id);
    var items = [];
    Array.prototype.forEach.call(sel.options, function (o, i) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option'); li.id = 'dd' + n + '-' + i; li.textContent = o.text;
      li.addEventListener('mousedown', function (e) { e.preventDefault(); }); // фокус остаётся на кнопке
      li.addEventListener('click', function (e) { e.preventDefault(); pick(i); close(); });
      li.addEventListener('mousemove', function () { hl(i); });
      list.appendChild(li); items.push(li);
    });
    var active = sel.selectedIndex;
    function hl(i) {
      active = i;
      items.forEach(function (li, k) { li.classList.toggle('on', k === i); });
      btn.setAttribute('aria-activedescendant', items[i].id);
      var li = items[i], top = li.offsetTop, bot = top + li.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top; else if (bot > list.scrollTop + list.clientHeight) list.scrollTop = bot - list.clientHeight;
    }
    function pick(i) {
      sel.selectedIndex = i;
      txt.textContent = sel.options[i].text;
      items.forEach(function (li, k) { li.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    }
    function open() {
      all.forEach(function (d) { if (d !== api) d.close(); });
      wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); hl(sel.selectedIndex);
    }
    function close() { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant'); }
    var api = { close: close, wrap: wrap };
    all.push(api);
    btn.addEventListener('click', function () { wrap.classList.contains('open') ? close() : open(); });
    btn.addEventListener('keydown', function (e) {
      var isOpen = wrap.classList.contains('open'), last = items.length - 1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) return open();
        hl(e.key === 'ArrowDown' ? Math.min(active + 1, last) : Math.max(active - 1, 0));
      } else if (e.key === 'Home' && isOpen) { e.preventDefault(); hl(0); }
      else if (e.key === 'End' && isOpen) { e.preventDefault(); hl(last); }
      else if ((e.key === 'Enter' || e.key === ' ') && isOpen) { e.preventDefault(); pick(active); close(); }
      else if (e.key === 'Escape' && isOpen) { e.preventDefault(); close(); }
      else if (e.key === 'Tab') close();
    });
    sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn); wrap.appendChild(list);
    pick(sel.selectedIndex);
  });
  document.addEventListener('click', function (e) {
    all.forEach(function (d) { if (!d.wrap.contains(e.target)) d.close(); });
  });
  var subj = { ru: 'Заявка с сайта (RU)', en: 'New request from the site (EN)', es: 'Nueva solicitud del sitio (ES)' }[lang];
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.classList.remove('sent', 'err');
    if (!f.checkValidity()) { f.reportValidity(); return; }
    var data = {};
    new FormData(f).forEach(function (v, k) { data[k] = v; });
    if (data._honey) return; // бот заполнил скрытое поле
    data._subject = subj;
    data._template = 'table';
    data._captcha = 'false';
    data['Язык страницы'] = lang;
    var btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    var label = btn.textContent;
    btn.textContent = { ru: 'Отправляем…', en: 'Sending…', es: 'Enviando…' }[lang];
    // FormSubmit иногда отвечает по минуте: дольше 60 с не ждём, показываем запасные контакты
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 60000);
    fetch('https://formsubmit.co/ajax/fedina.sabe@gmail.com', {
      method: 'POST',
      signal: ctrl ? ctrl.signal : undefined,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      clearTimeout(timer);
      if (String(j.success) !== 'true') throw new Error(j.message || 'fail');
      btn.textContent = label;
      f.classList.add('sent');
      f.querySelectorAll('input,select,textarea,button').forEach(function (el) { el.disabled = true; });
      if (window.ym) ym(115141225, 'reachGoal', 'lead_form_' + lang);
    }).catch(function () {
      clearTimeout(timer);
      f.classList.add('err');
      btn.textContent = label;
      btn.disabled = false;
    });
  });
})();
