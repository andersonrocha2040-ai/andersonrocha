'use strict';
/* Configuração dos contactos e repositórios públicos. */
const CONFIG = {
  email: 'andersonrocha2040@gmail.com',
  githubUser: 'andersonrocha2040-ai',
  linkedinUrl: 'https://www.linkedin.com/in/anderson-mateus-48337a450',
  credlyUrl: 'https://www.credly.com/users/anderson-mateus.ac5faa60',
  repos: {
    'rh-management': '',
    'loja-horizonte': '',
    'sodecia-tv': 'sodecia-corporate-tv',
    'sodecia-access': 'SODECIA-ACCESS',
    'sodecia-ops': '',
    'wms-pro': '',
    'exercicios-sql': ''
  }
};

(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  $('#year').textContent = new Date().getFullYear();

  const btn = $('.menu-btn'), nav = $('#nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  let any = false;
  const safe = (u) => /^https:\/\//i.test(u);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email)) {
    const a = $('#lnk-email'); a.href = 'mailto:' + CONFIG.email; a.hidden = false; any = true;
  }
  if (/^[A-Za-z0-9-]{1,39}$/.test(CONFIG.githubUser)) {
    const a = $('#lnk-github'); a.href = 'https://github.com/' + CONFIG.githubUser; a.hidden = false; any = true;
  }
  if (safe(CONFIG.linkedinUrl)) {
    const a = $('#lnk-linkedin'); a.href = CONFIG.linkedinUrl; a.hidden = false; any = true;
  }
  if (safe(CONFIG.credlyUrl)) {
    const a = $('#lnk-credly'); a.href = CONFIG.credlyUrl; a.hidden = false; any = true;
  }
  if (any) $('#contact-note').hidden = true;

  document.querySelectorAll('.project').forEach((card) => {
    const repo = CONFIG.repos[card.dataset.repo];
    if (repo && /^[A-Za-z0-9._-]{1,100}$/.test(repo)) {
      const a = document.createElement('a');
      a.href = 'https://github.com/' + CONFIG.githubUser + '/' + repo;
      a.rel = 'noopener noreferrer'; a.textContent = 'Ver código no GitHub →';
      card.querySelector('.link-row').append(a);
    }
  });
})();