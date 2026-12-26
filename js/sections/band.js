import { CONFIG } from '../config.js';
import { gsap } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { frameSeconds, scrollMotion } from '../utils/scroll-motion.js';
import { escapeHtml } from '../utils/text.js';

const STAR =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.9 5.6 5.4 10.1 11 11-5.6.9-10.1 5.4-11 11-.9-5.6-5.4-10.1-11-11C6.6 11.1 11.1 6.6 12 1z"/></svg>';

const MIN_ITEMS = 15; // suficientes para llenar también las pantallas muy anchas

const band = $('#band');

/* La cinta son dos mitades iguales, para que se repita sin cortes. Los lectores de pantalla
   leen los textos una sola vez. */
export function renderBand() {
  const copiesPerHalf = Math.ceil(MIN_ITEMS / CONFIG.band.length);
  band.innerHTML = createItems() + createItems('aria-hidden="true"').repeat(copiesPerHalf * 2 - 1);
}

function createItems(attributes = '') {
  return CONFIG.band
    .map((text) => `<span ${attributes}>${escapeHtml(text)}</span>${STAR}`)
    .join('');
}

/* Avanza sola, se acelera con el scroll y cambia de sentido con él */
export function animateBand() {
  let x = 0;
  gsap.ticker.add((_, deltaMs) => {
    const speed = 55 + Math.min(scrollMotion.velocity, 4000) * 0.12;
    const loopWidth = band.scrollWidth / 2;
    x -= speed * scrollMotion.direction * frameSeconds(deltaMs);
    if (x <= -loopWidth) x += loopWidth;
    if (x > 0) x -= loopWidth;
    band.style.transform = `translateX(${x}px)`;
  });
}
