/* Seções complementares: textos em X, layout abaixo. enabled:false oculta. */
(()=>{const D=DATA,fig=n=>`assets/illustrations/${n}.svg`;
D.images.story={src:'',placeholder:fig('blog-finance'),alt:'Ambiente de trabalho',position:'center'};D.images.intro={src:'',placeholder:fig('blog-finance'),alt:'Planejamento contábil',position:'center'};
D.images.tech={src:'',placeholder:fig('blog-tax'),alt:'Organização digital',position:'center'};
const X={
band:{text:'Mais do que números. Estratégia, confiança e visão de futuro para o seu negócio.'},
intro:{tag:'QUEM SOMOS',title:'Contabilidade precisa. Estratégia para ir mais longe.',img:'about',text:['Cuidamos da rotina fiscal e contábil de empresas, da emissão de notas à apuração dos impostos.','Nossa abordagem começa pelos números e pela realidade de cada negócio, para que o empresário entenda o que paga e decida melhor.','A equipe une conhecimento contábil e de TI, com atendimento digital e remoto.']},
/* [serviço, indicado para, problema, benefício, como funciona] */
deep:[['Consultoria tributária','Empresas que querem revisar o regime.','Dúvida se está pagando mais do que deveria.','Decisão baseada nos próprios números.','Analisamos faturamento, margem e compras e comparamos os regimes.'],
['Contabilidade empresarial','Negócios no Simples ou no Presumido.','Fechamentos atrasados e guias sem explicação.','Previsibilidade sobre valores e vencimentos.','Você envia os documentos do mês; apuramos e informamos as guias.'],
['Autônomos','Profissionais liberais e prestadores.','Incerteza sobre como se formalizar.','Obrigações claras desde o começo.','Entendemos a atividade e orientamos o formato adequado.'],
['Departamento pessoal','Empresas com funcionários.','Rotinas de folha e admissão desorganizadas.','Mais segurança nos prazos trabalhistas.','Reunimos as informações da equipe e acompanhamos as rotinas do mês.'],
['Assessoria financeira','Quem precisa enxergar o caixa.','Vender bem e não saber para onde vai o dinheiro.','Visão de entradas, saídas e compromissos.','Organizamos os dados e revisamos com você.'],
['Regularização e obrigações','Empresas com pendências ou em abertura.','Declarações em atraso e cadastro irregular.','Situação acompanhada e em ordem.','Levantamos as pendências e definimos a ordem de correção.']],
segments:[['Restaurantes','Notas de venda, serviços e tratamento correto das gorjetas.'],['Bares','Alimentos e bebidas no mesmo caixa, com notas adequadas a cada item.'],['Padarias','Produção própria e revenda, com classificação de cada produto.'],['Lanchonetes','Alto volume de NFC-e e controle mensal do faturamento.'],['Distribuidoras de bebidas','Substituição tributária, que varia por produto e estado.'],['Comércio de alimentos','Conferência de compras, vendas e impostos destacados.']],
mvv:[['Missão','Traduzir a contabilidade em informação útil para o empresário decidir.'],['Visão','Ser uma parceira de longo prazo dos negócios que atende.'],['Valores','Precisão, confiança, transparência e compromisso com prazos.']],
method:[['Primeiro contato','Você conta o que precisa.'],['Entendimento','Conhecemos a atividade e a rotina.'],['Informações','Reunimos os documentos necessários.'],['Definição','Combinamos escopo e responsabilidades.'],['Acompanhamento','Cuidamos das entregas de cada período.'],['Comunicação','Avisamos sobre prazos, pendências e mudanças.']],
journey:[['Entrada','Conversa inicial e proposta.'],['Organização inicial','Levantamento de cadastros e pendências.'],['Rotina','Envio de documentos e apuração mensal.'],['Evolução','Revisão do planejamento conforme a empresa muda.']],
tech:{tag:'TECNOLOGIA',title:'Tecnologia e organização para uma experiência mais eficiente.',img:'tech',text:['Documentos digitais, comunicação registrada e informações fáceis de localizar tornam a rotina mais previsível.','O profissional de TI da equipe apoia a organização de arquivos, acessos e sistemas conforme a necessidade de cada empresa.']},
security:[['Confidencialidade','Informações da empresa tratadas apenas para o atendimento.'],['Responsabilidade','Clareza sobre quem envia, confere e entrega.'],['Organização','Documentos separados por empresa e período.'],['Proteção','Cuidado com acessos e senhas compartilhadas.']],
stats:[['5 anos','de experiência'],['2 regimes','Simples e Presumido'],['1 hora','prazo de resposta'],['100%','digital e remoto']],
library:[['Checklist mensal de documentos',['Notas fiscais emitidas (NF-e, NFC-e e NFS-e)','Notas de compras recebidas','Relatório de vendas','Extratos bancários e de maquininhas','Notas de bebidas com substituição tributária','Comprovantes de repasse de gorjetas']],
['Glossário fiscal',['DAS: guia única mensal do Simples Nacional.','RBT12: receita bruta dos últimos 12 meses.','Alíquota efetiva: percentual realmente pago no Simples.','Anexo: tabela do Simples conforme a atividade.','Presunção de lucro: percentual usado no Lucro Presumido.','Substituição tributária: recolhimento antecipado na cadeia de venda.']]],
faq:[['Simples Nacional ou Lucro Presumido?','Depende do faturamento, da margem e das compras. Analisamos o seu caso.'],['Vocês emitem notas fiscais?','Sim: NF-e, NFC-e e NFS-e, ou orientamos a sua equipe.'],['Como recebo os impostos do mês?','Com o valor de cada guia, o vencimento e um resumo da apuração.'],['Como solicitar uma proposta?','Pelo formulário ou WhatsApp, contando a atividade da empresa.'],['Quais informações são necessárias para começar?','Variam conforme o caso; em geral, dados cadastrais e fiscais da empresa.'],['Em quanto tempo recebo resposta?','O prazo é de até 1 hora.']],
cta:{title:'Seu negócio merece uma contabilidade que acompanha sua evolução.'}};
const head=(t,h)=>`<small>${t}</small><h2>${h}</h2>`;
const sec=(id,cls,html,ref,where='beforebegin')=>document.querySelector(ref).insertAdjacentHTML(where,`<section id="${id}" class="${cls}">${html}</section>`);
const grid=(a,c)=>`<div class="${c}">${a.map(([t,p])=>`<div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`;
const split=o=>`<div>${head(o.tag,o.title)}${o.text.map(p=>`<p>${p}</p>`).join('')}</div><img data-img="${o.img}" alt="" loading="lazy">`;
sec('posicionamento','band',`<h2>${X.band.text}</h2>`,'#servicos');
sec('proposta','split',split(X.intro),'#servicos');
const titles=['Estratégia tributária para decisões mais inteligentes.','Contabilidade empresarial com visão de futuro.','Autonomia com as obrigações em ordem.','Pessoas cuidadas, rotinas organizadas.','Organização financeira para crescer com segurança.','Regularidade para seguir em frente.'],figs=['blog-finance','about-office','blog-tax'];
sec('detalhes','deep',`<div class="intro">${head('EM PROFUNDIDADE','Como cada serviço ajuda')}</div>`+X.deep.map(([n,q,p,b,c],i)=>`<article class="block"><div><small>0${i+1} · ${n}</small><h3>${titles[i]}</h3><p>${c}</p><ul><li><b>Para quem:</b> ${q}</li><li><b>Problema:</b> ${p}</li><li><b>Benefício:</b> ${b}</li></ul><a class="btn line" href="#contato">Falar sobre este serviço</a></div><img loading="lazy" alt="" src="assets/illustrations/${figs[i%3]}.svg"></article>`).join(''),'#sobre');
sec('segmentos','alt',head('SEGMENTOS','Alimentação e bebidas, nosso foco')+grid(X.segments,'cols'),'#sobre');
sec('valores','',head('NOSSA DIREÇÃO','Missão, visão e valores')+grid(X.mvv,'lines'),'#sobre','afterend');
D.differentials.push({icon:'list',title:'Organização',text:'Prazos e documentos em ordem, com menos correria'},{icon:'chart',title:'Planejamento',text:'Antecipar impostos para proteger o caixa'},{icon:'doc',title:'Transparência',text:'Você sabe o que está pagando e por quê'},{icon:'screen',title:'Proximidade',text:'Atendimento remoto sem perder o contato'});
sec('metodo','',head('MÉTODO','Como funciona o atendimento')+grid(X.method,'steps'),'#depoimentos');
sec('jornada','alt',head('JORNADA DO CLIENTE','Um relacionamento que amadurece')+grid(X.journey,'cols four'),'#depoimentos');
sec('tecnologia','split',split(X.tech),'#depoimentos');
sec('seguranca','alt',head('CONFIANÇA','Cuidado com as informações da sua empresa')+grid(X.security,'lines'),'#depoimentos');
sec('numeros','stats',grid(X.stats,'cols four'),'#depoimentos');
const acc=(q,a)=>`<details class="acc"><summary>${q}</summary>${a}</details>`;
sec('biblioteca','',head('BIBLIOTECA','Materiais para consultar')+X.library.map(([t,l])=>acc(t,`<ul>${l.map(i=>`<li>${i}</li>`).join('')}</ul>`)).join(''),'#contato');
sec('faq','alt',head('DÚVIDAS','Perguntas frequentes')+X.faq.map(([q,a])=>acc(q,`<p>${a}</p>`)).join(''),'#contato');
sec('chamada','band',`<h2>${X.cta.title}</h2><a class="btn" href="#contato">Entrar em contato</a> <a class="btn line" href="#servicos">Ver serviços</a>`,'#contato');
const news=document.querySelector('#news');sec('newsletter','alt','','footer','beforebegin');const n=document.querySelector('#newsletter');n.hidden=!D.newsletter.endpoint;n.innerHTML=head('NEWSLETTER','Receba novidades')+'<p>Conteúdos sobre contabilidade e gestão no seu e-mail.</p>';n.append(news);
news.insertAdjacentHTML('beforeend','<label class="check"><input type="checkbox" required> Aceito receber os e-mails</label>');
/* menu com submenus */
D.menu=[['Empresa',[['proposta','Quem somos'],['sobre','História'],['valores','Missão e valores'],['metodo','Método'],['seguranca','Confiança']]],['Serviços',[['servicos','Visão geral'],['detalhes','Em profundidade'],['segmentos','Segmentos']]],['Conteúdo',[['biblioteca','Biblioteca'],['faq','Perguntas frequentes']]],['Contato',[['contato','Fale conosco']]]];
})();
document.querySelectorAll('#segmentos .cols>div').forEach(d=>d.insertAdjacentHTML('beforeend','<a href="#contato" style="color:var(--gold2)">Falar sobre este segmento →</a>'));
