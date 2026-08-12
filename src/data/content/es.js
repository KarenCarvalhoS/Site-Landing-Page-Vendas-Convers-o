const es = {
  code: 'es',
  htmlLang: 'es',
  label: 'ES',

  meta: {
    title: 'Karen Silva — Landing Pages y Sitios Web a medida | desde R$400',
    description:
      'Landing pages desde R$400, sitios institucionales y catálogos online a medida. Diseño propio, rápido y optimizado para Google.',
  },

  nav: {
    links: [
      { href: '#modelos', label: 'Modelos' },
      { href: '#precos', label: 'Precios' },
      { href: '#como-funciona', label: 'Cómo funciona' },
      { href: '#faq', label: 'Preguntas' },
    ],
    cta: 'Quiero mi página',
    openMenu: 'Abrir menú',
  },

  hero: {
    eyebrow: 'diseño & desarrollo web',
    titleLines: ['Donde tu idea', 'se hace página.'],
    copy: 'Landing pages, catálogos y sitios institucionales hechos a medida — pensados para convertir visitas en clientes, no solo en un número de tráfico.',
    quoteLines: ['"Hecha para vender,', 'no solo para existir."'],
    creditLabel: 'Diseño & código por',
    galleryLabels: { store: 'Modelo tienda', business: 'Modelo institucional' },
    scrollCue: 'desliza para ver más',
    scrollCueAria: 'Desplázate para ver más',
  },

  priceBand: {
    eyebrow: 'landing page',
    prefix: 'desde',
    price: 'R$400',
    sub: 'Tu página lista en hasta 5 días hábiles, con diseño exclusivo de principio a fin.',
    linkDown: 'Ver qué está incluido',
  },

  incluso: {
    eyebrow: 'landing page · R$400',
    title: 'Qué incluye tu página.',
    desc: 'Una sola página, creada para presentar un producto, servicio o evento y llevar a quien la visita directo al botón de comprar, agendar o hablar por WhatsApp.',
    card: {
      tag: 'paquete inicial',
      price: 'R$ 400',
      unit: '/ página',
      note: 'Dominio y hosting no incluidos — te ayudo a elegir la mejor opción para tu bolsillo a la hora de publicar.',
      cta: 'Quiero mi página',
    },
    rows: [
      { title: 'Diseño exclusivo', desc: 'Diseño pensado para tu negocio — nada de plantillas genéricas. Colores, tipografías y estructura pensados para tu marca.' },
      { title: 'Realmente responsiva', desc: 'Se ve bien en cualquier pantalla: celular, tablet o computadora — donde la mayoría de las visitas viene del celular.' },
      { title: 'Botón directo a la venta', desc: 'Enlace directo a WhatsApp, Instagram o checkout — sin pasos extra entre el clic y el contacto.' },
      { title: 'SEO básico incluido', desc: 'Título, descripción y estructura pensados para que quien busque lo que ofreces te encuentre en Google.' },
      { title: '2 rondas de ajustes', desc: 'Tú revisas y yo ajusto hasta que la página quede tal como la imaginaste, sin costo extra.' },
      { title: 'Entrega en hasta 5 días hábiles', desc: 'Desde el briefing hasta el enlace publicado, lista para recibir los primeros clics.' },
    ],
  },

  precos: {
    eyebrow: 'otros tipos de sitio',
    title: 'Más allá de la landing page, qué más hago.',
    desc: 'Cada negocio necesita una estructura diferente. Aquí están los formatos más comunes y qué incluye cada uno.',
    tierCta: 'Quiero este',
  },

  tiers: [
    {
      name: 'Landing Page', price: 'R$ 400', unit: '/ página', featured: true,
      desc: 'Una sola página, enfocada en vender un producto, servicio o evento específico.',
      items: ['1 página exclusiva', 'Botón directo a WhatsApp', 'SEO básico', '2 rondas de ajustes', 'Entrega en hasta 5 días hábiles'],
    },
    {
      name: 'Catálogo Online', price: 'R$ 650', unit: '',
      desc: 'Una vitrina con varios productos o servicios, cada uno con foto, descripción y botón de pedido.',
      items: ['Landing page + galería (hasta 12 ítems)', 'Pedido directo por ítem en WhatsApp', 'SEO básico', '2 rondas de ajustes', 'Entrega en hasta 7 días hábiles'],
    },
    {
      name: 'Sitio Institucional', price: 'R$ 900', unit: '',
      desc: 'Varias páginas conectadas para presentar la empresa por completo, no solo un producto.',
      items: ['Hasta 4 páginas (Inicio, Nosotros, Servicios, Contacto)', 'Formulario de contacto funcional', 'SEO en todas las páginas', '3 rondas de ajustes', 'Entrega en hasta 10 días hábiles'],
    },
    {
      name: 'Tienda Virtual', price: 'A consultar', unit: '',
      desc: 'Proyectos con carrito, pago integrado o funcionalidades específicas de tu negocio.',
      items: ['Conversación de alcance sin costo', 'Presupuesto a medida para tu caso', 'Opción de plataforma lista y personalizada', 'Plazo acordado según el proyecto'],
    },
  ],

  modelos: {
    eyebrow: 'modelos',
    title: 'Algunos estilos de página que armo.',
    desc: 'Bases que adapto con tu identidad, tu texto y tus fotos — cada proyecto se hace desde cero para tu negocio.',
    seeMore: 'ver más →',
  },

  slides: [
    {
      key: 'loja', word: 'Tienda', accent: '#C1603D', url: 'tutienda.com',
      logo: 'Tienda', heading: 'Llegó la nueva colección', sub: 'Piezas seleccionadas, entrega rápida a todo el país', button: 'Comprar ahora',
    },
    {
      key: 'servico', word: 'Servicio', accent: '#5C6B45', url: 'tuconsultoria.com',
      logo: 'Consultoría', heading: 'Agenda tu sesión', sub: 'Atención personalizada, online o presencial', button: 'Agendar hora',
    },
    {
      key: 'evento', word: 'Evento', accent: '#8C4227', url: 'tuevento.com',
      logo: 'Evento', heading: 'Asegura tu lugar', sub: '12 de septiembre · São Paulo, SP', button: 'Quiero ir',
    },
    {
      key: 'perfil', word: 'Institucional', accent: '#96A578', url: 'tuempresa.com',
      logo: 'Empresa', heading: 'Quiénes somos', sub: 'Conoce nuestra historia, misión y equipo', button: 'Contáctanos',
    },
  ],

  como: {
    eyebrow: 'cómo funciona',
    title: 'Del primer "hola" al sitio publicado.',
    steps: [
      { title: 'Briefing rápido', desc: 'Me cuentas sobre tu negocio, tu público y qué necesita vender o recolectar la página.' },
      { title: 'Diseño de la página', desc: 'Armo el diseño con tu identidad — colores, textos y fotos — en una estructura lista para convertir.' },
      { title: 'Ajustes contigo', desc: 'Tú revisas, yo ajusto lo necesario hasta que la página quede tal como la imaginaste.' },
      { title: 'Entrega publicada', desc: 'Página publicada, responsiva y lista para recibir los primeros clics.' },
    ],
  },

  faq: {
    eyebrow: 'preguntas frecuentes',
    title: 'Antes de escribirme por WhatsApp',
    items: [
      {
        q: '¿Cuál es la diferencia entre landing page, catálogo y sitio institucional?',
        a: 'La landing page es una sola página enfocada en vender un producto o servicio específico. El catálogo muestra varios productos en una vitrina. El sitio institucional tiene varias páginas (Inicio, Nosotros, Servicios, Contacto) para presentar el negocio en su totalidad.',
        openDefault: true,
      },
      {
        q: '¿Necesito tener dominio y hosting antes de contratar?',
        a: 'No es necesario. Si aún no los tienes, te explico las opciones más económicas y te ayudo a configurar todo una vez que la página esté lista.',
      },
      {
        q: '¿Necesito enviar el texto y las fotos ya listos?',
        a: 'Ayuda mucho si envías lo que ya tengas — fotos, precios, redes sociales. Donde falte texto, yo escribo una versión para que la revises y ajustes.',
      },
      {
        q: '¿Y si necesito una tienda virtual con carrito de compras?',
        a: 'Este tipo de proyecto tiene un alcance muy variable — primero conversamos para entender qué necesitas (plataforma, formas de pago, cantidad de productos) y luego te paso un presupuesto a medida.',
      },
      {
        q: '¿Puedo pedir cambios después de que el sitio esté publicado?',
        a: 'Cada paquete incluye algunas rondas de ajustes antes de la entrega final. Después de eso, los cambios puntuales se pueden acordar por separado.',
      },
    ],
  },

  ctaFinal: {
    eyebrow: 'demos vida a tu página',
    titleBefore: 'Tu página ',
    titleEmphasis: 'lista en días',
    titleAfter: ', no en meses.',
    desc: 'Escríbeme, cuéntame un poco de tu negocio y te devuelvo los próximos pasos.',
    whatsappBtn: 'Escribir por WhatsApp',
    emailBtn: 'Prefiero e-mail',
    whatsappMessage: '¡Hola Karen, quiero hacer una página!',
  },

  social: {
    instagramAria: 'Instagram',
    tiktokAria: 'TikTok',
    whatsappAria: 'WhatsApp',
    shareAria: 'Compartir',
    floatWhatsappAria: 'Escribir por WhatsApp',
  },

  footer: {
    links: [
      { href: '#modelos', label: 'Modelos' },
      { href: '#precos', label: 'Precios' },
      { href: '#faq', label: 'Preguntas' },
    ],
    note: 'Diseño y desarrollo de sitios web a medida.',
  },
};

export default es;
