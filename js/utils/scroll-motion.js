import { gsap, ScrollTrigger } from '../lib/gsap.js';

/** Velocidad (px/s) y dirección (1 baja, -1 sube) del scroll. Mueve el "viento" del hero y la cinta. */
export const scrollMotion = { velocity: 0, direction: 1 };

export function trackScrollMotion() {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      scrollMotion.velocity = Math.abs(self.getVelocity());
      scrollMotion.direction = self.direction;
    },
  });
  gsap.ticker.add(() => {
    scrollMotion.velocity *= 0.92;
  });
}

/** Segundos desde el cuadro anterior, con tope para que no haya saltos al volver a la pestaña. */
export const frameSeconds = (deltaMs) => Math.min(deltaMs, 50) / 1000;
