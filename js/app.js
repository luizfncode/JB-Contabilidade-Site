(()=>{
const D=window.DATA,C=D.contact,$=s=>document.querySelector(s);
const on=a=>a.filter(x=>x.enabled!==false);
const P={chart:'M4 20v-6h3v6M11 20v-9h3v9M18 20V8h3v12M3 10l7-6 4 3 6-5',calc:'M5 3h14v18H5zM8 7h8M8 12h1M15 12h1M8 17h1M15 17h1',people:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-9 14-9 14 0M17 4c4 1 4 6 0 7M18 14c3 1 4 3 4 7',doc:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',coins:'M4 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M4 12c0 4 14 4 14 0',list:'M5 3h14v18H5zM8 8l1 1 2-2M13 8h3M8 15l1 1 2-2M13 15h3',screen:'M3 4h18v12H3zM8 21h8M12 16v5',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',gem:'M6 4h12l4 5-10 12L2 9zM2 9h20'};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const wa=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const ext='target="_blank" rel="noopener"';
const fill=(id,h)=>{$(id).innerHTML=h};
// SmartImage: usa a foto real; sem ela (ou se falhar), a figura provisória
document.querySelectorAll('[data-img]').forEach(el=>{const i=D.images[el.dataset.img];el.alt=i.alt;el.style.objectPosition=i.position;el.onerror=()=>{el.onerror=null;el.src=i.placeholder};el.src=i.src||i.placeholder});
const has={trabalhos:on(D.works).length,blog:on(D.posts).length,depoimentos:on(D.testimonials).length};
Object.entries(has).forEach(([id,n])=>{$('#'+id).hidden=!n});
const links=D.nav.filter(([id])=>has[id]!==0).map(([id,l])=>`<a href="#${id}">${l}</a>`).join('');
fill('#menu',D.menu.map(([t,l])=>`<details name="m"><summary>${t}</summary><div>${l.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}</div></details>`).join(''));fill('#foot-nav',links);
fill('#services',on(D.services).map(s=>`<article>${icon(s.icon)}<h3>${s.title}</h3><p>${s.text}</p><a href="#contato" aria-label="Falar sobre ${s.title}">Falar sobre isso</a></article>`).join(''));
fill('#diffs',on(D.differentials).map(s=>`<div>${icon(s.icon)}<h3>${s.title}</h3><p>${s.text}</p></div>`).join(''));
fill('#works',on(D.works).map(w=>`<article><h3>${w.title}</h3><p>${w.text}</p></article>`).join(''));
fill('#posts',on(D.posts).map(p=>`<article><img loading="lazy" src="${p.image}" alt=""><small>${p.date}</small><h3>${p.title}</h3>${p.href?`<a href="${p.href}">Ler artigo</a>`:''}</article>`).join(''));
const T=on(D.testimonials);let k=0;
const quote=()=>{if(!T.length)return;const t=T[k=(k+T.length)%T.length];fill('#quote',`<p>“${t.text}”</p><b>${t.name}</b><br>${t.role}`)};
$('#prev').onclick=()=>{k--;quote()};$('#next').onclick=()=>{k++;quote()};quote();
const app=$('#app');app.href=D.site.appUrl||wa('Quero acessar a Área do Cliente');if(!D.site.appUrl){app.target='_blank';app.rel='noopener'}
document.querySelectorAll('[data-site]').forEach(e=>e.textContent=D.site[e.dataset.site]);
fill('#info',[C.phone&&`<a href="${wa('Olá!')}" ${ext}>${C.phone}</a>`,C.email&&`<a href="mailto:${C.email}">${C.email}</a>`,[C.address,C.city,C.state].filter(Boolean).join(', ')].filter(Boolean).map(x=>`<p>${x}</p>`).join(''));
fill('#social',D.social.filter(s=>s[1]).map(([n,u])=>`<a href="${u}" ${ext}>${n}</a>`).join(''));
const form=$('#form'),st=$('#status');
if(!C.formEndpoint)form.querySelector('button').textContent='Enviar pelo WhatsApp';
form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button'),v=Object.fromEntries(new FormData(form));
 if(!C.formEndpoint){window.open(wa(`Nome: ${v.nome}\nE-mail: ${v.email}\nTelefone: ${v.telefone}\nAssunto: ${v.assunto}\n\n${v.mensagem}`),'_blank','noopener');st.textContent='Conclua o envio na janela do WhatsApp.';return}
 b.disabled=true;st.textContent='Enviando…';
 try{const r=await fetch(C.formEndpoint,{method:'POST',body:new FormData(form)});if(!r.ok)throw 0;form.reset();st.textContent='Mensagem enviada.'}catch{st.textContent='Não foi possível enviar. Tente pelo WhatsApp.'}b.disabled=false};
const news=$('#news');news.hidden=!D.newsletter.endpoint;news.action=D.newsletter.endpoint;
const menu=$('#menu'),mb=$('#burger'),close=()=>{menu.classList.remove('open');mb.setAttribute('aria-expanded','false')};
mb.onclick=()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=e=>{if(e.target.tagName==='A'){close();menu.querySelectorAll('details').forEach(d=>d.open=false)}};onkeydown=e=>{if(e.key==='Escape')close()};
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)menu.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('main section').forEach(s=>spy.observe(s));
})();
