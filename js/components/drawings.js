import { $$ } from '../utils/dom.js';

/* Dibujos animados. En index.html se colocan con data-drawing="nombre".
   Las clases de cada parte (spin, wave, clap…) se mueven desde css/components/drawings.css.
   Usan los colores de la paleta, así que cambian con ella. */

const REEL = (x, y) => `
  <g class="spin" style="transform-origin:${x}px ${y}px">
    <circle cx="${x}" cy="${y}" r="15" fill="currentColor"/>
    <g fill="var(--card)"><circle cx="${x}" cy="${y - 8}" r="3.6"/><circle cx="${x - 7}" cy="${y + 4}" r="3.6"/><circle cx="${x + 7}" cy="${y + 4}" r="3.6"/></g>
  </g>`;

const VOICE_LEVELS = [26, 44, 62, 38, 70, 50, 66, 34, 22];

const DRAWINGS = {
  /* ---------- paradas del camino ---------- */
  vinyl: `
    <svg viewBox="0 0 200 200">
      <g class="spin" style="transform-origin:90px 112px">
        <circle cx="90" cy="112" r="78" fill="var(--deep)" stroke="var(--accent2)" stroke-width="4"/>
        <g fill="none" stroke="var(--accent2)" stroke-width="2" opacity=".35"><circle cx="90" cy="112" r="64"/><circle cx="90" cy="112" r="52"/><circle cx="90" cy="112" r="40"/></g>
        <path d="M90 42a70 70 0 0 1 50 21M90 182a70 70 0 0 1-50-21" fill="none" stroke="var(--accent2)" stroke-width="6" stroke-linecap="round" opacity=".7"/>
        <circle cx="90" cy="112" r="28" fill="var(--highlight)"/>
        <path d="M76 100h28" stroke="var(--dark)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="90" cy="112" r="5" fill="var(--dark)"/>
      </g>
      <path d="M176 40l-8 74-30 26" fill="none" stroke="var(--cream)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="176" cy="40" r="13" fill="var(--cream)"/>
      <g class="note"><path d="M22 44V14l22-6v30" fill="none" stroke="var(--highlight)" stroke-width="5"/><circle cx="16" cy="44" r="8" fill="var(--highlight)"/><circle cx="38" cy="38" r="8" fill="var(--highlight)"/></g>
      <g class="note" style="animation-delay:-1.3s"><path d="M134 40V12q12 2 12 14" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/><circle cx="127" cy="40" r="8" fill="var(--accent)"/></g>
    </svg>`,

  megaphone: `
    <svg viewBox="0 0 200 200">
      <g class="shout" style="transform-origin:50px 110px">
        <path d="M60 116l12 52h22l-9-44z" fill="var(--cream)"/>
        <rect x="24" y="82" width="40" height="38" rx="11" fill="var(--accent)"/>
        <path d="M60 80l78-42v126l-78-42z" fill="var(--highlight)"/>
        <path d="M76 90l44-23" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
        <rect x="132" y="30" width="15" height="142" rx="7.5" fill="var(--cream)"/>
      </g>
      <g fill="none" stroke="var(--accent2)" stroke-width="8" stroke-linecap="round">
        <path class="wave" d="M163 78q12 23 0 46"/><path class="wave" style="animation-delay:.18s" d="M179 60q22 41 0 82"/>
      </g>
    </svg>`,

  mic: `
    <svg viewBox="0 0 200 200">
      <path d="M100 150v30M66 184h68" stroke="var(--accent)" stroke-width="10" stroke-linecap="round"/>
      <path d="M52 88v14a48 48 0 0 0 96 0V88" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round"/>
      <g class="sing" style="transform-origin:100px 130px">
        <rect x="68" y="18" width="64" height="112" rx="32" fill="var(--cream)"/>
        <path d="M70 46h60M68 60h64M100 20v52M84 23v49M116 23v49" stroke="var(--dark)" stroke-width="3" opacity=".35"/>
        <path d="M68 74h64v13H68z" fill="var(--highlight)"/>
        <circle class="blink" cx="100" cy="106" r="7" fill="#ff3b30"/>
      </g>
      <g fill="none" stroke="var(--highlight)" stroke-width="7" stroke-linecap="round">
        <path class="wave" d="M36 50q-12 24 0 48M164 50q12 24 0 48"/><path class="wave" style="animation-delay:.18s" d="M20 34q-22 40 0 80M180 34q22 40 0 80"/>
      </g>
    </svg>`,

  clapper: `
    <svg viewBox="0 0 200 200">
      <rect x="28" y="92" width="144" height="88" rx="13" fill="var(--cream)"/>
      <circle cx="100" cy="137" r="27" fill="var(--mid)"/><path d="M92 124l22 13-22 13z" fill="#fff"/>
      <circle class="blink" cx="152" cy="112" r="7" fill="#ff3b30"/>
      <path d="M44 162h26M44 150h16" stroke="var(--dark)" stroke-width="5" stroke-linecap="round" opacity=".35"/>
      <rect x="28" y="70" width="144" height="26" rx="6" fill="var(--accent)"/>
      <path d="M52 70h17L56 96H39zM86 70h17L90 96H73zM120 70h17l-13 26h-17zM154 70h17l-13 26h-17z" fill="var(--dark)"/>
      <g class="clap" style="transform-origin:36px 66px">
        <rect x="28" y="42" width="144" height="26" rx="6" fill="var(--accent)"/>
        <path d="M39 42h17l13 26H52zM73 42h17l13 26H86zM107 42h17l13 26h-17zM141 42h17l13 26h-17z" fill="var(--dark)"/>
      </g>
    </svg>`,

  /* ---------- conocimientos ---------- */
  camera: `
    <svg viewBox="0 0 120 84">
      ${REEL(32, 19)}${REEL(66, 19)}
      <rect x="12" y="38" width="70" height="42" rx="10" fill="currentColor"/>
      <path d="M86 54l24-13v36L86 64z" fill="currentColor"/>
      <circle class="blink" cx="28" cy="53" r="6" fill="#ff3b30"/>
    </svg>`,

  script: `
    <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 4h44l16 16v60H24z"/>
      <path class="write" d="M38 30h30"/><path class="write" style="animation-delay:.5s" d="M38 46h30"/><path class="write" style="animation-delay:1s" d="M38 62h30"/>
      <g class="pencil"><path d="M80 66l22-34 11 7-22 34-13 6z" fill="var(--pop)"/><path d="M96 41l11 7"/></g>
    </svg>`,

  formats: '<span class="morph"></span>',

  voice: `
    <svg viewBox="0 0 120 84" fill="currentColor">
      ${VOICE_LEVELS.map((height, i) => `<rect class="level" style="animation-delay:${-i * 0.23}s" x="${4 + i * 13}" y="${42 - height / 2}" width="7" height="${height}" rx="3.5"/>`).join('')}
    </svg>`,

  tv: `
    <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <g class="antenna" style="transform-origin:60px 24px"><path d="M60 24L42 5M60 24L78 5"/></g>
      <rect x="12" y="24" width="96" height="52" rx="10"/>
      <path class="onair" style="transform-origin:54px 50px" d="M46 38l22 12-22 12z" fill="var(--pop)"/>
      <path d="M94 40v0M94 54v0"/>
    </svg>`,

  chart: `
    <svg viewBox="0 0 120 84">
      <g fill="currentColor"><rect class="bar" x="10" y="56" width="18" height="24" rx="4"/><rect class="bar" style="animation-delay:.15s" x="37" y="44" width="18" height="36" rx="4"/><rect class="bar" style="animation-delay:.3s" x="64" y="32" width="18" height="48" rx="4"/><rect class="bar" style="animation-delay:.45s" x="91" y="20" width="18" height="60" rx="4"/></g>
      <path class="trend" d="M10 40l27-12 26-10L98 4" fill="none" stroke="var(--pop)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  /* ---------- formación ---------- */
  cap: `
    <svg viewBox="0 0 160 116">
      <path d="M40 54v32c0 18 80 18 80 0V54z" fill="var(--ink)"/>
      <path d="M80 8l76 34-76 34L4 42z" fill="var(--dark)" stroke="var(--cream)" stroke-width="4" stroke-linejoin="round"/>
      <g class="tassel" style="transform-origin:134px 52px"><path d="M80 42l54 10v34" fill="none" stroke="var(--highlight)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M127 84h14l3 24h-20z" fill="var(--highlight)"/></g>
    </svg>`,

  seal: `
    <svg viewBox="0 0 100 124">
      <path d="M30 70L20 120l18-9 12 13V80zM70 70l10 50-18-9-12 13V80z" fill="var(--mid)"/>
      <circle cx="50" cy="46" r="38" fill="none" stroke="var(--highlight)" stroke-width="16" stroke-dasharray="12 2.92" stroke-linecap="round"/>
      <circle cx="50" cy="46" r="38" fill="var(--highlight)"/>
      <circle cx="50" cy="46" r="29" fill="none" stroke="var(--ink)" stroke-width="2.5" opacity=".6"/>
      <path d="M50 24c2.5 14 7.5 19.5 22 22-14.5 2.5-19.5 8-22 22-2.5-14-7.5-19.5-22-22 14.5-2.5 19.5-8 22-22z" fill="var(--ink)"/>
    </svg>`,

  /* ---------- cursos sin logo propio ---------- */
  photo:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M9 5l-2 3H3v12h18V8h-4l-2-3z"/><circle cx="12" cy="13.5" r="3.6"/></svg>',
  files:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 3h8l4 4v11H8z"/><path d="M4 8v13h11M12 10h4M12 14h4"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 6C9 4 6 4 2.5 4.500V19C6 18.5 9 18.5 12 20.5 15 18.5 18 18.5 21.5 19V4.500C18 4 15 4 12 6zM12 6v14"/></svg>',
  page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/></svg>',
};

export function renderDrawings() {
  $$('[data-drawing]').forEach((element) => {
    element.innerHTML = DRAWINGS[element.dataset.drawing];
    element.setAttribute('aria-hidden', 'true');
  });
}

/** Los movimientos continuos (clase .loop) solo corren mientras se ven, para no cargar la computadora. */
export function initLoops() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('is-visible', isIntersecting);
    });
  });
  $$('.loop').forEach((element) => observer.observe(element));
}
