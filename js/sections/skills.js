import { gsap } from '../lib/gsap.js';
import { $, $$ } from '../utils/dom.js';
import { hasFinePointer, prefersReducedMotion } from '../utils/device.js';
import { releaseTransform } from '../utils/release-transform.js';

const MAGNIFY = 0.38; // cuánto crece el logo que está bajo el mouse
const MAGNIFY_REACH = 190; // px

function animateCards() {
  $$('.skill').forEach((card, i) => {
    gsap.from(card, {
      y: 90,
      rotation: i % 2 ? 9 : -9,
      opacity: 0,
      duration: 0.8,
      delay: (i % 4) * 0.09,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: card, start: 'top 90%' },
      onComplete: () => releaseTransform(card),
    });
  });
}

/* Los logos caen y rebotan sobre la barra */
function dropApps(apps) {
  gsap.from(apps, {
    y: -320,
    opacity: 0,
    rotation: () => gsap.utils.random(-50, 50),
    duration: 1.2,
    stagger: 0.11,
    ease: 'bounce.out',
    scrollTrigger: { trigger: '#dock', start: 'top 88%' },
  });
}

/* Los logos cercanos al mouse crecen */
function magnifyApps(apps) {
  const dock = $('#dock');
  const icons = apps.map((app) => app.querySelector('.app__icon'));
  const scaleTo = (icon, scale) => gsap.to(icon, { scale, duration: 0.25, overwrite: 'auto' });

  dock.addEventListener('pointermove', (event) => {
    icons.forEach((icon, i) => {
      const box = apps[i].getBoundingClientRect();
      const distance = Math.abs(event.clientX - box.left - box.width / 2);
      scaleTo(icon, 1 + MAGNIFY * Math.max(0, 1 - distance / MAGNIFY_REACH));
    });
  });
  dock.addEventListener('pointerleave', () => icons.forEach((icon) => scaleTo(icon, 1)));
}

export function animateSkills() {
  if (prefersReducedMotion) return;
  const apps = $$('.app');
  animateCards();
  dropApps(apps);
  if (hasFinePointer) magnifyApps(apps);
}
