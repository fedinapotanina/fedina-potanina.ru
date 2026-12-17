// Язык сайта по стране посетителя (первый заход), дальше по его собственному выбору.
(function () {
  var PAGES = [
    { ru: '/', en: '/en/', es: '/es/' },
    { ru: '/obo-mne/', en: '/en/about/', es: '/es/sobre-mi/' }
  ];
  var RU = ['RU', 'BY', 'KZ', 'KG', 'AM', 'UZ', 'TJ', 'AZ', 'MD', 'TM'];
  var ES = ['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN',
            'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ'];
  var path = location.pathname.replace(/index\.html$/, '');
  var page = null, cur = null;
  PAGES.forEach(function (p) { for (var l in p) if (p[l] === path) { page = p; cur = l; } });
  if (!page) return;

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // Ручной выбор в переключателе запоминаем навсегда
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.lang a');
    if (a && a.getAttribute('hreflang')) store.set('site_lang', a.getAttribute('hreflang'));
  });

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
    if (lang !== cur && page[lang]) location.replace(page[lang] + location.hash);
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
