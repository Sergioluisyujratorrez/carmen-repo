/** La persona pidió menos animaciones en su sistema. */
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Hay un mouse o trackpad (no es pantalla táctil). */
export const hasFinePointer = matchMedia('(pointer: fine)').matches;
