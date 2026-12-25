/* Calculadora de Lucro Presumido para alimentação */
(function(){
  var brl=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
  var pct=function(v){return (v*100).toFixed(2).replace('.',',')+'%'};
  var fat=document.getElementById('pFat'), tip=document.getElementById('pTipo'), out=document.getElementById('pOut');
  function calc(){
    var m=parseFloat(fat.value)||0;
    if(m<=0){out.innerHTML='<p class="note">Informe um faturamento mensal maior que zero.</p>';return}
    var t=+tip.value, pr=t/100, cb=(t===8)?.12:.32;
    var base=pr*m, irpj=.15*base, adic=.10*Math.max(0,base-20000), csll=.09*cb*m;
    var pis=.0065*m, cofins=.03*m, tot=irpj+adic+csll+pis+cofins;
    var linha=function(txt,v){return '<li><span>'+txt+'</span><span>'+brl(v)+' · '+pct(v/m)+'</span></li>'};
    out.innerHTML='<div class="res">'+
      '<div><span>IRPJ + CSLL (com adicional, se houver)</span><b>'+brl(irpj+adic+csll)+'</b><span>'+pct((irpj+adic+csll)/m)+' do faturamento</span></div>'+
      '<div><span>Soma apenas dos impostos (IRPJ, CSLL, PIS e COFINS)</span><b>'+brl(tot)+'</b><span>'+pct(tot/m)+' do faturamento, sem ICMS</span></div></div>'+
      '<ul class="detail">'+
      linha('IRPJ: 15% sobre a base presumida de '+t+'%', irpj)+
      linha('Adicional de IRPJ: 10% sobre o que passar de R$ 20 mil/mês de base', adic)+
      linha('CSLL: 9% sobre a base presumida de '+(t===8?12:32)+'%', csll)+
      linha('PIS: 0,65% sobre o faturamento (regime cumulativo)', pis)+
      linha('COFINS: 3% sobre o faturamento (regime cumulativo)', cofins)+
      '</ul>'+
      '<p class="note align-left">Estimativa mensal, sem ICMS. Em bares e restaurantes, o fornecimento de alimentação é tributado pelo ICMS estadual, e as regras variam por estado; confirme com a contadora e a Sefaz do seu estado. PIS e COFINS podem ter regras de segregação e monofasia para alguns produtos. A partir de 2027, a reforma tributária pode alterar esses percentuais.</p>';
  }
  fat.addEventListener('input',calc);
  tip.addEventListener('change',calc);
  calc();
})();
