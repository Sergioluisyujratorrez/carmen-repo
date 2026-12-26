import { CONFIG } from '../config.js';
import { $ } from '../utils/dom.js';
import { escapeHtml } from '../utils/text.js';
import { paintCursor } from './brush-cursor.js';
import { closeNavMenu } from './nav.js';

const STORAGE_KEY = 'theme'; // la misma clave que lee el <script> de index.html

const root = document.documentElement;
const picker = $('#picker');
const toggle = $('#pickerToggle');
const menu = $('#pickerMenu');

function createOption({ id, name }) {
  return `
    <button class="picker__option" data-id="${id}">
      ${escapeHtml(name)}
      <span class="picker__swatch" data-theme="${id}"><i></i><i></i><i></i><i></i><i></i></span>
    </button>`;
}

function markCurrent() {
  menu.querySelectorAll('.picker__option').forEach((option) => {
    option.setAttribute('aria-pressed', option.dataset.id === root.dataset.theme);
  });
}

function applyTheme(id) {
  root.dataset.theme = id;
  markCurrent();
  paintCursor();
  try {
    localStorage.setItem(STORAGE_KEY, id); // se recuerda en la próxima visita
  } catch {
    /* navegación privada: funciona igual, pero no se recuerda */
  }
}

function setOpen(isOpen) {
  menu.hidden = !isOpen;
  toggle.setAttribute('aria-expanded', isOpen);
  if (isOpen) closeNavMenu();
}

export function initThemePicker() {
  menu.innerHTML =
    '<p class="label picker__title">Elige los colores</p>' +
    CONFIG.themes.map(createOption).join('');
  // Si la paleta guardada ya no existe, se usa la primera
  if (!CONFIG.themes.some(({ id }) => id === root.dataset.theme)) {
    root.dataset.theme = CONFIG.themes[0].id;
  }
  markCurrent();
  paintCursor();

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (event) => {
    const option = event.target.closest('.picker__option');
    if (option) applyTheme(option.dataset.id);
  });
  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) setOpen(false);
  });
  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    setOpen(false);
    toggle.focus();
  });
}
