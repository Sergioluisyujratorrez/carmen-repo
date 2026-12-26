import { $ } from '../utils/dom.js';
import { escapeHtml } from '../utils/text.js';
import { getEmbed } from '../utils/video-source.js';

const modal = $('#vmodal');
const box = $('#vbox');
const link = $('#vlink');
const closeButton = $('#vclose');

function createPlayer({ src, title, poster }, embed) {
  if (embed) {
    return `<iframe src="${embed.url}" title="${escapeHtml(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }
  if (src) return `<video src="${escapeHtml(src)}" controls autoplay playsinline></video>`;
  return `
    <img src="${poster}" alt="">
    <p class="vnote">Agrega el enlace del video en js/config.js (campo src) para reproducirlo aquí.</p>`;
}

/* isWide: true = horizontal (16:9), false = vertical (9:16) */
export function openVideoModal(video, { isWide }) {
  const embed = getEmbed(video.src);
  box.classList.toggle('vbox--wide', isWide);
  box.innerHTML = createPlayer(video, embed);

  // Por si la red social no permite reproducirlo aquí
  link.hidden = !embed;
  if (embed) {
    link.href = video.src;
    link.textContent = `Ver en ${embed.site} ↗`;
  }

  modal.hidden = false;
  closeButton.focus();
}

function closeVideoModal() {
  modal.hidden = true;
  box.innerHTML = ''; // detiene el video
}

export function initVideoModal() {
  closeButton.addEventListener('click', closeVideoModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeVideoModal();
  });
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeVideoModal();
  });
}
