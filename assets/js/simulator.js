/* Simulador Simples Nacional x Lucro Presumido */
(function(){
  var F=[[180000,.04,0],[360000,.073,5940],[720000,.095,13860],[1800000,.107,22500],[3600000,.143,87300],[4800000,.19,378000]];
  var brl=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
  var pct=function(v){return (v*100).toFixed(2).replace('.',',')+'%'};
  function calc(){
    var m=parseFloat(document.getElementById('simMes').value)||0, out=document.getElementById('simOut');
    if(m<=0){out.innerHTML='<p class="note">Informe um faturamento mensal maior que zero.</p>';return}
    var rbt=m*12, das=null, aliq=null;
    if(rbt<=4800000){var f=F.filter(function(x){return rbt<=x[0]})[0]; aliq=(rbt*f[1]-f[2])/rbt; das=m*aliq;}
    var base=.08*m, irpj=.15*base, adic=.10*Math.max(0,base-20000), csll=.09*.12*m, pis=.0065*m, cofins=.03*m, pres=irpj+adic+csll+pis+cofins;
    var linha=function(txt,v){return '<li><span>'+txt+'</span><span>'+brl(v)+' · '+pct(v/m)+'</span></li>'};
    out.innerHTML='<div class="res">'+
      '<div><span>Simples Nacional (DAS mensal estimado)</span><b>'+(das===null?'Não se aplica':brl(das))+'</b><span>'+(aliq===null?'Receita acima de R$ 4,8 milhões por ano':'Alíquota efetiva de '+pct(aliq))+'</span></div>'+
      '<div><span>Lucro Presumido: soma de IRPJ, CSLL, PIS e COFINS</span><b>'+brl(pres)+'</b><span>'+pct(pres/m)+' do faturamento, sem ICMS</span></div></div>'+
      '<ul class="detail">'+
      linha('IRPJ: 15% sobre a base presumida de 8%', irpj)+
      linha('Adicional de IRPJ: 10% sobre o que passar de R$ 20 mil/mês de base', adic)+
      linha('CSLL: 9% sobre a base presumida de 12%', csll)+
      linha('PIS: 0,65% sobre o faturamento (regime cumulativo)', pis)+
      linha('COFINS: 3% sobre o faturamento (regime cumulativo)', cofins)+
      '<li><span>ICMS: fica à parte, não entra na soma, e varia por estado</span><span>à parte</span></li></ul>'+
      '<p class="note align-left">Estimativa para comércio e revenda. ICMS, ISS, substituição tributária e demais particularidades não estão incluídos. Faça a análise completa com a nossa equipe.</p>';
  }
  document.getElementById('simBtn').addEventListener('click',calc);
  calc();
})();
