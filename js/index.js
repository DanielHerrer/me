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
// una traducción solo se edita acá, en los dos idiomas juntos.
// En el HTML cada elemento indica su clave con:
//   data-i18n="clave"              -> textContent
//   data-i18n-alt="clave"          -> atributo alt
//   data-i18n-placeholder="clave"  -> atributo placeholder
//   data-i18n-aria-label="clave"   -> atributo aria-label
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
        'cv': 'Descargar CV',
        'aria-email': 'Enviar email',
        'aria-linkedin': 'Perfil de LinkedIn (se abre en una nueva pestaña)',
        'aria-github': 'Perfil de GitHub (se abre en una nueva pestaña)',

        'title-2': 'Proyectos Destacados',
        'description-2': 'Desafíos técnicos que aplican las tecnologías aprendidas.',
        'card-hyper': 'Servicio de oxigenoterapia hiperbárica',
        'card-importech': 'Tienda online de tecnología',
        'card-reparapp': 'Portal para solicitudes de trabajo',
        'card-italina': 'Tienda online e-commerce',
        'card-petfinder': 'Portal de búsqueda para mascotas',
        'card-encriptador': 'Decodificador de texto',
        'alt-home': 'Captura: inicio',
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
        'date-2026-02': 'Febrero 2026',
        'date-2023-11': 'Noviembre 2023',
        'date-2023-09': 'Septiembre 2023',
        'date-2023-06': 'Junio 2023',
        'date-2023-04': 'Abril 2023',
        'date-2020-02': 'Febrero 2020',
        'en-curso': 'Finalizado (Certificado en curso)',
        'cert': 'Ver certificado',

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

        // Textos de los botones (no están en el HTML con data-i18n)
        'lang-btn': 'EN',
        'lang-aria': 'Switch to English',
        'theme-to-light': 'Activar modo claro',
        'theme-to-dark': 'Activar modo oscuro',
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
        'cv': 'Download CV',
        'aria-email': 'Send email',
        'aria-linkedin': 'LinkedIn profile (opens in a new tab)',
        'aria-github': 'GitHub profile (opens in a new tab)',

        'title-2': 'Featured Projects',
        'description-2': 'Technical challenges that apply the technologies learned.',
        'card-hyper': 'Hyperbaric oxygen therapy service',
        'card-importech': 'Online tech store',
        'card-reparapp': 'Job request portal',
        'card-italina': 'E-commerce online store',
        'card-petfinder': 'Pet search portal',
        'card-encriptador': 'Text decoder',
        'alt-home': 'Screenshot: home',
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
        'date-2026-02': 'February 2026',
        'date-2023-11': 'November 2023',
        'date-2023-09': 'September 2023',
        'date-2023-06': 'June 2023',
        'date-2023-04': 'April 2023',
        'date-2020-02': 'February 2020',
        'en-curso': 'Finished (Certificate in progress)',
        'cert': 'See certificate',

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

        'lang-btn': 'ES',
        'lang-aria': 'Cambiar a español',
        'theme-to-light': 'Switch to light mode',
        'theme-to-dark': 'Switch to dark mode',
    },
};

const btnLanguage = document.getElementById('btn-language');
const btnTheme = document.getElementById('btn-theme');

// Idioma inicial: el elegido antes, si no el del navegador.
let currentLang = storage.get('lang')
    || (navigator.language && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en');
if (!translations[currentLang]) currentLang = 'es';

function applyLanguage(lang) {
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const text = dict[el.dataset.i18n];
        if (text !== undefined) el.textContent = text;
    });

    // Atributos traducibles: alt, placeholder y aria-label.
    ['alt', 'placeholder', 'aria-label'].forEach((attr) => {
        document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
            const text = dict[el.getAttribute(`data-i18n-${attr}`)];
            if (text !== undefined) el.setAttribute(attr, text);
        });
    });

    document.getElementById('in-language').textContent = dict['lang-btn'];
    btnLanguage.setAttribute('aria-label', dict['lang-aria']);

    // Accesibilidad y SEO: deja el atributo lang del documento al día.
    document.documentElement.lang = lang;
    updateThemeButton();
}

btnLanguage.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    storage.set('lang', currentLang);
    applyLanguage(currentLang);
});

/* =========================================================
   THEME (claro / oscuro)
   La clase se aplica en <html> desde un script en el <head>
   (para que no parpadee); acá solo se sincroniza el botón.
   ========================================================= */
const root = document.documentElement;

function updateThemeButton() {
    const isLight = root.classList.contains('light-mode');
    const icon = btnTheme.querySelector('i');
    icon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    btnTheme.setAttribute(
        'aria-label',
        translations[currentLang][isLight ? 'theme-to-dark' : 'theme-to-light']
    );
}

btnTheme.addEventListener('click', () => {
    // classList.toggle devuelve true si la clase quedó aplicada.
    const isLight = root.classList.toggle('light-mode');
    storage.set('theme', isLight ? 'light' : 'dark');
    updateThemeButton();
});

/* ============= ACTUALIZAR AÑO FOOTER ============================= */
document.getElementById('year').textContent = new Date().getFullYear();

// Inicializa la página (textos, botón de idioma y de tema).
applyLanguage(currentLang);

/* =========================================================
   CARRUSEL DE CAPTURAS EN HOVER
   ========================================================= */

// Si la persona pidió menos movimiento en su sistema, no rotamos.
const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.card-web').forEach((card) => {
    const imgs = card.querySelectorAll('.card-gallery img');

    // Cards con una sola captura (o con reduced-motion) quedan estáticas.
    if (imgs.length < 2 || prefersReducedMotion) return;

    let i = 0;
    let timer = null;

    const start = () => {
        if (timer) return; // evita duplicar el intervalo con hover + focus
        timer = setInterval(() => {
            imgs[i].classList.remove('active');
            i = (i + 1) % imgs.length;
            imgs[i].classList.add('active');
        }, 1000); // tiempo por captura (ms)
    };

    const stop = () => {
        clearInterval(timer);
        timer = null;
        imgs[i].classList.remove('active');
        i = 0;
        imgs[0].classList.add('active'); // vuelve siempre a la primera
    };

    card.addEventListener('mouseenter', start);
    card.addEventListener('mouseleave', () => {
        // Si la card sigue con foco de teclado, que siga rotando.
        if (document.activeElement !== card) stop();
    });
    card.addEventListener('focus', start);
    card.addEventListener('blur', stop);
});
