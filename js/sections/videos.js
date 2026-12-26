import { openVideoModal } from '../components/video-modal.js';
import { CONFIG } from '../config.js';
import { gsap } from '../lib/gsap.js';
import { $, $$ } from '../utils/dom.js';
import { placeholder } from '../utils/placeholder.js';
import { escapeHtml } from '../utils/text.js';

const PLAY_ICON =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>';

const GROUPS = [
  { grid: $('#vgrid'), videos: CONFIG.videos, isWide: true },
  { grid: $('#reels'), videos: CONFIG.reels, isWide: false },
];

function getPoster(video, i, isWide) {
  const [width, height] = isWide ? [960, 540] : [540, 960];
  return video.poster || placeholder(i + 5, video.title, width, height);
}

function createCard(video, i, isWide) {
  return `
    <button class="vcard" data-i="${i}" data-cursor="Ver video">
      <span class="vthumb">
        <img src="${getPoster(video, i, isWide)}" alt="" loading="lazy">
        <span class="vplay">${PLAY_ICON}</span>
      </span>
      <span class="vmeta"><b>${escapeHtml(video.title)}</b><span>${escapeHtml(video.client)}</span></span>
    </button>`;
}

export function renderVideos() {
  GROUPS.forEach(({ grid, videos, isWide }) => {
    grid.innerHTML = videos.map((video, i) => createCard(video, i, isWide)).join('');
  });
}

export function initVideos() {
  GROUPS.forEach(({ grid, videos, isWide }) => {
    grid.addEventListener('click', (event) => {
      const card = event.target.closest('.vcard');
      if (!card) return;
      const index = Number(card.dataset.i);
      const video = videos[index];
      openVideoModal({ ...video, poster: getPoster(video, index, isWide) }, { isWide });
    });
  });
}

/* Las tarjetas entran inclinadas */
export function animateVideos() {
  $$('.vcard').forEach((card, i) => {
    gsap.from(card, {
      y: 90,
      rotation: i % 2 ? 5 : -5,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 72%', scrub: true },
    });
  });
}
