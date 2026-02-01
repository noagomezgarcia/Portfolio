const translations = {
    'es': {
        'nav_about': 'Sobre mí', 'nav_projects': 'Proyectos', 'nav_cv': 'CV',
        'hero_title': 'Hola, soy <span class="texto-gradiente">Noa</span>',
        'hero_subtitle': 'Desarrolladora de Aplicaciones Multiplataforma',
        'hero_desc': 'Especialista en unir el mundo de los Sistemas (SMX) con el Desarrollo de Software (DAM). Creo soluciones eficientes, escalables y bien estructuradas.',
        'btn_contact': 'Contactar', 'btn_projects': 'Ver Portfolio',
        'sect_about': 'Sobre mí', 'about_text': 'Con una base sólida en sistemas microinformáticos y redes, actualmente estoy cursando DAM para llevar mis habilidades al siguiente nivel.',
        'sect_projects': 'Proyectos Destacados', 'proj_1_title': 'Gestor de Incidencias', 'proj_1_desc': 'Sistema de tickets para departamentos de IT.', 'proj_2_title': 'Erasmus Blog', 'proj_2_desc': 'Web documental sobre la experiencia internacional.',
        'sect_certs': 'Certificados', 'cv_title': '¿Necesitas mi CV?', 'btn_download': 'Descargar CV',
        'li_date': 'Hace 1 semana', 'li_post_text': '¡Muy contenta de anunciar que he finalizado mis prácticas de Erasmus! 🇨🇿', 'li_read_more': 'Leer más',
        'contact_title': 'Contacto Rápido', 'footer_rights': 'Todos los derechos reservados.'
    },
    'en': {
        'nav_about': 'About Me', 'nav_projects': 'Projects', 'nav_cv': 'CV',
        'hero_title': 'Hi, I am <span class="texto-gradiente">Noa</span>',
        'hero_subtitle': 'Multi-platform Application Developer',
        'hero_desc': 'Specialist in bridging Systems (SMX) with Software Development (DAM). I build efficient and well-structured solutions.',
        'btn_contact': 'Contact', 'btn_projects': 'View Portfolio',
        'sect_about': 'About Me', 'about_text': 'With a solid foundation in systems and networks, I am currently studying DAM to advance my software skills.',
        'sect_projects': 'Featured Projects', 'proj_1_title': 'Issue Tracker', 'proj_1_desc': 'Ticketing system for IT departments.', 'proj_2_title': 'Erasmus Blog', 'proj_2_desc': 'Documentary web about my international experience.',
        'sect_certs': 'Certificates', 'cv_title': 'Need my CV?', 'btn_download': 'Download CV',
        'li_date': '1 week ago', 'li_post_text': 'Thrilled to announce that I have finished my Erasmus internship! 🇨🇿', 'li_read_more': 'Read more',
        'contact_title': 'Quick Contact', 'footer_rights': 'All rights reserved.'
    },
    'ca': {
        'nav_about': 'Sobre mi', 'nav_projects': 'Projectes', 'nav_cv': 'CV',
        'hero_title': 'Hola, soc la <span class="texto-gradiente">Noa</span>',
        'hero_subtitle': 'Desenvolupadora d\'Aplicacions Multiplataforma',
        'hero_desc': 'Especialista en unir el món de Sistemes (SMX) amb el Desenvolupament de Programari (DAM).',
        'btn_contact': 'Contactar', 'btn_projects': 'Veure Portfoli',
        'sect_about': 'Sobre mi', 'about_text': 'Amb una base sòlida en sistemes microinformàtics i xarxes, actualment estic cursant DAM.',
        'sect_projects': 'Projectes Destacats', 'proj_1_title': 'Gestor d\'Incidències', 'proj_1_desc': 'Sistema de tiquets per a departaments de IT.', 'proj_2_title': 'Erasmus Blog', 'proj_2_desc': 'Web documental sobre l\'experiència internacional.',
        'sect_certs': 'Certificats', 'cv_title': 'Busques el meu CV?', 'btn_download': 'Descarregar CV',
        'li_date': 'Fa 1 setmana', 'li_post_text': 'Molt contenta d\'anunciar que he finalitzat les pràctiques d\'Erasmus! 🇨🇿', 'li_read_more': 'Llegir més',
        'contact_title': 'Contacte Ràpid', 'footer_rights': 'Tots els drets reservats.'
    }
};

function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (translations[lang][key].includes('<')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    document.querySelectorAll('.boton-lang').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase() === lang);
    });

    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.setAttribute('href', `cv-${lang}.pdf`);
    }
}