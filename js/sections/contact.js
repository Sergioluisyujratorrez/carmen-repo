import { gsap } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { hasFinePointer } from '../utils/device.js';

/* El botón HABLEMOS se acerca al mouse como un imán */
export function animateContact() {
  if (!hasFinePointer) return;
  const button = $('#bigBtn');

  button.addEventListener('pointermove', (event) => {
    const box = button.getBoundingClientRect();
    gsap.to(button, {
      x: (event.clientX - box.left - box.width / 2) * 0.18,
      y: (event.clientY - box.top - box.height / 2) * 0.3,
      duration: 0.4,
    });
  });
  button.addEventListener('pointerleave', () => {
    gsap.to(button, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' });
  });
}
