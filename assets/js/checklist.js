/* Checklist mensal de documentos */
(function(){
  var boxes=document.querySelectorAll('.checklist input'), prog=document.getElementById('progress');
  function upd(){var n=0;boxes.forEach(function(b){if(b.checked)n++});prog.textContent=n+' de '+boxes.length+' itens prontos'+(n===boxes.length?' — tudo pronto para enviar!':'')}
  boxes.forEach(function(b){b.addEventListener('change',upd)});
  upd();
})();
