/* Animações de entrada ao rolar */
(function(){
  document.querySelectorAll('.hero-stats, .section-head, .card, .stat, .faq-item, blockquote').forEach(function(el){el.classList.add('rv')});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
})();
