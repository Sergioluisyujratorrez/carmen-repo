import { gsap } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { hasFinePointer } from '../utils/device.js';

/* Etiqueta que sigue al mouse. Muestra el texto del atributo data-cursor. */
export function initCursor() {
  const cursor = $('#pcursor');
  gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, rotation: -6 });
  if (!hasFinePointer) return;

  const moveX = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' });
  const moveY = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' });
  let current = null;

  addEventListener('pointermove', (event) => {
    moveX(event.clientX + 40);
    moveY(event.clientY - 36);
  });
  document.addEventListener('pointerover', (event) => {
    const target = event.target.closest('[data-cursor]');
    if (target === current) return;
    current = target;
    if (target) {
      cursor.textContent = target.dataset.cursor;
      gsap.to(cursor, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
    } else {
      gsap.to(cursor, { scale: 0, duration: 0.25 });
    }
  });
}
