import { hours, mapsUrl, navigation } from '../data/studio.mjs';

const brand = 'CCS-Detailing';
const logo = `<a class="brand" href="/" aria-label="${brand} — главная"><img src="/images/ccs-logo.png" width="278" height="277" alt="${brand} · CustomCar Service"></a>`;
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function navigationLinks(pathname) {
  return navigation.map(({ path, label }) => {
    const current = path === pathname ? ' aria-current="page"' : '';
    return `<li><a href="${escapeHtml(path)}"${current}>${rollingLabel(label)}</a></li>`;
  }).join('\n');
}

export function rollingLabel(label) {
  const text = escapeHtml(label);
  return `<span class="rolling-label"><span>${text}</span><span aria-hidden="true">${text}</span></span>`;
}

const telegramLink = 'href="https://t.me/devbymax" target="_blank" rel="noopener noreferrer"';
const creditArrow = `<svg class="credit-arrow" aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
  <path d="M3 13 13 3M4 3h9v9"/>
</svg>`;

export function developerCredit() {
  return `<a class="developer-credit" ${telegramLink}>
    <svg aria-hidden="true" width="32" height="20" viewBox="0 0 32 20" fill="currentColor">
      <path opacity=".5" d="M0 18 7 2h2L2 18z"/>
      <path d="M4 18 11 2h4l2 9L26 2h5l-7 16h-5l3.7-8.5-7.5 7.3h-1.6l-1.5-7.3L8.4 18z"/>
    </svg>
    <span><span class="credit-label">Сайт</span>@devbymax</span>
    ${creditArrow}
    <span class="visually-hidden"> в Telegram (откроется в новой вкладке)</span>
  </a>`;
}

function developerBadge() {
  return `<a class="developer-credit developer-badge" ${telegramLink}
    lang="ru" aria-label="Разработка сайта — @devbymax в Telegram (откроется в новой вкладке)">
    <svg aria-hidden="true" width="21" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m6 5-5 5 5 5M15 2 9 18m9-13 5 5-5 5"/>
    </svg>
    <span class="badge-prefix" aria-hidden="true">
      <span>от</span>
      <span class="badge-expanded">Разработка сайта ·</span>
    </span>
    @devbymax ${creditArrow}
  </a>`;
}

function studioIntro() {
  const lights = `<path class="running-light" pathLength="1" d="M152 124L89 118Q79 117 71 104L108 110"/>
        <path class="projector" d="M121 113L139 117"/>`;
  return `<div class="studio-intro" hidden aria-hidden="true">
    <svg viewBox="0 0 480 180" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="bodywork" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#c4e0ff"/>
          <stop offset=".46" stop-color="#5287bf"/>
          <stop offset="1" stop-color="#5287bf" stop-opacity="0"/>
        </linearGradient>
        <g id="coupe-half">
          <path stroke="url(#bodywork)" stroke-width="1.7" d="M240 23Q181 23 157 28C143 31 123 50 103 72L73 80Q49 87 49 136"/>
          <path stroke="#94c8ff" opacity=".42" d="M240 65Q175 64 108 73M93 74L83 65Q60 61 60 69L64 74L84 77M110 82L170 101Q178 104 182 114"/>
          <path stroke="#94c8ff" opacity=".32" d="M62 97Q101 101 144 114L155 127L87 122Q72 120 62 97M240 111H204Q192 111 186 121L169 146"/>
        </g>
      </defs>
      <use href="#coupe-half"/>
      <use href="#coupe-half" transform="translate(480 0) scale(-1 1)"/>
      <g>${lights}</g>
      <g transform="translate(480 0) scale(-1 1)">${lights}</g>
    </svg>
  </div>
  <script>
    // Cover the first paint, but always uncover it even if the modules fail.
    if (!location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
      const intro = document.currentScript.previousElementSibling;
      intro.hidden = false;
      function dismissIntro(event) {
        if (event.target === intro) intro.remove();
      }
      intro.addEventListener('animationend', dismissIntro);
      intro.addEventListener('animationcancel', dismissIntro);
    }
  </script>`;
}

export function layout({ pathname, type = 'standard', title, description, content }) {
  const documentTitle = pathname === '/' ? title : `${title} | ${brand}`;
  const contactCurrent = pathname === '/contact' ? ' aria-current="page"' : '';
  const hasBooking = type === 'home' || type === 'contact';
  const links = navigationLinks(pathname);

  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${hasBooking ? `<meta http-equiv="Content-Security-Policy" content="form-action 'none'">` : ''}
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(documentTitle)}</title>
  <link rel="icon" href="/images/ccs-logo.png" type="image/png">
  ${type === 'home' ? '<link rel="preload" href="/fonts/oswald-cyrillic.woff2" as="font" type="font/woff2" crossorigin>' : ''}
  <link rel="stylesheet" href="/css/site.css">
  <script type="module" src="/js/effects.js"></script>
  <script type="module" src="/js/interactions.js"></script>
</head>
<body class="page-${type}">
  ${type === 'home' ? studioIntro() : ''}
  <a class="skip-link" href="#main-content">Перейти к содержанию</a>
  <header class="site-header">
    <div class="shell header-layout">
      ${logo}
      <nav class="desktop-nav" aria-label="Основное меню">
        <ul class="nav-links">${links}</ul>
      </nav>
      <div class="header-actions">
        <a class="button button-small" href="/contact"${contactCurrent}>${rollingLabel('Контакты')}</a>
        <details class="mobile-menu">
          <summary>Меню</summary>
          <nav aria-label="Основное меню">
            <ul class="nav-links">${links}</ul>
          </nav>
        </details>
      </div>
    </div>
  </header>
  <main id="main-content" tabindex="-1">${content}</main>
  <footer class="site-footer">
    <div class="shell footer-layout">
      <div>
        ${logo}
        <p><a href="${mapsUrl}" rel="noreferrer">Краснодар, ул. 1 Мая, 210 · этаж 0</a></p>
        <p>${hours}</p>
        <p><a href="tel:+79180904289">+7 (918) 090-42-89</a></p>
        <p class="demo-caption">Демоверсия · Иллюстрации автомобилей созданы с помощью ИИ.</p>
        <a class="developer-credit" lang="ru" ${telegramLink}>
          <span>Разработка сайта — <strong>@devbymax</strong></span> ${creditArrow}
          <span class="visually-hidden"> в Telegram (откроется в новой вкладке)</span>
        </a>
      </div>
      <nav aria-label="Меню в подвале">
        <ul class="nav-links">${links}</ul>
      </nav>
      <a class="button button-small" href="/contact"${contactCurrent}>${rollingLabel('Контакты')}</a>
    </div>
  </footer>
  ${developerBadge()}
</body>
</html>
`;
}
