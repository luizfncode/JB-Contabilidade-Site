/* Formulário sem servidor: monta a mensagem e abre o WhatsApp. */
document.getElementById('contato').addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(id){return document.getElementById(id).value.trim()};
  var t='Olá! Sou '+v('nome')+(v('empresa')?' ('+v('empresa')+')':'')+'. '+v('msg');
  window.open('https://wa.me/5561982605712?text='+encodeURIComponent(t),'_blank','noopener');
});
