import { gsap } from '../lib/gsap.js';
import { $ } from '../utils/dom.js';
import { escapeHtml } from '../utils/text.js';

const STICKER_ROTATIONS = [-6, 5, -4];
const WORD_STAGGER = 0.08;

/** Lee el texto del HTML y lo separa en palabras. Las que llevan data-sticker guardan su etiqueta. */
function readWords(element) {
  return [...element.childNodes].flatMap((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent
        .split(/\s+/)
        .filter(Boolean)
        .map((text) => ({ text }));
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      return [{ text: node.textContent.trim(), sticker: node.dataset.sticker }];
    }
    return [];
  });
}

function createWords(words) {
  return words
    .map(({ text, sticker }) => {
      const label = sticker ? ` <span class="sticker">${escapeHtml(sticker)}</span>` : '';
      return `<span class="w"><span class="wm"><span class="wi">${escapeHtml(text)}</span></span>${label}</span>`;
    })
    .join(' ');
}

/* Palabras que suben y etiquetas que aparecen con ellas */
export function animateAbout() {
  const paragraph = $('#aboutText');
  paragraph.innerHTML = createWords(readWords(paragraph));

  const words = [...paragraph.querySelectorAll('.wi')];
  const stickers = [...paragraph.querySelectorAll('.sticker')];
  const restRotation = (i) => STICKER_ROTATIONS[i % STICKER_ROTATIONS.length];

  gsap.set(stickers, { rotation: restRotation });

  const timeline = gsap.timeline({
    scrollTrigger: { trigger: '#nosotros', start: 'top 88%', end: 'center 62%', scrub: 1 },
  });
  timeline.from(
    words,
    { yPercent: 110, opacity: 0.15, stagger: WORD_STAGGER, duration: 0.5, ease: 'none' },
    0,
  );
  stickers.forEach((sticker) => {
    const wordIndex = words.indexOf(sticker.parentElement.querySelector('.wi'));
    timeline.from(
      sticker,
      { scale: 0, rotation: -35, duration: 0.35, ease: 'back.out(2)' },
      wordIndex * WORD_STAGGER + 0.3,
    );
  });

  stickers.forEach((sticker, i) => {
    const rotation = restRotation(i);
    sticker.addEventListener('mouseenter', () => {
      gsap.fromTo(
        sticker,
        { rotation },
        { rotation: rotation + 10, yoyo: true, repeat: 1, duration: 0.15 },
      );
    });
  });
}
