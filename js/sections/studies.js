import { gsap } from '../lib/gsap.js';
import { $$ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/device.js';
import { releaseTransform } from '../utils/release-transform.js';

/* El birrete salta y da una vuelta */
function tossCap() {
  gsap
    .timeline({ scrollTrigger: { trigger: '.studies__cap', start: 'top 82%' } })
    .from('.studies__cap', { scale: 0, duration: 0.3, ease: 'back.out(2)' })
    .to('.studies__cap', { y: -70, rotation: 200, duration: 0.45, ease: 'power2.out' })
    .to('.studies__cap', { y: 0, rotation: 360, duration: 0.75, ease: 'bounce.out' });
}

/* Cada diploma entra y se le estampa su sello */
function stampDiplomas() {
  $$('.diploma').forEach((diploma, i) => {
    const side = i % 2 ? 1 : -1;
    const seal = diploma.querySelector('.diploma__seal');
    gsap
      .timeline({
        scrollTrigger: { trigger: diploma, start: 'top 82%' },
        delay: i * 0.15,
        onComplete: () => releaseTransform(diploma, seal),
      })
      .from(diploma, {
        x: side * 120,
        y: 90,
        rotation: side * 16,
        opacity: 0,
        duration: 0.9,
        ease: 'back.out(1.4)',
      })
      .from(seal, { scale: 3, rotation: -50, opacity: 0, duration: 0.35, ease: 'power3.in' })
      .to(diploma, { scale: 0.975, duration: 0.07, yoyo: true, repeat: 1 });
  });
}

/* Las etiquetas de los cursos se pegan una por una */
function stickCourses() {
  $$('.course').forEach((course, i) => {
    gsap.from(course, {
      scale: 0,
      rotation: i % 2 ? 24 : -24,
      duration: 0.55,
      delay: (i % 4) * 0.08,
      ease: 'back.out(2.2)',
      scrollTrigger: { trigger: course, start: 'top 92%' },
      onComplete: () => releaseTransform(course),
    });
  });
}

export function animateStudies() {
  if (prefersReducedMotion) return;
  tossCap();
  stampDiplomas();
  stickCourses();
}
