/* Suporte virtual (WhatsApp) */
(function(){
  var toggle=document.getElementById('chatToggle');
  var panel=document.getElementById('chatPanel');
  var send=document.getElementById('chatSend');
  var msg=document.getElementById('chatMsg');
  toggle.addEventListener('click', function(){ panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', String(!panel.hidden)); if(!panel.hidden) msg.focus(); });
  panel.addEventListener('keydown', function(e){ if(e.key==='Escape'){ panel.hidden=true; toggle.setAttribute('aria-expanded','false'); toggle.focus(); } });
  send.addEventListener('click', function(){
    var text = msg.value.trim() || 'Olá! Gostaria de falar sobre contabilidade.';
    var url = 'https://wa.me/5561982605712?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
  });
})();
