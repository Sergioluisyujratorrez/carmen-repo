import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { openHelix, showFirstPhrase, showHelix } from '../sections/hero.js';
import { $ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/device.js';
import { padNumber } from '../utils/text.js';

const loader = $('#loader');

export function hideLoader() {
  loader.remove();
  document.body.classList.remove('loading');
}

/* Intro: logo, contador y la baraja que se abre en espiral */
export function playIntro() {
  if (prefersReducedMotion) {
    hideLoader();
    showHelix();
    showFirstPhrase();
    ScrollTrigger.refresh();
    return;
  }

  const countLabel = $('#count');
  const counter = { value: 0 };
  const countUp = gsap.to(counter, {
    value: 100,
    duration: 2.4,
    ease: 'power2.inOut',
    onUpdate: () => {
      countLabel.textContent = padNumber(Math.round(counter.value), 3);
    },
    onComplete: openCurtain,
  });
  $('#skip').addEventListener('click', () => countUp.progress(1));
}

let isOpen = false;

function openCurtain() {
  if (isOpen) return;
  isOpen = true;

  gsap
    .timeline()
    .to(
      '.loader svg',
      { scale: 0.3, y: -innerHeight * 0.42, duration: 0.9, ease: 'power3.inOut' },
      0,
    )
    .to(loader, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, 0.35)
    .add(() => {
      hideLoader();
      ScrollTrigger.refresh();
    })
    .from('#nav', { y: -120, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.95);
  openHelix();
}
