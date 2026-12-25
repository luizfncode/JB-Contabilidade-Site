/* As calculadoras usam regras de 2026: a partir de 2027 deixam de mostrar valores. */
(function(){
  if(new Date() < new Date(2027,0,1)) return;
  document.querySelectorAll('#simulador .sim, #presumido .sim').forEach(function(box){
    box.hidden=true;
    var p=document.createElement('p'); p.className='rule-notice';
    p.textContent='Calculadora em revisão: as regras tributárias mudaram em 2027. Fale com a nossa equipe.';
    box.after(p);
  });
})();
