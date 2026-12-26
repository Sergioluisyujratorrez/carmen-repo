import { gsap } from '../lib/gsap.js';
import { $$ } from '../utils/dom.js';

/* Títulos (clase .rv) que aparecen desenfocados */
export function animateTitles() {
  $$('.rv').forEach((title) => {
    gsap.fromTo(
      title,
      { filter: 'blur(14px)', opacity: 0, y: 30 },
      {
        filter: 'blur(0px)',
        opacity: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: title, start: 'top 92%', end: 'top 66%', scrub: true },
      },
    );
  });
}
