const pt = {
  code: 'pt',
  htmlLang: 'pt-BR',
  label: 'PT',

  meta: {
    title: 'Karen Silva — Landing Pages e Sites sob medida | a partir de R$400',
    description:
      'Landing pages a partir de R$400, sites institucionais e catálogos online feitos sob medida. Design autoral, rápido e otimizado para o Google.',
  },

  nav: {
    links: [
      { href: '#modelos', label: 'Modelos' },
      { href: '#precos', label: 'Preços' },
      { href: '#como-funciona', label: 'Como funciona' },
      { href: '#faq', label: 'Dúvidas' },
    ],
    cta: 'Fazer minha página',
    openMenu: 'Abrir menu',
  },

  hero: {
    eyebrow: 'design & desenvolvimento web',
    titleLines: ['Onde sua ideia', 'vira página.'],
    copy: 'Landing pages, catálogos e sites institucionais feitos sob medida — pensados pra transformar quem visita em cliente, não só em número de acesso.',
    quoteLines: ['"Feita pra vender,', 'não só pra existir."'],
    creditLabel: 'Design & código por',
    galleryLabels: { store: 'Modelo loja', business: 'Modelo institucional' },
    scrollCue: 'role pra ver mais',
    scrollCueAria: 'Rolar para ver mais',
  },

  priceBand: {
    eyebrow: 'landing page',
    prefix: 'a partir de',
    price: 'R$400',
    sub: 'Sua página pronta em até 5 dias úteis, com design exclusivo do início ao fim.',
    linkDown: 'Ver o que está incluso',
  },

  incluso: {
    eyebrow: 'landing page · R$400',
    title: 'O que tem dentro da sua página.',
    desc: 'Uma página só, montada pra apresentar um produto, serviço ou evento e levar quem chega direto até o botão de comprar, agendar ou chamar no WhatsApp.',
    card: {
      tag: 'pacote inicial',
      price: 'R$ 400',
      unit: '/ página',
      note: 'Domínio e hospedagem não inclusos — te ajudo a escolher a melhor opção pro seu bolso na hora de publicar.',
      cta: 'Garantir minha página',
    },
    rows: [
      { title: 'Design exclusivo', desc: 'Layout desenhado pro seu negócio — nada de tema pronto genérico. Cores, fontes e estrutura pensadas pra sua marca.' },
      { title: 'Responsiva de verdade', desc: 'Boa em qualquer tela: celular, tablet ou computador — onde a maioria de quem visita vem do celular.' },
      { title: 'Botão direto pra venda', desc: 'Link direto pro WhatsApp, Instagram ou checkout — sem passos extras entre o clique e o contato.' },
      { title: 'SEO básico incluso', desc: 'Título, descrição e estrutura pensados pra quem procurar o que você faz te encontrar no Google.' },
      { title: '2 rodadas de ajuste', desc: 'Você revisa e eu ajusto até a página ficar do jeitinho que você imaginou, sem custo extra.' },
      { title: 'Entrega em até 5 dias úteis', desc: 'Do briefing até o link no ar, pronta pra receber os primeiros cliques.' },
    ],
  },

  precos: {
    eyebrow: 'outros tipos de site',
    title: 'Além da landing page, o que mais eu faço.',
    desc: 'Cada negócio precisa de uma estrutura diferente. Aqui estão os formatos mais comuns e o que cada um inclui.',
    tierCta: 'Quero esse',
  },

  tiers: [
    {
      name: 'Landing Page', price: 'R$ 400', unit: '/ página', featured: true,
      desc: 'Uma página só, focada em vender um produto, serviço ou evento específico.',
      items: ['1 página exclusiva', 'Botão direto pro WhatsApp', 'SEO básico', '2 rodadas de ajuste', 'Entrega em até 5 dias úteis'],
    },
    {
      name: 'Catálogo Online', price: 'R$ 650', unit: '',
      desc: 'Uma vitrine com vários produtos ou serviços, cada um com foto, descrição e botão de pedido.',
      items: ['Landing page + galeria (até 12 itens)', 'Pedido direto por item no WhatsApp', 'SEO básico', '2 rodadas de ajuste', 'Entrega em até 7 dias úteis'],
    },
    {
      name: 'Site Institucional', price: 'R$ 900', unit: '',
      desc: 'Várias páginas conectadas pra apresentar a empresa por completo, não só um produto.',
      items: ['Até 4 páginas (Início, Sobre, Serviços, Contato)', 'Formulário de contato funcional', 'SEO em todas as páginas', '3 rodadas de ajuste', 'Entrega em até 10 dias úteis'],
    },
    {
      name: 'Loja Virtual', price: 'Sob consulta', unit: '',
      desc: 'Projetos com carrinho, pagamento integrado ou funcionalidades específicas do seu negócio.',
      items: ['Conversa de escopo sem custo', 'Orçamento sob medida pro seu caso', 'Opção de plataforma pronta customizada', 'Prazo combinado conforme o projeto'],
    },
  ],

  modelos: {
    eyebrow: 'modelos',
    title: 'Alguns estilos de página que eu monto.',
    desc: 'Bases que eu adapto com sua identidade, seu texto e suas fotos — cada projeto sai do zero pro seu negócio.',
    seeMore: 'ver mais →',
  },

  slides: [
    {
      key: 'loja', word: 'Loja', accent: '#C1603D', url: 'sualoja.com.br',
      logo: 'Loja', heading: 'Nova coleção chegou', sub: 'Peças selecionadas, entrega rápida pra todo o Brasil', button: 'Comprar agora',
    },
    {
      key: 'servico', word: 'Serviço', accent: '#5C6B45', url: 'suaconsultoria.com.br',
      logo: 'Consultoria', heading: 'Agende sua sessão', sub: 'Atendimento personalizado, online ou presencial', button: 'Agendar horário',
    },
    {
      key: 'evento', word: 'Evento', accent: '#8C4227', url: 'seuevento.com.br',
      logo: 'Evento', heading: 'Garanta sua vaga', sub: '12 de setembro · São Paulo, SP', button: 'Quero ir',
    },
    {
      key: 'perfil', word: 'Institucional', accent: '#96A578', url: 'suaempresa.com.br',
      logo: 'Empresa', heading: 'Quem somos', sub: 'Conheça nossa história, missão e equipe', button: 'Fale conosco',
    },
  ],

  como: {
    eyebrow: 'como funciona',
    title: 'Do primeiro "oi" até o site no ar.',
    steps: [
      { title: 'Briefing rápido', desc: 'Você me conta sobre o negócio, o público e o que a página precisa vender ou coletar.' },
      { title: 'Design da página', desc: 'Eu monto o layout com sua identidade — cores, textos e fotos — em uma estrutura pronta pra conversão.' },
      { title: 'Ajustes com você', desc: 'Você revisa, eu ajusto o que for preciso até a página ficar do jeitinho que você imaginou.' },
      { title: 'Entrega no ar', desc: 'Página publicada, responsiva e pronta pra receber os primeiros cliques.' },
    ],
  },

  faq: {
    eyebrow: 'dúvidas frequentes',
    title: 'Antes de chamar no WhatsApp',
    items: [
      {
        q: 'Qual a diferença entre landing page, catálogo e site institucional?',
        a: 'Landing page é uma página só, focada em vender um produto ou serviço específico. Catálogo mostra vários produtos numa vitrine. Site institucional tem várias páginas (Início, Sobre, Serviços, Contato) pra apresentar o negócio como um todo.',
        openDefault: true,
      },
      {
        q: 'Preciso ter domínio e hospedagem antes de fechar?',
        a: 'Não precisa. Se você ainda não tem, eu te explico as opções mais em conta e te ajudo a configurar tudo depois que a página estiver pronta.',
      },
      {
        q: 'Eu preciso mandar o texto e as fotos prontos?',
        a: 'Ajuda bastante se você mandar o que já tiver — fotos, preços, redes sociais. Onde faltar texto, eu escrevo uma versão pra você revisar e ajustar.',
      },
      {
        q: 'E se eu precisar de uma loja virtual com carrinho de compra?',
        a: 'Esse tipo de projeto tem escopo bem variável — conversamos primeiro pra entender o que você precisa (plataforma, formas de pagamento, quantidade de produtos) e aí eu passo um orçamento sob medida.',
      },
      {
        q: 'Consigo pedir alterações depois que o site estiver no ar?',
        a: 'Cada pacote inclui algumas rodadas de ajuste antes da entrega final. Depois disso, alterações pontuais podem ser combinadas à parte.',
      },
    ],
  },

  ctaFinal: {
    eyebrow: 'bora tirar sua página do papel',
    titleBefore: 'Sua página ',
    titleEmphasis: 'pronta em dias',
    titleAfter: ', não em meses.',
    desc: 'Me chama, conta um pouco do seu negócio e eu te devolvo os próximos passos.',
    whatsappBtn: 'Chamar no WhatsApp',
    emailBtn: 'Prefiro e-mail',
    whatsappMessage: 'Oi Karen, quero fazer uma página!',
  },

  social: {
    instagramAria: 'Instagram',
    tiktokAria: 'TikTok',
    whatsappAria: 'WhatsApp',
    shareAria: 'Compartilhar',
    floatWhatsappAria: 'Chamar no WhatsApp',
  },

  footer: {
    links: [
      { href: '#modelos', label: 'Modelos' },
      { href: '#precos', label: 'Preços' },
      { href: '#faq', label: 'Dúvidas' },
    ],
    note: 'Design e desenvolvimento de sites sob medida.',
  },
};

export default pt;
