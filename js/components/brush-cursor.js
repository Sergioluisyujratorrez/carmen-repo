const root = document.documentElement;

/* Pincel de 32×32: con más tamaño, el navegador vuelve a la flecha cerca de los bordes.
   Está dibujado en vertical y girado: la punta (0,0) queda arriba a la izquierda, como en la flecha. */
const TIP = 6;
const BRISTLES = 'M0 0C.8 4 5 6 5 11c0 3-2 4-2 5h-6c0-1-2-2-2-5C-5 6-.8 4 0 0z';
const FERRULE = 'M-3 16h6v5h-6z';
const HANDLE = 'M-3 21h6c1 4-.4 7-1.6 11q-1.4 2.4-2.8 0C-2.6 28-4 25-3 21z';

function createBrush({ paint, handle, outline, hasDrop }) {
  const drop = hasDrop ? `<circle r="3.6" fill="${paint}"/>` : '';
  const shapes = `${drop}<path d="${BRISTLES}" fill="${paint}"/><path d="${FERRULE}" fill="#e9e9e9"/><path d="${HANDLE}" fill="${handle}"/>`;
  // El borde blanco y el oscuro hacen que se vea sobre cualquier fondo
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><g transform="translate(${TIP} ${TIP}) rotate(-45)" stroke-linejoin="round"><g stroke="#fff" stroke-width="4">${shapes}</g><g stroke="${outline}" stroke-width="1.4">${shapes}</g></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${TIP} ${TIP}`;
}

/** Pinta el puntero con los colores de la paleta actual. Hay que llamarla al cambiar de paleta. */
export function paintCursor() {
  const colors = getComputedStyle(root);
  const color = (name) => colors.getPropertyValue(name).trim();
  const outline = color('--ink');

  // Sobre lo que se puede tocar, el pincel se carga de pintura y deja una gota
  const brush = { paint: color('--accent'), handle: color('--mid'), outline };
  const loadedBrush = {
    paint: color('--highlight2'),
    handle: color('--mid'),
    outline,
    hasDrop: true,
  };

  root.style.setProperty('--cursor', `${createBrush(brush)}, auto`);
  root.style.setProperty('--cursor-link', `${createBrush(loadedBrush)}, pointer`);
}
