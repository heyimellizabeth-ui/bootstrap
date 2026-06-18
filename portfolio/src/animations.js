import {
  animate,
  createScope,
  spring,
  createTimeline,
  onScroll,
  stagger,
  utils,
} from 'animejs';

// Split an element's text into word/char spans so chars can animate
// individually without breaking word wrapping.
function splitChars(el) {
  const words = el.textContent.split(' ');
  el.setAttribute('aria-label', el.textContent);
  el.textContent = '';
  const chars = [];
  words.forEach((word, i) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'word';
    wordSpan.setAttribute('aria-hidden', 'true');
    for (const ch of word) {
      const charSpan = document.createElement('span');
      charSpan.className = 'char';
      charSpan.textContent = ch;
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    }
    el.appendChild(wordSpan);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return chars;
}

function heroIntro() {
  const chars = splitChars(document.querySelector('[data-hero="title"]'));
  createTimeline({ defaults: { ease: 'outExpo', duration: 800 } })
    .add(chars, { opacity: [0, 1], translateY: ['0.6em', 0], delay: stagger(25) })
    .add('[data-hero="sub"]', { opacity: [0, 1], translateY: [16, 0] }, '-=500')
    .add('[data-hero="badge"]', { opacity: [0, 1] }, '-=600')
    .add('[data-hero="hint"]', { opacity: [0, 1] }, '-=400');

  animate('.badge-dot', {
    scale: [1, 1.5],
    opacity: [1, 0.4],
    alternate: true,
    loop: true,
    duration: 900,
    ease: 'inOutSine',
  });

  animate('[data-hero="hint"]', {
    translateY: 8,
    alternate: true,
    loop: true,
    duration: 800,
    delay: 2000,
    ease: 'inOutSine',
  });
}

// Shared scroll-triggered reveal: initial state is set from JS so the page
// stays fully visible without JavaScript.
function reveal(section, params = {}) {
  const els = utils.$(`${section} [data-reveal]`);
  if (!els.length) return;
  utils.set(els, { opacity: 0, translateY: 24, ...(params.from || {}) });
  animate(els, {
    opacity: 1,
    translateY: 0,
    duration: 700,
    ease: 'outExpo',
    delay: stagger(80),
    autoplay: onScroll({ target: section, enter: 'bottom top' }),
    ...(params.to || {}),
  });
}

function hoverSprings(signal) {
  const liftSpring = spring({ stiffness: 150, damping: 12 });
  const opts = { signal };

  utils.$('.work-card').forEach((card) => {
    const arrow = card.querySelector('.arrow');
    card.addEventListener('pointerenter', () => {
      animate(card, { translateY: -6, ease: liftSpring });
      animate(arrow, { translateX: 6, ease: liftSpring });
    }, opts);
    card.addEventListener('pointerleave', () => {
      animate(card, { translateY: 0, ease: liftSpring });
      animate(arrow, { translateX: 0, ease: liftSpring });
    }, opts);
  });

  utils.$('.skills-list li').forEach((chip) => {
    chip.addEventListener('pointerenter', () => {
      animate(chip, { scale: [0.92, 1], duration: 400, ease: 'outBack' });
    }, opts);
  });

  const navSpring = spring({ stiffness: 200, damping: 14 });
  utils.$('.nav a').forEach((link) => {
    const underline = link.querySelector('.nav-underline');
    link.addEventListener('pointerenter', () => {
      animate(underline, { scaleX: [0, 1], ease: navSpring });
    }, opts);
    link.addEventListener('pointerleave', () => {
      animate(underline, { scaleX: 0, duration: 200, ease: 'outQuad' });
    }, opts);
  });
}

function contactWave(signal) {
  const link = document.querySelector('#contact-link');
  const chars = splitChars(link.querySelector('.contact-text'));
  let waving = false;
  link.addEventListener('pointerenter', () => {
    if (waving) return;
    waving = true;
    animate(chars, {
      translateY: [0, -12, 0],
      delay: stagger(20),
      duration: 500,
      ease: 'inOutSine',
      onComplete: () => { waving = false; },
    });
  }, { signal });
}

export function initAnimations() {
  createScope({
    mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
  }).add((scope) => {
    if (scope.matches.reduceMotion) return;

    const listeners = new AbortController();
    heroIntro();
    ['#about', '#contact'].forEach((s) => reveal(s));
    reveal('#work', { to: { delay: stagger(100) } });
    reveal('#skills', {
      from: { scale: 0.9, translateY: 0 },
      to: { scale: 1, ease: 'outBack', delay: stagger(40, { from: 'center' }) },
    });
    hoverSprings(listeners.signal);
    contactWave(listeners.signal);

    return () => listeners.abort();
  });
}
