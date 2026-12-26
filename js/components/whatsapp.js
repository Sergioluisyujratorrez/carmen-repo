import { CONFIG } from '../config.js';
import { $$ } from '../utils/dom.js';

/** Pone el número y el mensaje de config.js en todos los enlaces con data-whatsapp. */
export function initWhatsapp() {
  const { number, message } = CONFIG.whatsapp;
  const url = `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  $$('[data-whatsapp]').forEach((link) => {
    link.href = url;
  });
}
