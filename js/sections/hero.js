import { CONFIG } from '../config.js';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/device.js';
import { placeholder } from '../utils/placeholder.js';
import { frameSeconds, scrollMotion } from '../utils/scroll-motion.js';
import { escapeHtml, padNumber } from '../utils/text.js';

const CARD_COUNT = 24;
const CARDS_PER_TURN = 8;

const helix = $('#helix');
const message = $('#heroMsg');

export function renderHero() {
  helix.innerHTML = Array.from({ length: CARD_COUNT }, (_, i) => {
    const image = CONFIG.helix[i % CONFIG.helix.length];
    const src = image?.src || placeholder(i, 'Imagen ' + padNumber(i + 1), 480, 640);
    return `<a href="#destacados" tabindex="-1"><img src="${src}" alt="" style="${getImageFit(image)}"></a>`;
  }).join('');
}

/* Por defecto la imagen se recorta al centro para llenar el cuadro (css/sections/hero.css) */
function getImageFit({ position, background } = {}) {
  if (background) return `object-fit:contain;background:${background}`;
  return position ? `object-position:${position}` : '';
}

/* ---------- espiral 3D ---------- */

const state = {
  openness: prefersReducedMotion ? 1 : 0, // 0 = baraja cerrada, 1 = espiral abierta
  rotation: 0,
  scroll: 0, // avance del scroll dentro del hero, suavizado
  scrollTarget: 0,
  mouseX: 0,
  mouseY: 0,
  mouseTargetX: 0,
  mouseTargetY: 0,
};
const size = { radius: 300, step: 40 };

function updateSize() {
  size.radius = gsap.utils.clamp(170, 430, innerWidth * 0.3);
  size.step = gsap.utils.clamp(26, 46, innerHeight * 0.058);
}

export function animateHero() {
  const cards = [...helix.children].map((element, i) => ({
    element,
    angle: (i * 360) / CARDS_PER_TURN,
    lift: 0.25 + ((i * 7) % 5) * 0.16, // cuánto sube cada tarjeta al hacer scroll
  }));
  let elapsed = 0;
  let isVisible = true;

  $('.hero-fade').classList.add('hero-fade--over');
  updateSize();
  addEventListener('resize', updateSize);
  addEventListener('pointermove', (event) => {
    state.mouseTargetX = (event.clientX / innerWidth) * 2 - 1;
    state.mouseTargetY = (event.clientY / innerHeight) * 2 - 1;
  });

  ScrollTrigger.create({
    trigger: '#inicio',
    start: 'top top',
    end: '+=100%',
    pin: true,
    onUpdate: (self) => {
      state.scrollTarget = self.progress;
    },
  });
  ScrollTrigger.create({
    trigger: '#inicio',
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      isVisible = self.isActive;
    },
  });

  gsap.ticker.add((_, deltaMs) => {
    const delta = frameSeconds(deltaMs);
    elapsed += delta;
    if (!isVisible) return;
    updateState(delta);
    drawHelix(cards, elapsed);
    message.style.opacity = 1 - Math.min(1, state.scroll * 2.2);
  });
}

function updateState(delta) {
  const speed = prefersReducedMotion ? 0 : 10 + Math.min(scrollMotion.velocity, 5000) * 0.018;
  state.rotation += speed * delta;
  state.mouseX += (state.mouseTargetX - state.mouseX) * 0.05;
  state.mouseY += (state.mouseTargetY - state.mouseY) * 0.05;
  state.scroll += (state.scrollTarget - state.scroll) * 0.12;
}

function drawHelix(cards, elapsed) {
  const { openness, scroll } = state;
  const wind = Math.min(scrollMotion.velocity / 2500, 1) + scroll * 0.8;
  const turn = state.rotation + state.mouseX * 12 + scroll * 160;

  helix.style.transform = [
    `translateY(${-scroll * innerHeight * 0.3}px)`,
    `scale(${1 + scroll * 0.25})`,
    `rotateX(${-9 - state.mouseY * 5 + scroll * 8}deg)`,
    `rotateZ(5deg)`,
    `rotateY(${turn}deg)`,
  ].join(' ');

  cards.forEach((card, i) => {
    const angle = card.angle * openness;
    const depth = Math.cos(((angle + turn) * Math.PI) / 180); // 1 = al frente, -1 = al fondo
    const flutter = Math.sin(elapsed * 1.7 + i * 1.3) * (1.5 + wind * 9);
    const y =
      (i - (cards.length - 1) / 2) * size.step * openness - scroll * innerHeight * card.lift * 1.3;

    card.element.style.transform = [
      `translateY(${y}px)`,
      `rotateY(${angle}deg)`,
      `translateZ(${size.radius * openness}px)`,
      `rotateZ(${flutter}deg)`,
      `rotateX(${flutter * 0.8}deg)`,
    ].join(' ');
    card.element.style.opacity = 0.16 + (0.84 * (depth + 1)) / 2;
  });
}

/* ---------- frases, letra por letra ---------- */

function createWord(word) {
  const isItalic = /^\*.+\*$/.test(word);
  const letters = [...(isItalic ? word.slice(1, -1) : word)];
  const spans = letters.map((letter) => `<span class="ch">${escapeHtml(letter)}</span>`).join('');
  return `<span class="hw${isItalic ? ' it' : ''}">${spans}</span>`;
}

function renderPhrase(phrase) {
  message.innerHTML = phrase
    .split('|')
    .map((line) => `<p class="hl">${line.split(' ').map(createWord).join(' ')}</p>`)
    .join('');
  return message.querySelectorAll('.ch');
}

function playPhrases(index = 0) {
  const letters = renderPhrase(CONFIG.heroLines[index % CONFIG.heroLines.length]);
  gsap
    .timeline({ onComplete: () => playPhrases(index + 1) })
    .fromTo(
      letters,
      { yPercent: 115 },
      { yPercent: 0, duration: 0.7, stagger: 0.025, ease: 'power3.out' },
    )
    .to(letters, { yPercent: -115, duration: 0.5, stagger: 0.015, ease: 'power2.in' }, '+=2.4');
}

/* ---------- entradas que usa la intro ---------- */

/** Abre la baraja en espiral y empieza las frases. */
export function openHelix() {
  gsap.to(helix, { opacity: 1, duration: 1, delay: 0.45 });
  gsap.to(state, { openness: 1, duration: 2.6, delay: 0.5, ease: 'power3.inOut' });
  gsap.delayedCall(1.5, playPhrases);
}

/** Muestra la espiral sin animación. */
export function showHelix() {
  helix.style.opacity = 1;
}

export function showFirstPhrase() {
  renderPhrase(CONFIG.heroLines[0]);
}
