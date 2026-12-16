/* =========================================================
   PREFERENCIAS GUARDADAS
   localStorage puede fallar (modo privado, cookies bloqueadas),
   por eso se envuelve en try/catch: la página funciona igual.
   ========================================================= */
const storage = {
    get(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* sin persistencia */ }
    },
};

/* =========================================================
   IDIOMA (es / en)
   ========================================================= */

// Todos los textos en un solo lugar. Para agregar o cambiar
// una traducción solo se edita acá, en los tres idiomas juntos.
// En el HTML cada elemento indica su clave con:
//   data-i18n="clave"              -> textContent
//   data-i18n-alt="clave"          -> atributo alt
//   data-i18n-placeholder="clave"  -> atributo placeholder
//   data-i18n-aria-label="clave"   -> atributo aria-label
//   data-i18n-title="clave"        -> atributo title
const translations = {
    es: {
        'skip': 'Saltar al contenido',
        'nav-label': 'Navegación principal',
        'nav-1': 'Perfil',
        'nav-2': 'Proyectos',
        'nav-3': 'Formación',
        'nav-4': 'Contacto',
        'pic-alt': 'Foto de perfil de Daniel Herrera',
        'tag-text': '¡Buscando nuevos desafíos! 🚀',
        'hi': '¡Hola! Mi nombre es',
        'about': 'Desarrollador full-stack con formación en la Tecnicatura Universitaria en Programación (UTN). Cuento con experiencia en proyectos profesionales, personales y académicos, donde trabajé con Java y Spring en backend, bases de datos, Angular y TypeScript. Me desempeño diseñando y desarrollando sitios web, desde la conceptualización y el diseño hasta la implementación y la puesta en marcha.',
        'role': 'Desarrollador Web Full-Stack',
        'wa-cta': 'Escribime por WhatsApp',
        'wa-text': 'Hola Daniel, vi tu portfolio y quiero consultarte por un proyecto.',
        'cv': 'Descargar CV',
        'aria-email': 'Enviar email',
        'aria-linkedin': 'Perfil de LinkedIn (se abre en una nueva pestaña)',
        'aria-github': 'Perfil de GitHub (se abre en una nueva pestaña)',

        'eyebrow-2': 'Portfolio',
        'eyebrow-1': 'Trayectoria',
        'eyebrow-4': 'Hablemos',
        'title-2': 'Proyectos Destacados',
        'description-2': 'Sitios en producción para clientes reales y proyectos de mi formación.',
        'clients-kicker': 'Clientes reales',
        'clients-title': 'Sitios en producción',
        'clients-desc': 'Negocios que hoy trabajan con estos sitios.',
        'academic-kicker': 'Formación',
        'academic-title': 'Proyectos académicos',
        'academic-desc': 'Desarrollados durante mis cursos y la carrera.',
        'need-label': 'El desafío',
        'done-label': 'Lo que hice',
        'visit-site': 'Visitar sitio',
        'hyper-client': 'Instituto de la Visión · Buenos Aires',
        'hyper-need': 'El Instituto necesitaba presentar su servicio de oxigenación hiperbárica y que los pacientes pidan turno sin vueltas.',
        'hyper-f1': 'Sitio en español, inglés y portugués',
        'hyper-f2': 'Turnos directos por WhatsApp',
        'hyper-f3': 'SEO local y diseño pensado para celulares',
        'importech-client': 'Tienda de tecnología · Argentina',
        'importech-need': 'Una tienda de celulares y tecnología que necesitaba mostrar su catálogo online y recibir consultas de compra.',
        'importech-f1': 'Catálogo con buscador, filtros por marca y paginación',
        'importech-f2': 'Ficha de producto con galería y consulta por WhatsApp',
        'importech-f3': 'SEO técnico: datos estructurados y sitemap',
        'reparapp-note': 'Los testimonios y cifras que muestra el sitio son de ejemplo.',
        'origin-label': 'Desarrollado en la cursada de',
        'card-hyper': 'Servicio de oxigenoterapia hiperbárica',
        'card-importech': 'Tienda online de tecnología',
        'card-reparapp': 'Portal para solicitudes de trabajo',
        'card-italina': 'Tienda online e-commerce',
        'card-petfinder': 'Portal de búsqueda para mascotas',
        'card-encriptador': 'Decodificador de texto',
        'alt-home': 'Captura: inicio',
        'alt-booking': 'Captura: turnos',
        'alt-contact': 'Captura: contacto',
        'alt-benefits': 'Captura: beneficios',
        'alt-promos': 'Captura: promociones',
        'alt-services': 'Captura: servicios',
        'alt-catalog': 'Captura: catálogo',
        'alt-product': 'Captura: producto',
        'alt-login': 'Captura: inicio de sesión',
        'alt-details': 'Captura: detalles',
        'alt-cart': 'Captura: carrito',

        'title-1': 'Formación Académica',
        'description-1': 'Experiencia adquirida mediante trayectos de carácter académico.',
        'edu-utn': 'Técnico Universitario en Programación',
        'edu-alura': 'Backend Developer en Java',
        'edu-egg': 'Programación Full Stack',
        'edu-nicsan': 'Web Full Stack en JavaScript',
        'edu-ui': 'Base de datos en SQL Server',
        'edu-eest': 'Técnico en Informática Personal y Profesional',
        'date-2026-09': 'Septiembre 2026',
        'status-live': 'En producción',
        'status-dev': 'En desarrollo',
        'status-academic': 'Proyecto académico',
        'date-2023-11': 'Noviembre 2023',
        'date-2023-09': 'Septiembre 2023',
        'date-2023-06': 'Junio 2023',
        'date-2023-04': 'Abril 2023',
        'date-2020-02': 'Febrero 2020',
        'en-curso': 'Finalizado (Certificado en curso)',
        'cert': 'Ver certificado',
        'tag-site': 'Sitio institucional',
        'tag-shop': 'E-commerce',
        'tag-app': 'Web app',
        'tag-tool': 'Herramienta',
        'visit': 'Ver sitio',
        'more-kicker': '¿Querés ver más?',
        'more-title': 'Más proyectos en GitHub',
        'now': 'Hoy',
        'latest': 'Último logro',

        'title-4': 'Información y Contacto',
        'description-4': 'Cualquier medio de contacto disponible.',
        'tag-4': 'Disponible para nuevos proyectos',
        'subtitle-4': 'Hagamos algo',
        'sub-subtitle-4': 'juntos',
        'text-4': '¿Tenés un proyecto web o una propuesta? Escribime y te respondo a la brevedad.',
        'ubication-4': 'Ubicación',
        'name-4': 'Nombre',
        'msg-4': 'Mensaje',
        'ph-name': 'Tu nombre',
        'ph-email': 'tu@email.com',
        'ph-message': 'Contame en qué puedo ayudarte...',
        'submit-4': 'Enviar mensaje',
        'note-4': 'Te respondo dentro de las 48 horas.',
        'rights': 'Todos los derechos reservados',
        'footer-tagline': 'Desarrollador Web Full-Stack. Diseño y construyo sitios web de punta a punta.',
        'footer-cta-eyebrow': '¿Tenés una idea?',
        'footer-cta-title': 'Hablemos',
        'footer-nav': 'Navegación',
        'footer-contact': 'Contacto',
        'footer-resources': 'Recursos',
        'back-top': 'Volver al inicio',

        // Textos de los botones (no están en el HTML con data-i18n)
        'lang-label': 'Idioma',
        'theme-to-light': 'Activar modo claro',
        'theme-to-dark': 'Activar modo oscuro',
        'menu-open': 'Abrir menú',
        'menu-close': 'Cerrar menú',
        'nav-home': 'Ir al inicio',
    },
    en: {
        'skip': 'Skip to content',
        'nav-label': 'Main navigation',
        'nav-1': 'Profile',
        'nav-2': 'Projects',
        'nav-3': 'Education',
        'nav-4': 'Contact',
        'pic-alt': 'Profile photo of Daniel Herrera',
        'tag-text': 'Looking for new challenges! 🚀',
        'hi': 'Hi! My name is',
        'about': 'Full-stack developer with a degree in Programming from the National Technological University (UTN). I have experience in professional, personal, and academic projects, working with Java and Spring on the backend, databases, Angular, and TypeScript. I design and develop websites, covering the entire process: from concept and design through to implementation and deployment.',
        'role': 'Full-Stack Web Developer',
        'wa-cta': 'Message me on WhatsApp',
        'wa-text': 'Hi Daniel, I saw your portfolio and I would like to ask you about a project.',
        'cv': 'Download CV',
        'aria-email': 'Send email',
        'aria-linkedin': 'LinkedIn profile (opens in a new tab)',
        'aria-github': 'GitHub profile (opens in a new tab)',

        'eyebrow-2': 'Portfolio',
        'eyebrow-1': 'Background',
        'eyebrow-4': "Let's talk",
        'title-2': 'Featured Projects',
        'description-2': 'Live websites for real clients and projects from my training.',
        'clients-kicker': 'Real clients',
        'clients-title': 'Live websites',
        'clients-desc': 'Businesses that work with these sites today.',
        'academic-kicker': 'Training',
        'academic-title': 'Academic projects',
        'academic-desc': 'Built during my courses and degree.',
        'need-label': 'The challenge',
        'done-label': 'What I did',
        'visit-site': 'Visit site',
        'hyper-client': 'Instituto de la Visión · Buenos Aires',
        'hyper-need': 'The Institute needed to present its hyperbaric oxygen therapy service and let patients book appointments easily.',
        'hyper-f1': 'Site in Spanish, English and Portuguese',
        'hyper-f2': 'Direct booking through WhatsApp',
        'hyper-f3': 'Local SEO and mobile-first design',
        'importech-client': 'Tech store · Argentina',
        'importech-need': 'A phone and tech store that needed to show its catalog online and receive purchase inquiries.',
        'importech-f1': 'Catalog with search, brand filters and pagination',
        'importech-f2': 'Product page with gallery and WhatsApp inquiries',
        'importech-f3': 'Technical SEO: structured data and sitemap',
        'reparapp-note': 'The testimonials and figures shown on the site are sample data.',
        'origin-label': 'Built as part of my studies at',
        'card-hyper': 'Hyperbaric oxygen therapy service',
        'card-importech': 'Online tech store',
        'card-reparapp': 'Job request portal',
        'card-italina': 'E-commerce online store',
        'card-petfinder': 'Pet search portal',
        'card-encriptador': 'Text decoder',
        'alt-home': 'Screenshot: home',
        'alt-booking': 'Screenshot: booking',
        'alt-contact': 'Screenshot: contact',
        'alt-benefits': 'Screenshot: benefits',
        'alt-promos': 'Screenshot: promotions',
        'alt-services': 'Screenshot: services',
        'alt-catalog': 'Screenshot: catalog',
        'alt-product': 'Screenshot: product',
        'alt-login': 'Screenshot: login',
        'alt-details': 'Screenshot: details',
        'alt-cart': 'Screenshot: cart',

        'title-1': 'Academic Training',
        'description-1': 'Experience acquired through academic programs.',
        'edu-utn': 'University Technician in Programming',
        'edu-alura': 'Java Backend Developer',
        'edu-egg': 'Full Stack Programming',
        'edu-nicsan': 'Full Stack Web Development in JavaScript',
        'edu-ui': 'Databases with SQL Server',
        'edu-eest': 'Technician in Personal and Professional Computing',
        'date-2026-09': 'September 2026',
        'status-live': 'Live in production',
        'status-dev': 'In development',
        'status-academic': 'Academic project',
        'date-2023-11': 'November 2023',
        'date-2023-09': 'September 2023',
        'date-2023-06': 'June 2023',
        'date-2023-04': 'April 2023',
        'date-2020-02': 'February 2020',
        'en-curso': 'Finished (Certificate in progress)',
        'cert': 'See certificate',
        'tag-site': 'Business website',
        'tag-shop': 'E-commerce',
        'tag-app': 'Web app',
        'tag-tool': 'Tool',
        'visit': 'Visit site',
        'more-kicker': 'Want to see more?',
        'more-title': 'More projects on GitHub',
        'now': 'Today',
        'latest': 'Latest milestone',

        'title-4': 'Information and Contact',
        'description-4': 'Any means of contact available.',
        'tag-4': 'Available for new projects',
        'subtitle-4': "Let's build something",
        'sub-subtitle-4': 'together',
        'text-4': "Do you have a web project or a proposal? Write to me and I'll get back to you as soon as possible.",
        'ubication-4': 'Location',
        'name-4': 'Name',
        'msg-4': 'Message',
        'ph-name': 'Your name',
        'ph-email': 'your@email.com',
        'ph-message': 'Tell me how I can help...',
        'submit-4': 'Send message',
        'note-4': 'I will reply within 48 hours.',
        'rights': 'All rights reserved',
        'footer-tagline': 'Full-Stack Web Developer. I design and build websites end to end.',
        'footer-cta-eyebrow': 'Got an idea?',
        'footer-cta-title': "Let's talk",
        'footer-nav': 'Navigation',
        'footer-contact': 'Contact',
        'footer-resources': 'Resources',
        'back-top': 'Back to top',

        'lang-label': 'Language',
        'theme-to-light': 'Switch to light mode',
        'theme-to-dark': 'Switch to dark mode',
        'menu-open': 'Open menu',
        'menu-close': 'Close menu',
        'nav-home': 'Go to top',
    },
    pt: {
        'skip': 'Pular para o conteúdo',
        'nav-label': 'Navegação principal',
        'nav-1': 'Perfil',
        'nav-2': 'Projetos',
        'nav-3': 'Formação',
        'nav-4': 'Contato',
        'pic-alt': 'Foto de perfil de Daniel Herrera',
        'tag-text': 'Em busca de novos desafios! 🚀',
        'hi': 'Olá! Meu nome é',
        'about': 'Desenvolvedor full-stack formado no curso Técnico Universitário em Programação da Universidade Tecnológica Nacional (UTN). Tenho experiência em projetos profissionais, pessoais e acadêmicos, trabalhando com Java e Spring no backend, bancos de dados, Angular e TypeScript. Projeto e desenvolvo sites cobrindo todo o processo: da concepção e do design até a implementação e a publicação.',
        'role': 'Desenvolvedor Web Full-Stack',
        'wa-cta': 'Escreva no WhatsApp',
        'wa-text': 'Olá Daniel, vi seu portfólio e quero falar sobre um projeto.',
        'cv': 'Baixar CV',
        'aria-email': 'Enviar e-mail',
        'aria-linkedin': 'Perfil do LinkedIn (abre em uma nova aba)',
        'aria-github': 'Perfil do GitHub (abre em uma nova aba)',

        'eyebrow-2': 'Portfólio',
        'eyebrow-1': 'Trajetória',
        'eyebrow-4': 'Vamos conversar',
        'title-2': 'Projetos em Destaque',
        'description-2': 'Sites em produção para clientes reais e projetos da minha formação.',
        'clients-kicker': 'Clientes reais',
        'clients-title': 'Sites em produção',
        'clients-desc': 'Negócios que hoje trabalham com estes sites.',
        'academic-kicker': 'Formação',
        'academic-title': 'Projetos acadêmicos',
        'academic-desc': 'Desenvolvidos durante meus cursos e a graduação.',
        'need-label': 'O desafio',
        'done-label': 'O que eu fiz',
        'visit-site': 'Visitar site',
        'hyper-client': 'Instituto de la Visión · Buenos Aires',
        'hyper-need': 'O Instituto precisava apresentar seu serviço de oxigenação hiperbárica e permitir que os pacientes marquem consulta sem complicação.',
        'hyper-f1': 'Site em espanhol, inglês e português',
        'hyper-f2': 'Agendamento direto pelo WhatsApp',
        'hyper-f3': 'SEO local e design pensado para celular',
        'importech-client': 'Loja de tecnologia · Argentina',
        'importech-need': 'Uma loja de celulares e tecnologia que precisava mostrar seu catálogo online e receber consultas de compra.',
        'importech-f1': 'Catálogo com busca, filtros por marca e paginação',
        'importech-f2': 'Página de produto com galeria e consulta pelo WhatsApp',
        'importech-f3': 'SEO técnico: dados estruturados e sitemap',
        'reparapp-note': 'Os depoimentos e números exibidos no site são exemplos.',
        'origin-label': 'Desenvolvido durante o curso de',
        'card-hyper': 'Serviço de oxigenoterapia hiperbárica',
        'card-importech': 'Loja online de tecnologia',
        'card-reparapp': 'Portal de solicitações de serviços',
        'card-italina': 'Loja online de e-commerce',
        'card-petfinder': 'Portal de busca de animais de estimação',
        'card-encriptador': 'Decodificador de texto',
        'alt-home': 'Captura: início',
        'alt-booking': 'Captura: agendamento',
        'alt-contact': 'Captura: contato',
        'alt-benefits': 'Captura: benefícios',
        'alt-promos': 'Captura: promoções',
        'alt-services': 'Captura: serviços',
        'alt-catalog': 'Captura: catálogo',
        'alt-product': 'Captura: produto',
        'alt-login': 'Captura: login',
        'alt-details': 'Captura: detalhes',
        'alt-cart': 'Captura: carrinho',

        'title-1': 'Formação Acadêmica',
        'description-1': 'Experiência adquirida por meio de trajetórias acadêmicas.',
        'edu-utn': 'Técnico Universitário em Programação',
        'edu-alura': 'Desenvolvedor Backend em Java',
        'edu-egg': 'Programação Full Stack',
        'edu-nicsan': 'Desenvolvimento Web Full Stack em JavaScript',
        'edu-ui': 'Banco de dados com SQL Server',
        'edu-eest': 'Técnico em Informática Pessoal e Profissional',
        'date-2026-09': 'Setembro 2026',
        'status-live': 'Em produção',
        'status-dev': 'Em desenvolvimento',
        'status-academic': 'Projeto acadêmico',
        'date-2023-11': 'Novembro 2023',
        'date-2023-09': 'Setembro 2023',
        'date-2023-06': 'Junho 2023',
        'date-2023-04': 'Abril 2023',
        'date-2020-02': 'Fevereiro 2020',
        'en-curso': 'Concluído (Certificado em andamento)',
        'cert': 'Ver certificado',
        'tag-site': 'Site institucional',
        'tag-shop': 'E-commerce',
        'tag-app': 'Web app',
        'tag-tool': 'Ferramenta',
        'visit': 'Ver site',
        'more-kicker': 'Quer ver mais?',
        'more-title': 'Mais projetos no GitHub',
        'now': 'Hoje',
        'latest': 'Última conquista',

        'title-4': 'Informações e Contato',
        'description-4': 'Todos os meios de contato disponíveis.',
        'tag-4': 'Disponível para novos projetos',
        'subtitle-4': 'Vamos criar algo',
        'sub-subtitle-4': 'juntos',
        'text-4': 'Tem um projeto web ou uma proposta? Me escreva e eu respondo o quanto antes.',
        'ubication-4': 'Localização',
        'name-4': 'Nome',
        'msg-4': 'Mensagem',
        'ph-name': 'Seu nome',
        'ph-email': 'seu@email.com',
        'ph-message': 'Conte como posso ajudar...',
        'submit-4': 'Enviar mensagem',
        'note-4': 'Respondo em até 48 horas.',
        'rights': 'Todos os direitos reservados',
        'footer-tagline': 'Desenvolvedor Web Full-Stack. Projeto e construo sites de ponta a ponta.',
        'footer-cta-eyebrow': 'Tem uma ideia?',
        'footer-cta-title': 'Vamos conversar',
        'footer-nav': 'Navegação',
        'footer-contact': 'Contato',
        'footer-resources': 'Recursos',
        'back-top': 'Voltar ao início',

        'lang-label': 'Idioma',
        'theme-to-light': 'Ativar modo claro',
        'theme-to-dark': 'Ativar modo escuro',
        'menu-open': 'Abrir menu',
        'menu-close': 'Fechar menu',
        'nav-home': 'Ir para o início',
    },
};

const btnLanguage = document.getElementById('btn-language');
const langOptions = [...document.querySelectorAll('.lang-option')];
const btnTheme = document.getElementById('btn-theme');

// Idioma inicial: el elegido antes, si no el del navegador.
// Idioma inicial: el elegido antes, si no el del navegador (es / pt / en).
function detectLanguage() {
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('pt')) return 'pt';
    return 'en';
}

let currentLang = storage.get('lang') || detectLanguage();
if (!translations[currentLang]) currentLang = 'es';

function applyLanguage(lang) {
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const text = dict[el.dataset.i18n];
        if (text !== undefined) el.textContent = text;
    });

    // Atributos traducibles: alt, placeholder, aria-label y title.
    ['alt', 'placeholder', 'aria-label', 'title'].forEach((attr) => {
        document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
            const text = dict[el.getAttribute(`data-i18n-${attr}`)];
            if (text !== undefined) el.setAttribute(attr, text);
        });
    });

    // Selector de idioma: marca la opción elegida y pone su bandera en el botón.
    const current = document.querySelector(`.lang-option[data-lang="${lang}"]`);
    langOptions.forEach((op) => op.setAttribute('aria-checked', String(op === current)));
    btnLanguage.dataset.current = lang;
    const langLabel = `${dict['lang-label']}: ${current.getAttribute('aria-label')}`;
    btnLanguage.setAttribute('aria-label', langLabel);
    btnLanguage.title = langLabel;

    // WhatsApp: el mensaje que llega ya escrito va en el idioma elegido.
    document.querySelectorAll('[data-wa]').forEach((link) => {
        const url = new URL(link.href);
        url.searchParams.set('text', dict['wa-text']);
        link.href = url.toString();
    });

    // Accesibilidad y SEO: deja el atributo lang del documento al día.
    document.documentElement.lang = lang;
    updateThemeButton();
    updateMenuButton();
}

/* ---------- Lista desplegable de idiomas ---------- */
const langPicker = document.querySelector('.lang-picker');

function setLangMenu(open, focusOption = false) {
    langPicker.classList.toggle('is-open', open);
    btnLanguage.setAttribute('aria-expanded', String(open));
    if (open) {
        setMenu(false); // si estaba abierto el menú hamburguesa, se cierra
        if (focusOption) {
            const checked = langOptions.find((op) => op.getAttribute('aria-checked') === 'true');
            (checked || langOptions[0]).focus();
        }
    }
}

function closeLangMenuAndReturn() {
    setLangMenu(false);
    btnLanguage.focus();
}

btnLanguage.addEventListener('click', (e) => {
    // e.detail === 0 cuando se activa con teclado: ahí se enfoca la opción
    setLangMenu(!langPicker.classList.contains('is-open'), e.detail === 0);
});

// Flecha abajo sobre la bandera también abre la lista
btnLanguage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        setLangMenu(true, true);
    }
});

langOptions.forEach((op, i) => {
    op.addEventListener('click', () => {
        const lang = op.dataset.lang;
        if (lang !== currentLang) {
            currentLang = lang;
            storage.set('lang', lang);
            applyLanguage(lang);
        }
        closeLangMenuAndReturn();
    });

    // Navegación con teclado dentro de la lista
    op.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const step = e.key === 'ArrowDown' ? 1 : -1;
            langOptions[(i + step + langOptions.length) % langOptions.length].focus();
        } else if (e.key === 'Escape') {
            closeLangMenuAndReturn();
        } else if (e.key === 'Tab') {
            setLangMenu(false);
        }
    });
});

// Se cierra al tocar fuera del selector
document.addEventListener('click', (e) => {
    if (!langPicker.contains(e.target)) setLangMenu(false);
});

/* =========================================================
   THEME (claro / oscuro)
   La clase se aplica en <html> desde un script en el <head>
   (para que no parpadee); acá solo se sincroniza el botón.
   ========================================================= */
const root = document.documentElement;

function updateThemeButton() {
    // El sol y la luna se intercambian por CSS (.light-mode);
    // acá solo se actualiza el texto para lectores de pantalla.
    const isLight = root.classList.contains('light-mode');
    const label = translations[currentLang][isLight ? 'theme-to-dark' : 'theme-to-light'];
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
}

btnTheme.addEventListener('click', () => {
    // classList.toggle devuelve true si la clase quedó aplicada.
    const isLight = root.classList.toggle('light-mode');
    storage.set('theme', isLight ? 'light' : 'dark');
    updateThemeButton();
});

/* =========================================================
   MENÚ: hamburguesa, barra al hacer scroll y sección activa
   ========================================================= */
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-menu a');

function updateMenuButton() {
    const isOpen = nav.classList.contains('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', translations[currentLang][isOpen ? 'menu-close' : 'menu-open']);
}

function setMenu(open) {
    nav.classList.toggle('is-open', open);
    updateMenuButton();
}

navToggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    if (open) setLangMenu(false);
    setMenu(open);
});

// Se cierra al elegir una sección, al tocar afuera o con Escape.
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Si se agranda la ventana con el menú abierto, se resetea.
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
});

// La barra se marca un poco más cuando ya no estás arriba del todo.
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Resalta en el menú la sección que se está viendo.
function setActiveLink(id) {
    navLinks.forEach((a) => {
        const active = a.getAttribute('href') === `#${id}`;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
}

if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
    }, { rootMargin: '-45% 0px -50% 0px' }); // franja en el medio de la pantalla

    document.querySelectorAll('#perfil, .container-field').forEach((s) => spy.observe(s));

    // Al llegar al final (donde se ve el footer) se marca la última sección.
    window.addEventListener('scroll', () => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) setActiveLink('contacto');
    }, { passive: true });
}

/* ============= ACTUALIZAR AÑO FOOTER ============================= */
document.getElementById('year').textContent = new Date().getFullYear();

// Inicializa la página (textos, botón de idioma y de tema).
applyLanguage(currentLang);

// Si la persona pidió menos movimiento en su sistema, no animamos.
const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   ENCABEZADOS DE SECCIÓN: animación al entrar en pantalla
   ========================================================= */
const sectionHeads = document.querySelectorAll('.section-head');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    sectionHeads.forEach((head) => head.classList.add('is-visible'));
} else {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // se anima una sola vez
            }
        });
    }, { threshold: 0.4 });

    sectionHeads.forEach((head) => observer.observe(head));
}

/* =========================================================
   PROYECTOS: aparición, foco que sigue al cursor y
   carrusel de capturas en hover
   ========================================================= */
const projectTiles = document.querySelectorAll('.project-card, .project-cta');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    projectTiles.forEach((tile) => tile.classList.add('is-visible'));
} else {
    const tileObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                tileObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    projectTiles.forEach((tile, idx) => {
        tile.style.setProperty('--d', `${(idx % 3) * 90}ms`); // escalonado por fila
        tileObserver.observe(tile);
    });
}

// El brillo del borde sigue al mouse (variables --mx / --my).
document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
});

document.querySelectorAll('.card-web').forEach((card) => {
    const imgs = card.querySelectorAll('.card-gallery img');
    const dots = card.querySelectorAll('.project-shots i');

    const show = (n) => {
        imgs.forEach((img, k) => img.classList.toggle('active', k === n));
        dots.forEach((dot, k) => dot.classList.toggle('is-on', k === n));
    };
    show(0);

    // Cards con una sola captura (o con reduced-motion) quedan estáticas.
    if (imgs.length < 2 || prefersReducedMotion) return;

    let i = 0;
    let timer = null;

    const start = () => {
        if (timer) return; // evita duplicar el intervalo con hover + focus
        timer = setInterval(() => {
            i = (i + 1) % imgs.length;
            show(i);
        }, 1300); // tiempo por captura (ms)
    };

    const stop = () => {
        clearInterval(timer);
        timer = null;
        i = 0;
        show(0); // vuelve siempre a la primera
    };

    card.addEventListener('mouseenter', start);
    card.addEventListener('mouseleave', () => {
        // Si la card sigue con foco de teclado, que siga rotando.
        if (!card.contains(document.activeElement)) stop();
    });
    // la tarjeta ya no es un enlace: el foco lo reciben sus enlaces internos
    card.addEventListener('focusin', start);
    card.addEventListener('focusout', (e) => {
        if (!card.contains(e.relatedTarget)) stop();
    });
});

/* =========================================================
   VITRINA DE CLIENTES: las capturas pasan solas mientras la
   tarjeta está en pantalla; las miniaturas permiten elegir.
   ========================================================= */
const SHOT_MS = 4000;

document.querySelectorAll('.showcase-item').forEach((item) => {
    const imgs = item.querySelectorAll('.showcase-gallery img');
    const thumbs = item.querySelectorAll('.showcase-thumb');
    item.style.setProperty('--shot-ms', `${SHOT_MS}ms`);

    let i = 0;
    let timer = null;
    let inView = false;
    let hovered = false;

    const show = (n) => {
        i = n;
        imgs.forEach((img, k) => img.classList.toggle('active', k === n));
        thumbs.forEach((t, k) => {
            t.classList.toggle('is-active', k === n);
            t.setAttribute('aria-pressed', String(k === n));
        });
    };

    const canPlay = () => imgs.length > 1 && !prefersReducedMotion && inView && !hovered;

    const schedule = () => {
        clearTimeout(timer);
        // reinicia la barra de progreso para que coincida con el temporizador
        item.classList.remove('is-playing', 'is-paused');
        void item.offsetWidth;
        item.classList.toggle('is-playing', canPlay());
        if (canPlay()) timer = setTimeout(() => { show((i + 1) % imgs.length); schedule(); }, SHOT_MS);
    };

    thumbs.forEach((t, k) => t.addEventListener('click', () => { show(k); schedule(); }));

    // en hover se pausa para poder mirar la captura con calma
    item.addEventListener('mouseenter', () => {
        hovered = true;
        clearTimeout(timer);
        item.classList.add('is-paused');
    });
    item.addEventListener('mouseleave', () => { hovered = false; schedule(); });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        item.classList.add('is-visible');
        return;
    }

    new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            inView = entry.isIntersecting;
            if (inView) item.classList.add('is-visible');
            schedule();
        });
    }, { threshold: 0.25 }).observe(item);
});

/* =========================================================
   FORMACIÓN: la línea se "carga" de abajo hacia arriba
   (del primer estudio al último) y termina en la flecha.
   ========================================================= */
const timeline = document.querySelector('.timeline');

if (timeline) {
    const track = timeline.querySelector('.timeline-track');
    const items = timeline.querySelectorAll('.timeline-item');
    const FILL_MS = 2200; // mismo valor que la transición del CSS

    // Cada logo se enciende cuando la línea pasa por su altura.
    const syncDelays = () => {
        const t = track.getBoundingClientRect();
        items.forEach((item) => {
            const node = item.querySelector('.timeline-img').getBoundingClientRect();
            const center = node.top + node.height / 2;
            const fromBottom = Math.min(Math.max((t.bottom - center) / t.height, 0), 1);
            item.style.setProperty('--lit-delay', `${Math.round(fromBottom * FILL_MS)}ms`);
        });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        timeline.classList.add('is-lit');
        items.forEach((item) => item.classList.add('is-visible'));
    } else {
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    itemObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        items.forEach((item) => itemObserver.observe(item));

        const lineObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                syncDelays();
                timeline.classList.add('is-lit');
                lineObserver.disconnect();
            }
        }, { rootMargin: '0px 0px -35% 0px' });
        lineObserver.observe(timeline);
    }
}
