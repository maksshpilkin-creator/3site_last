import { navigation } from '../data/studio.mjs';

const brand = 'Detailing Car Studio';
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

export function layout({ pathname, type = 'standard', title, description, content }) {
  const documentTitle = pathname === '/' ? brand : `${title} | ${brand}`;
  const contactCurrent = pathname === '/contact' ? ' aria-current="page"' : '';
  const hasBooking = type === 'home' || type === 'contact';
  const links = navigationLinks(pathname);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${hasBooking ? `<meta http-equiv="Content-Security-Policy" content="form-action 'none'">` : ''}
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(documentTitle)}</title>
  <link rel="icon" href="/images/studio-icon.png" type="image/png" sizes="48x48">
  <link rel="stylesheet" href="/css/site.css">
  <script type="module" src="/js/effects.js"></script>
  <script type="module" src="/js/interactions.js"></script>
</head>
<body class="page-${type}">
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="/">${brand}</a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <ul class="nav-links">${links}</ul>
      </nav>
      <div class="header-actions">
        <a class="button button-small" href="/contact"${contactCurrent}>${rollingLabel('Appointments')}</a>
        <details class="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Main navigation">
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
        <a class="brand" href="/">${brand}</a>
        <p>Paint, cabin and exterior care.</p>
      </div>
      <nav aria-label="Footer navigation">
        <ul class="nav-links">${links}</ul>
      </nav>
      <a class="button button-small" href="/contact"${contactCurrent}>${rollingLabel('Appointments')}</a>
    </div>
  </footer>
</body>
</html>
`;
}
