import { escapeHtml } from './text.js';

const GRADIENTS = [
  ['#ff9a8b', '#ff6a88'],
  ['#a18cd1', '#fbc2eb'],
  ['#84fab0', '#8fd3f4'],
  ['#f6d365', '#fda085'],
  ['#5ee7df', '#b490ca'],
  ['#fccb90', '#d57eeb'],
  ['#e0c3fc', '#8ec5fc'],
  ['#f093fb', '#f5576c'],
  ['#43e97b', '#38f9d7'],
  ['#fa709a', '#fee140'],
  ['#30cfd0', '#5b4a9e'],
  ['#ffecd2', '#fcb69f'],
];

/** Imagen de relleno en SVG, lista para usar como src. El índice elige el degradado. */
export function placeholder(index, label, w, h) {
  const [from, to] = GRADIENTS[index % GRADIENTS.length];
  const m = Math.min(w, h);
  const svg = [
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>`,
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>`,
    `<stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/>`,
    `</linearGradient></defs>`,
    `<rect width='100%' height='100%' fill='url(#g)'/>`,
    `<g fill='none' stroke='rgba(255,255,255,.6)' stroke-width='${m * 0.008}'>`,
    `<path d='M${w * 0.12} ${h * 0.78}L${w * 0.38} ${h * 0.5}L${w * 0.55} ${h * 0.66}L${w * 0.7} ${h * 0.56}L${w * 0.88} ${h * 0.78}Z'/>`,
    `<circle cx='${w * 0.68}' cy='${h * 0.34}' r='${m * 0.07}'/></g>`,
    `<text x='50%' y='${h * 0.2}' text-anchor='middle' font-family='monospace' font-weight='700' font-size='${m * 0.07}' fill='#fff'>${escapeHtml(label)}</text>`,
    `<text x='50%' y='${h * 0.2 + m * 0.08}' text-anchor='middle' font-family='monospace' font-size='${m * 0.045}' fill='rgba(255,255,255,.85)'>${w}×${h}</text>`,
    `</svg>`,
  ].join('');
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
