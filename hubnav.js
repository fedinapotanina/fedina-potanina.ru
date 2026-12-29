(function(){
  var h=document.querySelector('header.site'); if(!h) return;
  var dd=h.querySelector('.dd-nav'), btn=dd&&dd.querySelector('button'), bg=h.querySelector('.burger');
  var hover=matchMedia('(hover:hover) and (min-width:981px)').matches, t;
  function setDD(on){ if(!dd) return; clearTimeout(t); dd.classList.toggle('open',on); btn.setAttribute('aria-expanded',on); }
  if(btn){
    // на компьютере клик по «Услуги» только открывает (наведение уже могло открыть), на телефоне открывает и закрывает
    btn.addEventListener('click',function(e){ e.stopPropagation(); setDD(hover ? true : !dd.classList.contains('open')); });
    if(hover){
      dd.addEventListener('mouseenter',function(){ setDD(true); });
      // закрываем с задержкой, чтобы меню не пропадало, пока мышь идет от кнопки к списку
      dd.addEventListener('mouseleave',function(){ clearTimeout(t); t=setTimeout(function(){ setDD(false); },300); });
    }
  }
  if(bg) bg.addEventListener('click',function(){ var on=!h.classList.contains('open'); h.classList.toggle('open',on); bg.setAttribute('aria-expanded',on); });
  document.addEventListener('click',function(e){ if(!h.contains(e.target)) setDD(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ setDD(false); h.classList.remove('open'); } });
  h.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setDD(false); h.classList.remove('open'); }); });
  function sc(){ h.classList.toggle('scrolled', scrollY>8); } sc(); addEventListener('scroll',sc,{passive:true});
})();
