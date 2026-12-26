import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { $, $$ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/device.js';
import { releaseTransform } from '../utils/release-transform.js';

/* El camino se arma en el navegador porque depende de dónde queda cada parada */
const SAMPLES = 220;
const BRUSH_LINE = '62%'; // altura de la pantalla a la que va el pincel
const BRUSH_WIDTH = 13; // ancho de las cerdas en el dibujo

const section = $('#trayectoria');
const track = $('#roadTrack');
const paths = [...track.querySelectorAll('.road__svg > path')];
const paint = $('#roadPaint');
const brush = $('#roadBrush');
const stops = $$('.stop').map((element) => ({ element, y: 0 }));

const state = { progress: 1 }; // 1 = camino pintado completo
let points = [];
let roadHeight = 0;
let brushScale = 1;

function getStopPoint({ element }) {
  const pin = element.querySelector('.stop__pin');
  return { x: element.offsetLeft + pin.offsetLeft, y: element.offsetTop + pin.offsetTop };
}

/* Curvas en S de una parada a la siguiente */
function createRoadPath(stopPoints) {
  const middle = stopPoints.reduce((sum, { x }) => sum + x, 0) / stopPoints.length;
  const lastX = stopPoints.at(-1).x;
  const exitX = lastX + (middle - lastX) * 0.35; // sin meterse debajo de la última tarjeta
  const all = [{ x: middle, y: 24 }, ...stopPoints, { x: exitX, y: roadHeight }];
  return all
    .map(({ x, y }, i) => {
      if (!i) return `M${x} ${y}`;
      const previous = all[i - 1];
      const halfway = (previous.y + y) / 2;
      return `C${previous.x} ${halfway} ${x} ${halfway} ${x} ${y}`;
    })
    .join('');
}

function buildRoad() {
  // sigue hasta el borde de abajo de la sección
  roadHeight = section.getBoundingClientRect().bottom - track.getBoundingClientRect().top + 40;
  const stopPoints = stops.map(getStopPoint);
  stops.forEach((stop, i) => {
    stop.y = stopPoints[i].y;
  });

  const d = createRoadPath(stopPoints);
  paths.forEach((path) => path.setAttribute('d', d));

  const length = paint.getTotalLength();
  paint.style.strokeDasharray = length;
  points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const distance = (length * i) / SAMPLES;
    const { x, y } = paint.getPointAtLength(distance);
    return { distance, x, y };
  });
  brushScale = parseFloat(getComputedStyle(paint).strokeWidth) / BRUSH_WIDTH;
  paintRoad();
}

/* Punto del camino a cierta altura, para que el pincel baje al ritmo del scroll */
function getPointAtHeight(y) {
  const next = points.findIndex((point) => point.y >= y);
  if (next === -1) return { ...points.at(-1), slope: 0 };
  if (next === 0) return { ...points[0], slope: 0 };
  const from = points[next - 1];
  const to = points[next];
  const t = (y - from.y) / (to.y - from.y || 1);
  return {
    x: from.x + (to.x - from.x) * t,
    y,
    distance: from.distance + (to.distance - from.distance) * t,
    slope: (to.x - from.x) / (to.distance - from.distance || 1), // -1 a 1: hacia dónde dobla
  };
}

function paintRoad() {
  const point = getPointAtHeight(state.progress * roadHeight);
  paint.style.strokeDashoffset = points.at(-1).distance - point.distance;
  brush.setAttribute(
    'transform',
    `translate(${point.x} ${point.y + 6}) rotate(${198 + point.slope * 26}) scale(${brushScale})`,
  );
  stops.forEach(({ element, y }) => element.classList.toggle('is-reached', point.y >= y - 4));
}

/** Dibuja el camino completo y lo rehace si cambia el tamaño de la página. */
export function initRoad() {
  new ResizeObserver(buildRoad).observe(track);
  buildRoad();
}

/* El pincel pinta el camino al bajar y cada parada aparece a su paso */
export function animateRoad() {
  if (prefersReducedMotion) return;

  gsap.fromTo(
    state,
    { progress: 0 },
    {
      progress: 1,
      ease: 'none',
      onUpdate: paintRoad,
      scrollTrigger: {
        trigger: track,
        start: `top ${BRUSH_LINE}`,
        end: () => `+=${roadHeight}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
      },
    },
  );
  paintRoad();
  // al recalcular las medidas, GSAP cambia el avance sin llamar a onUpdate
  ScrollTrigger.addEventListener('refresh', paintRoad);

  stops.forEach(({ element }, i) => {
    const side = i % 2 ? 1 : -1;
    const card = element.querySelector('.stop__card');
    const date = element.querySelector('.stop__date');
    gsap
      .timeline({
        scrollTrigger: { trigger: element, start: 'top 80%' },
        onComplete: () => releaseTransform(card, date),
      })
      .from(card, {
        x: side * 160,
        rotation: side * 14,
        opacity: 0,
        duration: 0.9,
        ease: 'back.out(1.5)',
      })
      .from(
        element.querySelector('.stop__art'),
        { scale: 0, rotation: side * 60, duration: 0.8, ease: 'back.out(2)' },
        0.2,
      )
      .from(date, { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 0.45);
  });
}
