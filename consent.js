// Плашка cookie: Яндекс Метрика загружается только после согласия посетителя.
(function () {
  var KEY = 'cookie_consent';
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var T = {
    ru: ['Мы используем cookie Яндекс Метрики, чтобы считать заходы на сайт. Без вашего согласия Метрика не включается.', 'Принять', 'Отказаться'],
    en: ['We use Yandex Metrica cookies to count visits to the site. Metrica stays off unless you agree.', 'Accept', 'Decline'],
    es: ['Usamos cookies de Yandex Metrica para contar las visitas al sitio. Metrica no se activa sin tu consentimiento.', 'Aceptar', 'Rechazar']
  }[lang] || null;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadMetrika() {
    (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=115141225', 'ym');
    ym(115141225, 'init', { clickmap: false, trackLinks: true, accurateTrackBounce: true, webvisor: false });
  }

  var v = get();
  if (v === '1') { loadMetrika(); return; }
  if (v === '0' || !T) return;

  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; }
  function show() {
    var css = document.createElement('style');
    css.textContent = '.cc{position:fixed;left:0;right:0;bottom:0;z-index:50;max-width:none;margin:0;background:#fff;border-top:1px solid #E7E5E1;border-radius:0;box-shadow:0 -8px 30px rgba(20,15,50,.08);padding:10px max(16px,calc(50vw - 560px));display:flex;gap:16px;align-items:center;flex-wrap:wrap;font:400 14px/1.45 "Golos Text",sans-serif;color:#111}' +
      '.cc p{margin:0;flex:1 1 320px}.cc .b{display:flex;gap:10px}.cc button{font:500 14px "Golos Text",sans-serif;border-radius:999px;padding:8px 18px;cursor:pointer;border:1px solid #111;background:#fff;color:#111}.cc button.y{background:#111;color:#fff}';
    document.head.appendChild(css);
    var d = el('div', 'cc');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    var b = el('div', 'b'), no = el('button', 'n', T[2]), yes = el('button', 'y', T[1]);
    no.type = yes.type = 'button';
    b.appendChild(no); b.appendChild(yes);
    d.appendChild(el('p', '', T[0])); d.appendChild(b);
    document.body.appendChild(d);
    yes.onclick = function () { set('1'); d.remove(); loadMetrika(); };
    no.onclick = function () { set('0'); d.remove(); };
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
