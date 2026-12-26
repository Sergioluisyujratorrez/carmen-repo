const YOUTUBE_LINK =
  /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/;
const TIKTOK_LINK = /tiktok\.com\/.*\/video\/(\d+)/;

/** Reproductor oficial de un enlace de YouTube o TikTok. Devuelve null si es un archivo propio (.mp4). */
export function getEmbed(src) {
  const youtubeId = src.match(YOUTUBE_LINK)?.[1];
  if (youtubeId) {
    return {
      site: 'YouTube',
      url: `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`,
    };
  }
  const tiktokId = src.match(TIKTOK_LINK)?.[1];
  if (tiktokId) {
    return {
      site: 'TikTok',
      url: `https://www.tiktok.com/player/v1/${tiktokId}?autoplay=1&rel=0`,
    };
  }
  return null;
}
