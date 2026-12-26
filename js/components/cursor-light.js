import { gsap } from '../lib/gsap.js';
import { hasFinePointer, prefersReducedMotion } from '../utils/device.js';

function createLayer(className) {
  const layer = document.createElement('div');
  layer.className = className;
  layer.setAttribute('aria-hidden', 'true');
  return layer;
}

/* Luz suave que acompaña al pincel. Su tamaño y su fuerza están en css/components/cursor-light.css */
export function initCursorLight() {
  if (!hasFinePointer || prefersReducedMotion) return;

  const layers = [createLayer('light light--vivid'), createLayer('light')];
  document.body.append(...layers);
  gsap.set(layers, { xPercent: -50, yPercent: -50 });

  // Llega un poquito después que el pincel, para que se sienta suave
  const moveX = gsap.quickTo(layers, 'x', { duration: 0.3, ease: 'power2' });
  const moveY = gsap.quickTo(layers, 'y', { duration: 0.3, ease: 'power2' });

  let isOn = false;
  const toggle = (value) => {
    isOn = value;
    layers.forEach((layer) => layer.classList.toggle('is-on', isOn));
  };

  addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (pointerType === 'touch') return;
    if (isOn) {
      moveX(clientX);
      moveY(clientY);
      return;
    }
    // Al entrar a la página se enciende ahí mismo, sin cruzar la pantalla
    moveX(clientX, clientX);
    moveY(clientY, clientY);
    toggle(true);
  });
  document.documentElement.addEventListener('pointerleave', () => toggle(false));
}
