import { priceLabel, servicePath, services } from '../data/services.mjs';
import { directions, heroServices, hours, mapsUrl, materials, projects, questions } from '../data/studio.mjs';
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

function cardSection(id, title, cards, columns, imageGroup = '', note = '') {
  const slide = id === 'crew' || id === 'products';
  const items = cards.map(({ title, description, image }, index) => {
    const content = `
    ${imageGroup ? `<img class="card-image" src="/images/${image || `${imageGroup}-${index + 1}`}.webp" alt="" loading="lazy">` : ''}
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
    ${note ? `<p class="section-note">${note}</p>` : ''}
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
        <p class="meta">Ориентир · ${priceLabel(service)}</p>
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

function pricingSection(featured = false) {
  const items = featured ? services.slice(0, 3) : services;
  const cards = items.map(service => `<li class="card package-card" data-reveal>
    <div class="card-copy">
      <h3>${escapeHtml(service.name)}</h3>
      <p class="price">${priceLabel(service)}</p>
      <p>${escapeHtml(service.summary)}</p>
    </div>
    <a class="button button-outline" href="/contact?service=${service.slug}#booking">Рассчитать стоимость<span class="visually-hidden"> — ${escapeHtml(service.name)}</span></a>
  </li>`).join('\n');
  return `<section class="shell section" aria-labelledby="prices">
    <h2 id="prices">${featured ? 'Варианты оклейки' : 'Прайс на услуги'}</h2>
    <p class="section-note">Цены из <a href="${mapsUrl}prices/" rel="noreferrer">прайса студии на Яндекс Картах</a> даны для ориентира. Уточните стоимость для вашей машины перед записью.</p>
    <ul class="grid ${featured ? 'grid-three' : 'grid-two'}">${cards}</ul>
    ${featured ? '<a class="more-link" href="/pricing">Цены на все услуги</a>' : ''}
  </section>`;
}

function projectSection() {
  return cardSection('crew', 'Работы студии', projects, 'grid-four', 'project',
    'Изображения автомобилей созданы с помощью ИИ. Фотографии работ смотрите в <a href="https://t.me/ccsdetailing" rel="noreferrer">канале студии</a>.');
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
    <h2 id="faq">Частые вопросы</h2>
    <ul class="grid grid-two faq-list">${items}</ul>
  </section>`;
}

function heroPicture(stage, layered = false) {
  return `<picture class="wash-picture${layered ? ' wash-layer' : ''}">
    <source media="(max-width: 809px) and (orientation: portrait)" srcset="/images/hero-${stage.image}-phone.webp">
    <img src="/images/hero-${stage.image}.webp" alt="" fetchpriority="${layered ? 'low' : 'high'}">
  </picture>`;
}

function serviceHero() {
  const stages = heroServices.map(({ name, description, title }, index) =>
    `<li data-title="${escapeHtml(title)}" data-description="${escapeHtml(description)}"${index === 0 ? ' aria-current="step"' : ''}><span>0${index + 1}</span> ${escapeHtml(name)}</li>`).join('\n');
  return `<section class="wash-track" aria-labelledby="wash-title">
    <div class="wash-hero">
      <div class="wash-scenes" aria-hidden="true">
        ${heroPicture(heroServices[0])}
        <template class="wash-frames">${heroServices.slice(1).map(stage => heroPicture(stage, true)).join('\n')}</template>
        <span class="wash-edge"></span>
        <span class="wash-marker"></span>
      </div>
      <div class="shell wash-content">
        <div class="wash-tools">
          ${developerCredit()}
          <button class="motion-toggle" type="button" hidden>Включить эффекты</button>
        </div>
        <div class="wash-copy">
          <h1 id="wash-title">CCS-Detailing · Краснодар</h1>
          <p class="wash-headline">${escapeHtml(heroServices[0].title)}</p>
          <p class="wash-description">${escapeHtml(heroServices[0].description)}</p>
          <div class="actions">
            <a class="button" href="#booking">${rollingLabel('Рассчитать стоимость')} <span aria-hidden="true">↗</span></a>
            <span class="wash-scroll-hint" hidden>Листайте вниз <span aria-hidden="true">↓</span></span>
          </div>
        </div>
        <ol class="wash-stages" aria-label="Направления детейлинга">${stages}</ol>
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
        <ul class="service-strip" aria-label="Услуги студии">${links()}</ul>
        <ul class="service-strip ticker-repeat" aria-hidden="true">${links(true)}</ul>
      </div>
    </div>
    <button class="ticker-toggle button button-small button-outline" type="button" aria-label="Остановить строку услуг" hidden>Пауза</button>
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
      <p class="meta">Ориентир · ${priceLabel(service)}</p>
      <h3>${escapeHtml(service.name)}</h3>
      <p>${escapeHtml(service.summary)}</p>
      <div class="actions">
        <a class="button" href="/contact?service=${service.slug}#booking">${rollingLabel('Рассчитать стоимость')}<span class="visually-hidden"> — ${escapeHtml(service.name)}</span></a>
        <a class="panel-details" href="${escapeHtml(servicePath(service))}">Подробнее<span class="visually-hidden"> — ${escapeHtml(service.name)}</span></a>
      </div>
    </div>
  </li>`).join('\n');
  return studioScene('menu', `<section class="shell section" aria-labelledby="service-menu">
    ${wordHeading('service-menu', 'Услуги студии')}
    <ul class="grid service-stack">${cards}</ul>
  </section>`);
}

const home = {
  pathname: '/',
  type: 'home',
  title: 'CCS-Detailing — оклейка и детейлинг в Краснодаре',
  description: 'Защита кузова полиуретановой плёнкой, тонировка, шумоизоляция и уход за автомобилем в Краснодаре на ул. 1 Мая, 210.',
  content: `
    ${serviceHero()}
    <section class="shell section statement" aria-labelledby="studio" data-reveal>
      <h2 id="studio">Детейлинг в Краснодаре</h2>
      <div>
        <p>В CCS-Detailing можно защитить краску нового автомобиля, вернуть блеск кузову после нескольких сезонов или сделать салон тише.</p>
        <a href="/about">О студии</a>
      </div>
    </section>
    ${serviceTicker()}
    ${studioScene('bays', cardSection('studio-bays', 'С чего начать', directions, 'grid-three'))}
    ${pricingSection(true)}
    ${serviceStack()}
    ${projectSection()}
    ${cardSection('products', 'С чем работаем', materials, 'grid-four', 'product')}
    ${appointmentSection()}`,
};

const serviceIndex = {
  pathname: '/services',
  title: 'Услуги',
  description: 'Оклейка полиуретаном, тонировка стёкол, шумоизоляция, полировка, керамика и покраска дисков.',
  content: `
    ${introduction('Услуги студии', 'Выберите задачу, чтобы узнать ориентировочную цену и подготовиться к разговору с мастером.')}
    <div class="catalog-surface">
      ${serviceSection('available-services', 'Все услуги', services)}
    </div>
    ${callout('help-choosing', 'Сравнить цены', 'Посмотрите стоимость работ и ответы на вопросы о визите в студию.',
      '<a class="button button-outline" href="/pricing">Смотреть цены</a><a class="button" href="/contact">Контакты</a>')}`,
};

const pricing = {
  pathname: '/pricing',
  title: 'Цены на детейлинг',
  description: 'Ориентировочная стоимость восьми услуг CCS-Detailing и ответы на частые вопросы.',
  content: `
    ${introduction('Цены на детейлинг', 'Для точного расчёта сообщите модель автомобиля, желаемый результат и детали, которые нужно обработать.')}
    <div class="catalog-surface">
      ${pricingSection()}
      ${faqSection()}
    </div>`,
};

const about = {
  pathname: '/about',
  type: 'about',
  title: 'О студии',
  description: 'Студия CCS-Detailing в Краснодаре. Направления работы, примеры проектов и адрес.',
  content: `
    ${introduction('О студии CCS-Detailing', 'Работаем в Краснодаре на улице 1 Мая, 210. В одном месте можно оклеить кузов, затонировать стёкла и сделать шумоизоляцию.')}
    <div class="shell studio-photo" data-reveal>
      <img src="/images/studio.webp" alt="Иллюстрация синего купе под светом ламп в боксе" fetchpriority="high">
    </div>
    <section class="shell section statement" aria-labelledby="approach" data-reveal>
      <h2 id="approach">Одна машина, несколько задач</h2>
      <p>Владелец BMW X3 выбрал матовую плёнку для кузова. Заодно мы защитили глянцевые детали в салоне и затонировали задние стёкла.</p>
    </section>
    <dl class="shell studio-stats" data-reveal>
      <div><dt>Услуг в каталоге</dt><dd>${services.length}</dd></div>
      <div><dt><a href="${mapsUrl}" rel="noreferrer">Рейтинг на Яндекс Картах</a> по 45 оценкам</dt><dd>5,0</dd></div>
      <div><dt><a href="${mapsUrl}reviews/" rel="noreferrer">Отзывы клиентов</a> на 13.12.2026</dt><dd>41</dd></div>
      <div><dt>Награда Яндекса «Хорошее место»</dt><dd>2026</dd></div>
    </dl>
    ${cardSection('principles', 'Что можно сделать', directions, 'grid-three')}
    ${callout('about-crew', 'Как нас найти', 'Краснодар, ул. 1 Мая, 210. Спуститесь на нулевой этаж подземного паркинга. Перед поездкой согласуйте время визита.',
      '<a class="button button-outline" href="/projects">Наши работы</a><a class="button" href="/contact">Контакты</a>')}`,
};

const portfolio = {
  pathname: '/projects',
  type: 'projects',
  title: 'Работы студии',
  description: 'Проекты CCS-Detailing на BMW X3, Toyota Camry, GAC GS8 и Rolls-Royce Cullinan.',
  content: `
    ${introduction('Наши проекты', 'От защиты передней части автомобиля до шумоизоляции салона. Посмотрите, какие задачи мы решали для разных машин.')}
    <div class="catalog-surface">
      ${projectSection()}
      ${cardSection('planning', 'Что указать для расчёта', [
        { title: 'Автомобиль', description: 'Марку, модель и год выпуска. Если на кузове уже есть плёнка, упомяните об этом.' },
        { title: 'Задача', description: 'Какие детали нужно защитить, что хотите изменить во внешнем виде или в салоне.' },
        { title: 'Пожелания', description: 'Пример желаемого цвета, вид покрытия или удобные даты для визита.' },
      ], 'grid-three')}
    </div>
    ${callout('next-project', 'Ваш автомобиль', 'Выберите услуги для своей машины.', '<a class="button" href="/contact#booking">Рассчитать стоимость</a>')}`,
};

const contact = {
  pathname: '/contact',
  type: 'contact',
  title: 'Контакты и расчёт',
  description: 'CCS-Detailing, Краснодар, ул. 1 Мая, 210, подземный паркинг, этаж 0. Телефон и контакты студии.',
  content: `
    ${introduction('Контакты', `Краснодар, ул. 1 Мая, 210. Подземный паркинг, этаж 0. ${hours}. Принимаем по предварительной записи.`,
      '<div class="actions"><a class="button" href="tel:+79180904289">+7 (918) 090-42-89</a><a class="button button-outline" href="https://t.me/CCS_Detailing" rel="noreferrer">Написать в Telegram</a></div>')}
    ${appointmentSection()}`,
};

function servicePage(service) {
  const related = services.filter((item) => item !== service).slice(0, 3);
  const steps = service.details.map((step) => `<li class="card" data-reveal><p>${escapeHtml(step)}</p></li>`).join('\n');

  return {
    pathname: servicePath(service),
    type: 'service',
    title: service.name,
    description: service.summary,
    content: `
      ${introduction(service.name, service.summary, `
        <p class="meta service-time">Ориентировочно ${priceLabel(service)}</p>
        <div class="actions">
          <a class="button" href="/contact?service=${service.slug}#booking">Рассчитать стоимость</a>
          <a class="button button-outline" href="/pricing">Все цены</a>
        </div>`)}
      <div class="shell detail-photo">${serviceImage(service, 'eager', service.imageDescription)}</div>
      <section class="shell section" aria-labelledby="service-details">
        <h2 id="service-details">Что обсудить с мастером</h2>
        <ol class="grid grid-three service-steps">${steps}</ol>
        <div class="actions"><a class="button" href="/contact?service=${service.slug}#booking">Перейти к расчёту</a><a href="/services">Все услуги</a></div>
      </section>
      ${serviceSection('more-services', 'Другие услуги', related, 'grid-three')}`,
  };
}

export const pages = [home, serviceIndex, pricing, about, portfolio, contact, ...services.map(servicePage)];

export const notFound = {
  title: 'Страница не найдена',
  description: 'Проверьте адрес страницы или вернитесь на главную.',
  content: introduction('Страница не найдена', 'Проверьте адрес страницы или выберите раздел в меню.',
    '<div class="actions"><a class="button" href="/">На главную</a></div>'),
};
