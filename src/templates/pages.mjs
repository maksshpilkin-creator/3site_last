import { servicePath, services } from '../data/services.mjs';
import { bays, packages, products, questions, team, washStages } from '../data/studio.mjs';
import { developerCredit, escapeHtml, rollingLabel } from './layout.mjs';
import { appointmentSection } from './booking.mjs';

function introduction(title, summary, actions = '') {
  return `<header class="shell page-intro">
    <h1>${escapeHtml(title)}</h1>
    <div class="intro-copy">
      <p>${escapeHtml(summary)}</p>
      ${actions}
    </div>
  </header>`;
}

function wordHeading(id, title) {
  const words = title.split(' ').map((word) => `<span>${escapeHtml(word)}</span>`).join(' ');
  return `<h2 id="${id}" class="word-reveal">${words}</h2>`;
}

function cardSection(id, title, cards, columns, imageGroup = '') {
  const slide = id === 'crew' || id === 'products';
  const items = cards.map(({ title, description }, index) => {
    const content = `
    ${imageGroup ? `<img class="card-image" src="/images/${imageGroup}-${index + 1}.webp" alt="" loading="lazy">` : ''}
    <div class="card-copy">
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
    </div>`;
    return slide
      ? `<li data-slide><div class="card">${content}</div></li>`
      : `<li class="card" data-reveal>${content}</li>`;
  }).join('\n');
  return `<section class="shell section" aria-labelledby="${id}">
    ${slide ? wordHeading(id, title) : `<h2 id="${id}">${escapeHtml(title)}</h2>`}
    <ul class="grid ${columns}${imageGroup ? ` grid-${imageGroup}` : ''}">${items}</ul>
  </section>`;
}

function serviceImage(service, loading, alt = '') {
  return `<img class="card-image" src="/images/${escapeHtml(service.slug)}.webp" alt="${escapeHtml(alt)}" loading="${loading}">`;
}

function serviceSection(id, title, items, layout = 'grid-two') {
  const cards = items.map((service, index) => `<li class="card service-card" data-reveal>
    <a class="service-link" href="${escapeHtml(servicePath(service))}">
      ${serviceImage(service, id === 'available-services' && index < 2 ? 'eager' : 'lazy')}
      <div class="card-copy">
        <p class="meta">${escapeHtml(service.duration)}</p>
        <h3>${escapeHtml(service.name)}</h3>
        <p>${escapeHtml(service.summary)}</p>
        <span class="service-arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  </li>`).join('\n');
  return `<section class="shell section" aria-labelledby="${id}">
    <h2 id="${id}">${escapeHtml(title)}</h2>
    <ul class="grid ${layout}">${cards}</ul>
  </section>`;
}

function packageSection() {
  const cards = packages.map(({ name, price, summary, includes }) => `<li class="card package-card" data-reveal>
    <div class="card-copy">
      <h3>${escapeHtml(name)}</h3>
      <p class="price">${escapeHtml(price)}</p>
      <p>${escapeHtml(summary)}</p>
      <ul class="package-features">${includes.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
    </div>
    <a class="button button-outline" href="/contact">Book ${escapeHtml(name)}</a>
  </li>`).join('\n');
  return `<section class="shell section" aria-labelledby="packages">
    <h2 id="packages">Detailing packages</h2>
    <ul class="grid grid-three">${cards}</ul>
  </section>`;
}

function callout(id, title, description, links) {
  return `<section class="shell callout" aria-labelledby="${id}">
    <div>
      <h2 id="${id}">${escapeHtml(title)}</h2>
      <p>${escapeHtml(description)}</p>
    </div>
    <div class="actions">${links}</div>
  </section>`;
}

function faqSection() {
  const items = questions.map(({ title, description }) => `<li class="card">
    <details class="faq-item" open>
      <summary>${escapeHtml(title)}</summary>
      <p data-reveal>${escapeHtml(description)}</p>
    </details>
  </li>`).join('\n');
  return `<section class="shell section" aria-labelledby="faq">
    <h2 id="faq">Frequently asked questions</h2>
    <ul class="grid grid-two faq-list">${items}</ul>
  </section>`;
}

function washPicture(stage, layered = false) {
  return `<picture class="wash-picture${layered ? ' wash-layer' : ''}">
    <source media="(max-width: 809px)" srcset="/images/wash-${stage.image}-phone.webp">
    <img src="/images/wash-${stage.image}.webp" alt="" fetchpriority="${layered ? 'low' : 'high'}">
  </picture>`;
}

function washHero() {
  const stages = washStages.map(({ name, description, title }, index) =>
    `<li data-title="${escapeHtml(title)}" data-description="${escapeHtml(description)}"${index === 0 ? ' aria-current="step"' : ''}><span>0${index + 1}</span> ${escapeHtml(name)}</li>`).join('\n');
  return `<section class="wash-track" aria-labelledby="wash-title">
    <div class="wash-hero">
      <div class="wash-scenes" aria-hidden="true">
        ${washPicture(washStages[0])}
        <template class="wash-frames">${washStages.slice(1).map(stage => washPicture(stage, true)).join('\n')}</template>
        <span class="wash-edge"></span>
        <span class="wash-marker"></span>
      </div>
      <div class="shell wash-content">
        <div class="wash-tools">
          ${developerCredit()}
          <button class="motion-toggle" type="button" hidden>Enable animations</button>
        </div>
        <div class="wash-copy">
          <h1 id="wash-title">Detailing Car Studio</h1>
          <p class="wash-headline">${escapeHtml(washStages[0].title)}</p>
          <p class="wash-description">${escapeHtml(washStages[0].description)}</p>
          <div class="actions">
            <a class="button" href="/services">${rollingLabel('Explore services')} <span aria-hidden="true">↗</span></a>
            <span class="wash-scroll-hint" hidden>Scroll to wash <span aria-hidden="true">↓</span></span>
          </div>
        </div>
        <ol class="wash-stages" aria-label="Wash stages">${stages}</ol>
      </div>
    </div>
  </section>`;
}

function serviceTicker() {
  const links = (repeated = false) => services.map((service) =>
    `<li><a href="${escapeHtml(servicePath(service))}"${repeated ? ' tabindex="-1"' : ''}>${escapeHtml(service.name)}</a></li>`).join('\n');
  return `<div class="service-ticker">
    <div class="ticker-window">
      <div class="ticker-track">
        <ul class="service-strip" aria-label="Studio services">${links()}</ul>
        <ul class="service-strip ticker-repeat" aria-hidden="true">${links(true)}</ul>
      </div>
    </div>
    <button class="ticker-toggle button button-small button-outline" type="button" aria-label="Pause service ticker" hidden>Pause</button>
  </div>`;
}

function studioScene(light, content) {
  return `<div class="studio-scene studio-scene-${light}">
    <div class="studio-light-rig" aria-hidden="true"><div class="studio-light"></div></div>
    ${content}
  </div>`;
}

function serviceStack() {
  const cards = services.map((service) => `<li class="card service-panel">
    ${serviceImage(service, 'lazy')}
    <div class="card-copy">
      <p class="meta">${escapeHtml(service.duration)}</p>
      <h3>${escapeHtml(service.name)}</h3>
      <p>${escapeHtml(service.summary)}</p>
      <div class="actions">
        <a class="button" href="/contact">${rollingLabel('Schedule this service')}<span class="visually-hidden"> for ${escapeHtml(service.name)}</span></a>
        <a class="panel-details" href="${escapeHtml(servicePath(service))}">Service details<span class="visually-hidden"> for ${escapeHtml(service.name)}</span></a>
      </div>
    </div>
  </li>`).join('\n');
  return studioScene('menu', `<section class="shell section" aria-labelledby="service-menu">
    ${wordHeading('service-menu', 'Service menu')}
    <ul class="grid service-stack">${cards}</ul>
  </section>`);
}

const home = {
  pathname: '/',
  type: 'home',
  title: 'Detailing Car Studio',
  description: 'Explore hand washing, interior detailing, paint correction and ceramic protection.',
  content: `
    ${washHero()}
    <section class="shell section statement" aria-labelledby="studio" data-reveal>
      <h2 id="studio">Care for every surface</h2>
      <div>
        <p>Start with the condition of the car and choose the work it needs, from a maintenance wash to a full paint correction.</p>
        <a href="/about">About the studio</a>
      </div>
    </section>
    ${serviceTicker()}
    ${studioScene('bays', cardSection('studio-bays', 'Studio bays', bays, 'grid-three'))}
    ${packageSection()}
    ${serviceStack()}
    ${cardSection('crew', 'Meet the crew', team, 'grid-four', 'crew')}
    ${cardSection('products', 'Products we use', products, 'grid-four', 'product')}
    ${appointmentSection()}`,
};

const serviceIndex = {
  pathname: '/services',
  title: 'Services',
  description: 'Browse eight individual car detailing services, from a hand wash to engine bay cleaning.',
  content: `
    ${introduction('Detailing services', 'Find the right treatment for the exterior, cabin, wheels or engine bay.')}
    <div class="catalog-surface">
      ${serviceSection('available-services', 'Available services', services)}
    </div>
    ${callout('help-choosing', 'Help choosing', 'Compare the packages to see which treatments fit the work you have in mind.',
      '<a class="button button-outline" href="/pricing">See pricing</a><a class="button" href="/contact">Appointments</a>')}`,
};

const pricing = {
  pathname: '/pricing',
  title: 'Pricing',
  description: 'Compare the Rinse, Restore and Showroom demo packages.',
  content: `
    ${introduction('Pricing', 'Compare three demo packages for routine care, deeper cleaning and finish work.')}
    <div class="catalog-surface">
      ${packageSection()}
      ${faqSection()}
    </div>`,
};

const about = {
  pathname: '/about',
  type: 'about',
  title: 'About',
  description: 'Learn how the studio approaches exterior protection, correction and interior care.',
  content: `
    ${introduction('About the studio', 'Dedicated bays for washing, interior care, paint correction and protection.')}
    <div class="shell studio-photo" data-reveal>
      <img src="/images/studio.webp" alt="A blue coupe under the inspection lights of a detailing bay" fetchpriority="high">
    </div>
    <section class="shell section statement" aria-labelledby="approach" data-reveal>
      <h2 id="approach">Our approach</h2>
      <p>Inspect the finish first, agree on the scope and match each treatment to the surface.</p>
    </section>
    <dl class="shell studio-stats" data-reveal>
      <div><dt>Studio bays</dt><dd>${bays.length}</dd></div>
      <div><dt>Services</dt><dd>${services.length}</dd></div>
      <div><dt>Specialists</dt><dd>${team.length}</dd></div>
      <div><dt>Packages</dt><dd>${packages.length}</dd></div>
    </dl>
    ${cardSection('principles', 'Studio principles', [
      { title: 'Inspect first', description: 'Check the condition of each surface before treatment.' },
      { title: 'Work in order', description: 'Clean and prepare surfaces before polishing or adding protection.' },
      { title: 'Explain the work', description: 'Share the scope of the treatment and the care it needs afterwards.' },
    ], 'grid-three')}
    ${callout('about-crew', 'The people behind the work', 'Meet the specialists who handle washing, interiors, correction and protection.',
      '<a class="button button-outline" href="/team">Meet the crew</a><a class="button" href="/contact">Appointments</a>')}`,
};

const crew = {
  pathname: '/team',
  title: 'Team',
  description: 'Meet the demo studio crew and see the work each person focuses on.',
  content: `
    ${introduction('Meet the team', 'The studio crew covers exterior cleaning, interiors, correction and protection.')}
    <div class="catalog-surface">
      ${cardSection('studio-crew', 'Studio crew', team, 'grid-four', 'crew')}
      ${cardSection('careers', 'Working at the studio', [
        { title: 'Learn across bays', description: 'Follow a treatment from initial wash to the final finish.' },
        { title: 'Work with a specialist', description: 'Get guidance on tools, materials and surface preparation.' },
        { title: 'Inspect every finish', description: 'Use inspection lights to check the work before handover.' },
      ], 'grid-three')}
    </div>`,
};

const contact = {
  pathname: '/contact',
  type: 'contact',
  title: 'Appointments',
  description: 'Try the three-step appointment demo for Detailing Car Studio.',
  content: `
    ${introduction('Appointments', 'Choose your detailing services, date and time in the booking demo.')}
    ${appointmentSection()}`,
};

function servicePage(service) {
  const related = services.filter((item) => item !== service).slice(0, 3);
  const steps = service.includes.map((step) => `<li class="card" data-reveal><p>${escapeHtml(step)}</p></li>`).join('\n');

  return {
    pathname: servicePath(service),
    title: service.name,
    description: service.summary,
    content: `
      ${introduction(service.name, service.summary, `
        <p class="meta service-time">Estimated time: ${escapeHtml(service.duration)}</p>
        <div class="actions">
          <a class="button" href="/contact">Book this service</a>
          <a class="button button-outline" href="/pricing">See pricing</a>
        </div>`)}
      <div class="shell detail-photo" data-reveal>${serviceImage(service, 'eager', service.imageDescription)}</div>
      <section class="shell section" aria-labelledby="service-details">
        <h2 id="service-details">What is included</h2>
        <ol class="grid grid-three service-steps">${steps}</ol>
        <div><a href="/services">All services</a></div>
      </section>
      ${serviceSection('more-services', 'More services', related, 'grid-three')}`,
  };
}

export const pages = [home, serviceIndex, pricing, about, crew, contact, ...services.map(servicePage)];

export const notFound = {
  title: 'Page not found',
  description: 'The requested page could not be found.',
  content: introduction('Page not found', 'Check the address or choose a page from the menu.',
    '<div class="actions"><a class="button" href="/">Back to home</a></div>'),
};
