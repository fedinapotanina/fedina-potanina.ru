(function(){
  var h=document.querySelector('header.site'); if(!h) return;
  var dd=h.querySelector('.dd-nav'), btn=dd&&dd.querySelector('button'), bg=h.querySelector('.burger');
  function setDD(on){ if(!dd) return; dd.classList.toggle('open',on); btn.setAttribute('aria-expanded',on); }
  if(btn){
    btn.addEventListener('click',function(e){ e.stopPropagation(); setDD(!dd.classList.contains('open')); });
    if(matchMedia('(hover:hover) and (min-width:981px)').matches){
      dd.addEventListener('mouseenter',function(){ setDD(true); });
      dd.addEventListener('mouseleave',function(){ setDD(false); });
    }
  }
  if(bg) bg.addEventListener('click',function(){ var on=!h.classList.contains('open'); h.classList.toggle('open',on); bg.setAttribute('aria-expanded',on); });
  document.addEventListener('click',function(e){ if(!h.contains(e.target)) setDD(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ setDD(false); h.classList.remove('open'); } });
  h.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setDD(false); h.classList.remove('open'); }); });
  function sc(){ h.classList.toggle('scrolled', scrollY>8); } sc(); addEventListener('scroll',sc,{passive:true});
})();
