import { CONFIG } from '../config.js';
import { gsap } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { placeholder } from '../utils/placeholder.js';
import { escapeHtml } from '../utils/text.js';

const DEFAULT_RATIO = 4 / 5;

const topRow = $('#featA');
const bottomRow = $('#featB');

/* colorOffset: desde qué color de relleno empieza la fila */
function createCards(projects, colorOffset) {
  return projects
    .map((project, i) => {
      const name = escapeHtml(project.name);
      const ratio = project.ratio || DEFAULT_RATIO;
      const src =
        project.src || placeholder(i + colorOffset, project.name, Math.round(720 * ratio), 720);
      return `
        <a class="fcard" href="${escapeHtml(project.url || '#destacados')}" style="--ratio:${ratio}" data-cursor="${name}">
          <span class="fthumb">
            <img src="${src}" alt="${name}" loading="lazy">
            <span class="farrow">↗</span>
          </span>
          <span class="fcap"><b>${name}</b><span>${escapeHtml(project.category)}</span></span>
        </a>`;
    })
    .join('');
}

export function renderProjects() {
  topRow.innerHTML = createCards(CONFIG.projectsTop, 3);
  bottomRow.innerHTML = createCards(CONFIG.projectsBottom, 12);
}

/* Las dos filas se mueven en sentidos opuestos */
export function animateProjects() {
  moveRow(topRow, 1, 0);
  moveRow(bottomRow, 0, 1);
}

/* Recorre la fila completa mientras está en pantalla, para que se vean todos los proyectos.
   from y to: 0 = se ve el inicio de la fila, 1 = se ve el final */
function moveRow(row, from, to) {
  const overflow = () => Math.max(0, row.offsetWidth - innerWidth);
  gsap.fromTo(
    row,
    { x: () => -overflow() * from },
    {
      x: () => -overflow() * to,
      ease: 'none',
      scrollTrigger: {
        trigger: row,
        start: 'center 80%',
        end: 'center 30%',
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    },
  );
}
