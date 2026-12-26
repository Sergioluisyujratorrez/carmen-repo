import { gsap, ScrollTrigger } from './lib/gsap.js';
import { trackScrollMotion } from './utils/scroll-motion.js';

import { initCursor } from './components/cursor.js';
import { initCursorLight } from './components/cursor-light.js';
import { initLoops, renderDrawings } from './components/drawings.js';
import { hideLoader, playIntro } from './components/loader.js';
import { initNav } from './components/nav.js';
import { initThemePicker } from './components/theme-picker.js';
import { animateTitles } from './components/titles.js';
import { initVideoModal } from './components/video-modal.js';
import { initWhatsapp } from './components/whatsapp.js';

import { animateAbout } from './sections/about.js';
import { animateBand, renderBand } from './sections/band.js';
import { animateContact } from './sections/contact.js';
import { animateHero, renderHero, showHelix } from './sections/hero.js';
import { animateProjects, renderProjects } from './sections/projects.js';
import { animateRoad, initRoad } from './sections/road.js';
import { animateServices, renderServices } from './sections/services.js';
import { animateSkills } from './sections/skills.js';
import { animateStudies } from './sections/studies.js';
import { animateVideos, initVideos, renderVideos } from './sections/videos.js';

function render() {
  renderHero();
  renderBand();
  renderServices();
  renderProjects();
  renderVideos();
  renderDrawings();
}

/* Lo que funciona aunque GSAP no cargue */
function initInteractions() {
  initNav();
  initThemePicker();
  initVideoModal();
  initVideos();
  initWhatsapp();
  initLoops();
  initRoad();
}

/* El orden importa: el hero y los servicios se fijan (pin) y alargan la página,
   así que deben registrarse antes que las secciones que están más abajo. */
function animate() {
  gsap.registerPlugin(ScrollTrigger);
  try {
    history.scrollRestoration = 'manual';
  } catch {
    /* algunos navegadores lo bloquean dentro de un iframe */
  }
  scrollTo(0, 0);

  trackScrollMotion();
  animateBand();
  animateHero();
  playIntro();
  animateAbout();
  animateServices();
  animateTitles();
  animateProjects();
  animateVideos();
  animateRoad();
  animateSkills();
  animateStudies();
  animateContact();
  initCursor();
  initCursorLight();

  // Las fuentes cambian el alto de los textos: se recalculan las posiciones
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

render();
initInteractions();

if (gsap) {
  animate();
} else {
  hideLoader();
  showHelix();
}
