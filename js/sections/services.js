import { CONFIG } from '../config.js';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { escapeHtml, padNumber } from '../utils/text.js';

/* Colores de cada tarjeta: normal y al pasar el mouse. Se repiten en orden. */
const THEMES = [
  { bg: 'var(--dark)', text: 'var(--cream)', hoverBg: 'var(--cream)', hoverText: 'var(--ink)' },
  { bg: 'var(--cream)', text: 'var(--ink)', hoverBg: 'var(--dark)', hoverText: 'var(--accent2)' },
  { bg: 'var(--mid)', text: '#fff', hoverBg: 'var(--dark)', hoverText: 'var(--accent2)' },
  { bg: '#fff', text: 'var(--ink)', hoverBg: 'var(--mid)', hoverText: '#fff' },
];
const ROTATIONS = [-4, 3, -2, 4, -3, 2]; // grados
const OFFSETS_Y = [0, 56, -6, 64, 4, 44]; // px

const pin = $('#svcPin');
const track = $('#svcTrack');
const line = $('#svcLine');
const path = $('#svcPath');

function createCard(service, i) {
  const theme = THEMES[i % THEMES.length];
  const style = [
    `--b:${theme.bg}`,
    `--f:${theme.text}`,
    `--hb:${theme.hoverBg}`,
    `--hf:${theme.hoverText}`,
    `--r:${ROTATIONS[i % ROTATIONS.length]}deg`,
    `--y:${OFFSETS_Y[i % OFFSETS_Y.length]}px`,
  ].join(';');
  return `
    <article class="svc" style="${style}">
      <span class="svc__n">${padNumber(i + 1)}</span>
      <h3>${escapeHtml(service.title)}</h3>
      <p>${escapeHtml(service.description)}</p>
    </article>`;
}

export function renderServices() {
  track.insertAdjacentHTML('beforeend', CONFIG.services.map(createCard).join(''));
}

/* ---------- línea que une las tarjetas ---------- */

let pathLength = 0;

function drawLine(progress) {
  path.style.strokeDashoffset = pathLength * (1 - Math.min(1, 0.12 + progress * 0.95));
}

function createLinePath(cards, trackWidth) {
  const boxes = cards.map((card) => ({
    left: card.offsetLeft,
    right: card.offsetLeft + card.offsetWidth,
    middle: card.offsetTop + card.offsetHeight * 0.5,
  }));
  const first = boxes[0];

  // entra desde la izquierda hasta la primera tarjeta
  let d = `M -40 ${first.middle - 90} C ${first.left * 0.5} ${first.middle - 90}, ${first.left * 0.4} ${first.middle}, ${first.left} ${first.middle}`;

  boxes.forEach(({ right, middle }, i) => {
    d += ` L ${right} ${middle}`;
    const next = boxes[i + 1];
    if (next) {
      const bend = (next.left - right) * 0.55;
      d += ` C ${right + bend} ${middle + 70}, ${next.left - bend} ${next.middle - 70}, ${next.left} ${next.middle}`;
    } else {
      // sale por la derecha después de la última
      d += ` C ${right + 60} ${middle}, ${right + 60} ${middle + 120}, ${trackWidth + 40} ${middle + 120}`;
    }
  });
  return d;
}

function buildLine(progress) {
  const cards = [...track.querySelectorAll('.svc')];
  if (!cards.length) return;

  const width = track.offsetWidth;
  const height = track.offsetHeight;
  line.setAttribute('width', width);
  line.setAttribute('height', height);
  line.setAttribute('viewBox', `0 0 ${width} ${height}`);
  path.setAttribute('d', createLinePath(cards, width));

  pathLength = path.getTotalLength();
  path.style.strokeDasharray = pathLength;
  drawLine(progress);
}

/* Si la sección es más alta que la pantalla se fija al llegar abajo, con las tarjetas a la vista */
const getPinStart = () => (pin.offsetHeight > innerHeight ? 'bottom bottom' : 'top top');

/* El scroll vertical mueve las tarjetas en horizontal y dibuja la línea */
export function animateServices() {
  const distance = () => Math.max(0, track.offsetWidth - innerWidth);

  const { scrollTrigger } = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: pin,
      start: getPinStart,
      end: () => '+=' + distance(),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => drawLine(self.progress),
    },
  });

  const rebuildLine = () => buildLine(scrollTrigger.progress);
  rebuildLine();
  ScrollTrigger.addEventListener('refresh', rebuildLine);
}
