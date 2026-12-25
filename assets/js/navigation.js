/* Menu mobile */
(function(){
  var btn=document.getElementById('menuBtn'), menu=document.getElementById('mobileMenu');
  btn.addEventListener('click',function(){btn.setAttribute('aria-expanded',String(menu.classList.toggle('open')))});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')})});
})();
