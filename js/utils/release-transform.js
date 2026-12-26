import { gsap } from '../lib/gsap.js';

/** Al animar, GSAP reemplaza la inclinación que las tarjetas tienen en el CSS ("rotate", "scale").
    Se llama cuando termina la entrada, para devolvérsela: sin esto no funciona el efecto del mouse. */
export function releaseTransform(...elements) {
  gsap.set(elements, { transition: 'none', clearProps: 'transform' });
  elements.forEach((element) => element.getBoundingClientRect()); // aplica el cambio sin transición
  gsap.set(elements, { clearProps: 'transition' });
}
