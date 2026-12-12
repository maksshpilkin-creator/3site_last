const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');
const motionToggle = document.querySelector('.motion-toggle');
const motionKey = 'studio-motion';
let motionEnabled = !reducedMotion.matches;
let headerHeight = 0;

try {
  const saved = localStorage.getItem(motionKey);
  if (saved === 'full' || saved === 'reduced') motionEnabled = saved === 'full';
} catch {
  // The switch also works with site storage disabled.
}

function applyMotion() {
  document.documentElement.classList.toggle('full-motion', motionEnabled);
  if (motionToggle) {
    motionToggle.textContent = motionEnabled ? 'Reduce motion' : 'Enable animations';
    motionToggle.hidden = false;
  }
  syncTicker?.();
  if (!motionEnabled) {
    for (const animation of document.getAnimations()) {
      if (animation.id === 'section-reveal' || animation.id === 'wash-title') animation.cancel();
    }
  }
}

function setMotion(enabled) {
  motionEnabled = enabled;
  try {
    if (enabled === !reducedMotion.matches) localStorage.removeItem(motionKey);
    else localStorage.setItem(motionKey, enabled ? 'full' : 'reduced');
  } catch {
    // Keep the choice for this page when storage is unavailable.
  }
  applyMotion();
}

function updateHeaderHeight() {
  headerHeight = header.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
}

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);

const clamp = (value) => Math.min(1, Math.max(0, value));

function setupWash(track) {
  const hero = track.querySelector('.wash-hero');
  const template = track.querySelector('.wash-frames');
  const scenes = track.querySelector('.wash-scenes');
  const edge = track.querySelector('.wash-edge');
  const marker = track.querySelector('.wash-marker');
  const headline = track.querySelector('.wash-headline');
  const description = track.querySelector('.wash-description');
  const hint = track.querySelector('.wash-scroll-hint');
  const stages = [...track.querySelectorAll('.wash-stages li')];
  const roomForWash = matchMedia('(min-height: 30rem)');
  const ranges = [[0, .36], [.38, .67], [.68, .97]];
  let pictures = [];
  let activeStage = 0;
  let markerStage = 0;
  let animationFrame = 0;
  let titleAnimation;

  function showStage(stage, animate = true) {
    if (stage === activeStage) return;
    stages[activeStage].removeAttribute('aria-current');
    stages[stage].setAttribute('aria-current', 'step');
    headline.textContent = stages[stage].dataset.title;
    description.textContent = stages[stage].dataset.description;
    titleAnimation?.cancel();
    if (animate && motionEnabled) {
      titleAnimation = headline.animate([
        { opacity: .48, transform: 'translateY(.16em)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 330, easing: 'cubic-bezier(.22, .61, .36, 1)' });
      titleAnimation.id = 'wash-title';
    }
    activeStage = stage;
  }

  function draw() {
    animationFrame = 0;
    const distance = track.offsetHeight - hero.offsetHeight;
    const progress = clamp((headerHeight - track.getBoundingClientRect().top) / Math.max(distance, 1));
    let stage = 0;
    let boundary = 0;
    let transition = 0;
    let precedingFrameReady = true;

    pictures.forEach((picture, index) => {
      const image = picture.querySelector('img');
      precedingFrameReady &&= image.complete && image.naturalWidth > 0;
      const [start, end] = ranges[index];
      const fraction = precedingFrameReady ? clamp((progress - start) / (end - start)) : 0;
      // Respond to the first wheel tick even on tall screens.
      const wipe = index === 0 ? fraction : fraction * fraction * (3 - 2 * fraction);
      picture.style.setProperty('--wipe', `${wipe * 100}%`);
      stages[index + 1].style.setProperty('--stage-fill', wipe);
      if (wipe >= .5) stage = index + 1;
      if (wipe > 0 && wipe < 1) {
        boundary = wipe;
        transition = index + 1;
      }
    });

    stages[0].style.setProperty('--stage-fill', 1);
    scenes.style.setProperty('--edge', `${boundary * 100}%`);
    scenes.style.setProperty('--edge-opacity', Math.min(1, boundary * 14, (1 - boundary) * 14));
    if (transition !== markerStage) {
      marker.textContent = transition ? stages[transition].textContent.trim() : '';
      markerStage = transition;
    }
    hint.hidden = progress >= ranges[0][1];
    showStage(stage);
  }

  function scheduleDraw() {
    if (!animationFrame && track.classList.contains('is-animated')) {
      animationFrame = requestAnimationFrame(draw);
    }
  }

  function syncWashSize() {
    if (!roomForWash.matches) {
      const wasAnimated = track.classList.contains('is-animated');
      const oldHeight = track.offsetHeight;
      const washScrollEnd = oldHeight - hero.offsetHeight;
      track.classList.remove('is-animated');
      pictures.forEach((picture) => picture.remove());
      pictures = [];
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      for (const stage of stages) {
        stage.style.removeProperty('--stage-fill');
      }
      scenes.style.removeProperty('--edge-opacity');
      hint.hidden = true;
      showStage(0, false);
      titleAnimation?.cancel();
      if (wasAnimated) {
        const distanceFromStart = headerHeight - track.getBoundingClientRect().top;
        // Keep a reader in the wash or below it when its pinned scroll distance is removed.
        const shift = distanceFromStart <= washScrollEnd ? distanceFromStart : oldHeight - track.offsetHeight;
        if (shift > 0) window.scrollBy({ top: -shift, behavior: 'instant' });
      }
      return;
    }

    if (!pictures.length) {
      const oldHeight = track.offsetHeight;
      const pastWash = track.getBoundingClientRect().bottom <= headerHeight;
      const frames = template.content.cloneNode(true);
      pictures = [...frames.querySelectorAll('picture')];
      for (const frame of pictures) {
        const image = frame.querySelector('img');
        image.addEventListener('load', scheduleDraw);
        image.addEventListener('error', scheduleDraw);
      }
      scenes.insertBefore(frames, edge);
      track.classList.add('is-animated');
      if (pastWash) window.scrollBy({ top: track.offsetHeight - oldHeight, behavior: 'instant' });
    }
    scheduleDraw();
  }

  roomForWash.addEventListener('change', syncWashSize);
  window.addEventListener('scroll', scheduleDraw, { passive: true });
  window.addEventListener('resize', scheduleDraw);
  window.addEventListener('pageshow', scheduleDraw);
  new ResizeObserver(scheduleDraw).observe(track);
  syncWashSize();
}

function setupTicker(ticker) {
  const toggle = ticker.querySelector('.ticker-toggle');
  const strip = ticker.querySelector('.service-strip');
  let paused = false;

  function syncTicker() {
    toggle.hidden = !motionEnabled;
    ticker.classList.toggle('is-playing', !paused && motionEnabled);
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', paused ? 'Play service ticker' : 'Pause service ticker');
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    syncTicker();
  });
  new ResizeObserver(() => {
    ticker.style.setProperty('--ticker-duration', `${strip.offsetWidth / 45}s`);
  }).observe(strip);
  return syncTicker;
}

function setupStack(stack) {
  const scene = stack.closest('.studio-scene-menu');
  const first = stack.firstElementChild;

  function fitStack() {
    // Equal grid rows let one measurement cover even the longest service name.
    const top = parseFloat(getComputedStyle(first).top);
    stack.classList.toggle('has-stack', top + first.offsetHeight + 8 <= innerHeight);
  }

  const size = new ResizeObserver(fitStack);
  size.observe(first);
  size.observe(header);
  window.addEventListener('resize', fitStack);
  fitStack();

  new IntersectionObserver(([entry]) => {
    scene.classList.toggle('in-view', entry.isIntersecting);
  }).observe(scene);

  stack.addEventListener('focusin', ({ target }) => {
    if (!target.matches(':focus-visible')) return;
    const panel = target.closest('.service-panel');
    const panelStyle = getComputedStyle(panel);
    if (panelStyle.position !== 'sticky') return;

    // Let native Tab scrolling settle before checking whether a later card covers the link.
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return;
      const { left, top, bottom, width } = target.getBoundingClientRect();
      const hit = document.elementFromPoint(left + width / 2, (top + bottom) / 2);
      if (top >= headerHeight + 4 && bottom <= innerHeight - 4 && target.contains(hit)) return;

      const gap = parseFloat(getComputedStyle(stack).rowGap);
      let offset = 0;
      for (let card = stack.firstElementChild; card !== panel; card = card.nextElementSibling) {
        offset += card.offsetHeight + gap;
      }
      const topOfStack = window.scrollY + stack.getBoundingClientRect().top;
      window.scrollTo({ top: topOfStack + offset - parseFloat(panelStyle.top), behavior: 'instant' });
    });
  });
}

function setupHomeReveals() {
  const headings = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      headings.unobserve(target);
      if (!motionEnabled) continue;
      [...target.children].forEach((word, index) => {
        word.animate([
          { opacity: 0, filter: 'blur(10px)', transform: 'translateY(48px)' },
          { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
        ], {
          id: 'section-reveal', duration: 900, delay: index * 50,
          easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards',
        });
      });
    }
  });
  document.querySelectorAll('.word-reveal').forEach((title) => headings.observe(title));

  // Measure the stationary list item so the card's translation cannot retrigger its own exit.
  const cards = new IntersectionObserver((entries) => {
    for (const { target, boundingClientRect, intersectionRect } of entries) {
      const height = Math.min(boundingClientRect.height, innerHeight);
      const visible = intersectionRect.height >= height / 2;
      if (visible) target.classList.add('has-entered');
      target.classList.toggle('in-view', visible);
    }
  }, { threshold: Array.from({ length: 51 }, (_, index) => index / 100) });
  document.querySelectorAll('[data-slide]').forEach((item) => cards.observe(item));
}

function setupReveals(elements) {
  const stagger = document.body.classList.contains('page-home');
  const observer = new IntersectionObserver((entries) => {
    const groups = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (!motionEnabled || element.matches(':focus-within')) continue;
      const heading = element.matches('h2');
      let delay = 0;
      if (stagger) {
        const position = groups.get(element.parentElement) ?? 0;
        groups.set(element.parentElement, position + 1);
        delay = Math.min(position, 3) * 65;
      }
      const animation = element.animate(heading ? [
        { opacity: .32, filter: 'blur(6px)', transform: 'translateY(14px)' },
        { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
      ] : [
        { opacity: .25, transform: 'translateY(32px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], {
        duration: heading ? 540 : 480,
        delay,
        easing: 'cubic-bezier(.22, .61, .36, 1)',
        fill: delay ? 'backwards' : 'none',
      });
      animation.id = 'section-reveal';
    }
  }, { rootMargin: '0px 0px -24px' });

  for (const element of elements) {
    if (element.getBoundingClientRect().top >= innerHeight) observer.observe(element);
  }

  document.addEventListener('focusin', ({ target }) => {
    const element = target.closest('[data-reveal]');
    element?.getAnimations().find((animation) => animation.id === 'section-reveal')?.cancel();
  });
}

function setupDeveloperBadge(badge) {
  const label = badge.querySelector('.badge-expanded');
  const controls = document.querySelectorAll(
    'main a, main button, main summary, main form, .wash-stages, .service-ticker, .mobile-menu nav, .site-footer'
  );
  let observer;

  function watchCorner() {
    observer?.disconnect();
    const box = badge.getBoundingClientRect();
    // Reserve the expanded width so hovering cannot cause a hide/show loop.
    const right = box.right + label.scrollWidth - label.parentElement.clientWidth;
    const margin = [
      8 - box.top, right + 8 - document.documentElement.clientWidth,
      box.bottom + 8 - document.documentElement.clientHeight, 8 - box.left,
    ].map(value => Math.ceil(value) + 'px').join(' ');
    const overlaps = new Set();
    observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) overlaps.add(target);
        else overlaps.delete(target);
      }
      badge.classList.toggle('is-visible', overlaps.size === 0);
    }, { root: document, rootMargin: margin });
    controls.forEach(control => observer.observe(control));
  }

  watchCorner();
  window.addEventListener('resize', watchCorner);
}

const badge = document.querySelector('.developer-badge');
if (badge) {
  window.addEventListener('load', () => setTimeout(() => setupDeveloperBadge(badge), 1500), { once: true });
}

const wash = document.querySelector('.wash-track');
const ticker = document.querySelector('.service-ticker');
const stack = document.querySelector('.service-stack');
const syncTicker = ticker ? setupTicker(ticker) : null;
motionToggle?.addEventListener('click', () => setMotion(!motionEnabled));
reducedMotion.addEventListener('change', () => setMotion(!reducedMotion.matches));
applyMotion();
if (wash) setupWash(wash);
if (stack) setupStack(stack);
if (document.body.classList.contains('page-home')) setupHomeReveals();
setupReveals(document.querySelectorAll('[data-reveal], .page-home .section:not([data-reveal]) > h2:not(.word-reveal), .page-home #booking'));

document.querySelector('.studio-intro:not([hidden])')?.classList.add('is-lit');
