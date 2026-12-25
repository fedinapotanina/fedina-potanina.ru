// Язык сайта по стране посетителя (первый заход), дальше по его собственному выбору.
// С 21.12.2026 русский на fedina-potanina.ru, английский и испанский на fedina-potanina.com.
// localStorage у доменов разный, поэтому выбор языка при переходе на другой домен передаем в ?setlang=.
(function () {
  var RU_H = 'https://fedina-potanina.ru', COM_H = 'https://fedina-potanina.com';
  var PAGES = [
    { ru: RU_H + '/', en: COM_H + '/en/', es: COM_H + '/es/' },
    { ru: RU_H + '/obo-mne/', en: COM_H + '/en/about/', es: COM_H + '/es/sobre-mi/' },
    { ru: RU_H + '/marketingovyj-audit/', en: COM_H + '/en/marketing-audit/', es: COM_H + '/es/auditoria-de-marketing/' }
  ];
  var RU = ['RU', 'BY', 'KZ', 'KG', 'AM', 'UZ', 'TJ', 'AZ', 'MD', 'TM'];
  var ES = ['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN',
            'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ'];
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // Выбор, пришедший с другого домена: запоминаем и убираем из адреса
  var m = location.search.match(/[?&]setlang=(ru|en|es)\b/);
  if (m) {
    store.set('site_lang', m[1]);
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  }

  // Ручной выбор в переключателе запоминаем навсегда, на другой домен передаем его в ссылке
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.lang a');
    if (!a || !a.getAttribute('hreflang')) return;
    var l = a.getAttribute('hreflang');
    store.set('site_lang', l);
    if (a.host && a.host !== location.host) a.href = a.href.split('#')[0].split('?')[0] + '?setlang=' + l;
  });
  if (m) return;

  var here = location.origin + location.pathname.replace(/index\.html$/, '');
  var page = null, cur = null;
  PAGES.forEach(function (p) { for (var l in p) if (p[l] === here) { page = p; cur = l; } });
  if (!page) return;

  if (/bot|crawl|spider|slurp|yandex|google|bing|lighthouse|headless/i.test(navigator.userAgent)) return;
  if (/[?&]nolang\b/.test(location.search)) return;
  var chosen = store.get('site_lang');
  if (chosen) { go(chosen); return; }
  if (sessionStorage.getItem('lang_checked')) return;
  sessionStorage.setItem('lang_checked', '1');

  function byCountry(c) { return RU.indexOf(c) >= 0 ? 'ru' : ES.indexOf(c) >= 0 ? 'es' : 'en'; }
  function byBrowser() {
    var l = (navigator.languages && navigator.languages[0] || navigator.language || 'en').slice(0, 2);
    return l === 'ru' ? 'ru' : l === 'es' ? 'es' : 'en';
  }
  function go(lang) {
    if (lang === cur || !page[lang]) return;
    var url = page[lang];
    if (url.indexOf(location.origin) !== 0) url += '?setlang=' + lang;
    location.replace(url + location.hash);
  }

  var country = store.get('site_country');
  if (country) { go(byCountry(country)); return; }
  var done = false;
  var t = setTimeout(function () { if (!done) { done = true; go(byBrowser()); } }, 2000);
  fetch('https://api.country.is/').then(function (r) { return r.json(); }).then(function (j) {
    if (done || !j.country) return;
    done = true; clearTimeout(t);
    store.set('site_country', j.country);
    go(byCountry(j.country));
  }).catch(function () { if (!done) { done = true; clearTimeout(t); go(byBrowser()); } });
})();
