/* Todo o conteúdo editável do site. enabled:false esconde o item. */
const art = n => `assets/illustrations/${n}.svg`;
window.DATA = {
  site: { name:'JB CONTABILIDADE', slogan:'Seu parceiro em todas as conquistas.', appUrl:'' /* endereço da Área do Cliente */ },
  contact: { phone:'(61) 98260-5712', whatsapp:'5561982605712', email:'tatuarthur29031999@gmail.com', address:'', city:'', state:'', formEndpoint:'' },
  newsletter: { endpoint:'' },
  nav: [['inicio','Início'],['sobre','Sobre'],['servicos','Serviços'],['trabalhos','Trabalhos'],['blog','Blog'],['contato','Contato']],
  // Para foto real, preencha src. position controla o enquadramento.
  images: {
    hero:{src:'',placeholder:art('hero-office'),alt:'Ambiente corporativo da JB Contabilidade',position:'right center'},
    about:{src:'',placeholder:art('about-office'),alt:'Mesa de trabalho da JB Contabilidade',position:'center'}
  },
  services: [
    {icon:'chart',title:'Consultoria Tributária',text:'Planejamento inteligente para pagar menos e crescer mais.'},
    {icon:'calc',title:'Contabilidade Empresarial',text:'Gestão contábil eficiente e confiável.'},
    {icon:'people',title:'Contabilidade para Autônomos',text:'Suporte especializado para profissionais liberais.'},
    {icon:'doc',title:'Departamento Pessoal',text:'Gestão de pessoas com segurança e conformidade.'},
    {icon:'coins',title:'Assessoria Financeira',text:'Controle e planejamento para decisões mais assertivas.'},
    {icon:'list',title:'Regularização e Obrigações',text:'Mantenha sua empresa sempre em dia com o Fisco.'},
    {icon:'screen',title:'Suporte de TI',text:'Computadores, impressoras, rede, acessos e backup.',enabled:false}
  ],
  differentials: [
    {icon:'shield',title:'Segurança',text:'Em cada detalhe'},
    {icon:'people',title:'Atendimento personalizado',text:'Próximo da sua realidade'},
    {icon:'bolt',title:'Agilidade',text:'Nas soluções'},
    {icon:'gem',title:'Excelência',text:'Em tudo o que fazemos'}
  ],
  testimonials: [ /* {text:'', name:'', role:''} — somente com autorização */ ],
  posts: [ // publique só depois de escrito e revisado: enabled:true e href
    {title:'Reforma Tributária: o que muda para sua empresa?',date:'',href:'',image:art('blog-tax'),enabled:false},
    {title:'Como organizar suas finanças no fim do ano?',date:'',href:'',image:art('blog-finance'),enabled:false},
    {title:'Principais obrigações fiscais de 2026',date:'',href:'',image:art('blog-obligations'),enabled:false}
  ],
  works: [ /* {title:'', text:''} */ ],
  social: [['Instagram',''],['LinkedIn',''],['YouTube',''],['Facebook','']]
};
