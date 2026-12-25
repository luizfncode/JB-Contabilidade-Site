/* Inicialização geral */
document.documentElement.classList.add('js');

/* Faixa rolante e fotos */
(function(){
  var track=document.getElementById('tickerTrack');
  track.innerHTML+=track.innerHTML;
  // Se uma foto não existir, esconde a <img> e deixa a ilustração aparecer
  document.querySelectorAll('.hero-art img, .photo img').forEach(function(img){
    function hide(){img.style.display='none'}
    if(img.complete && !img.naturalWidth){hide()}else{img.addEventListener('error',hide)}
  });
})();
