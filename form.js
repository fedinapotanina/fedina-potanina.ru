// Заявка с сайта → письмо на почту через FormSubmit (без аккаунтов и сервера).
(function () {
  var f = document.getElementById('lead');
  if (!f) return;
  var lang = f.dataset.lang || 'ru';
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
    var btn = f.querySelector('button');
    btn.disabled = true;
    fetch('https://formsubmit.co/ajax/fedina.sabe@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (String(j.success) !== 'true') throw new Error(j.message || 'fail');
      f.classList.add('sent');
      f.querySelectorAll('input,select,textarea,button').forEach(function (el) { el.disabled = true; });
      if (window.ym) ym(115141225, 'reachGoal', 'lead_form_' + lang);
    }).catch(function () {
      f.classList.add('err');
      btn.disabled = false;
    });
  });
})();
