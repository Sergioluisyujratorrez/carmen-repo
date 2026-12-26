import { $ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/device.js';

const nav = $('#nav');
const burger = $('#burger');

export function initNav() {
  initBurger();
  initSmoothAnchors();
}

/** Cierra el menú desplegable del celular. */
export function closeNavMenu() {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}

function initBurger() {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });
}

function initSmoothAnchors() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (hash.length < 2) return;
    const target = $(hash);
    if (!target) return;

    event.preventDefault();
    closeNavMenu();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}
