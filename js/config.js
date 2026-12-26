/* =====================================================================
   CONTENIDO DEL SITIO: aquí cambias imágenes, textos y videos.
   En cualquier "src" pon la ruta de tu imagen, p. ej. 'img/proyecto1.jpg'
   (la ruta parte desde index.html).
   Si lo dejas vacío ('') se muestra una imagen de relleno.
   ===================================================================== */
export const CONFIG = {
  // Paletas que puede elegir el visitante. Sus colores están en css/base/themes.css
  themes: [
    { id: 'verde', name: 'Verde' },
    { id: 'lila', name: 'Lila' },
    { id: 'azul', name: 'Azul' },
    { id: 'vino', name: 'Vino' },
  ],

  // Número con código de país y sin espacios ni signos, p. ej. '59170000000'.
  // Lo usan el botón flotante, todos los botones "Hablemos" y el enlace del pie de página.
  whatsapp: {
    number: '59160141537',
    message: 'Hola Carmen Rosa, vi tu portafolio y quiero hacerte una consulta.',
  },

  // | = salto de línea, *palabra* = cursiva
  heroLines: [
    'Cada marca *nace*|de una chispa.',
    'Una chispa *que*|se enciende.',
    'Que crece *y*|se transforma.',
  ],

  // Imágenes de la espiral del inicio. Son 24 cuadros: si hay menos imágenes, se repiten en orden.
  // Cada imagen se recorta para llenar su cuadro (formato 3:4). Si el recorte tapa algo importante:
  //   position: 'left' o 'right' = qué lado conservar
  //   background: '#color' = mostrarla completa, con ese color arriba y abajo
  helix: [
    { src: 'img/dia-de-la-madre.webp', position: 'left' },
    { src: 'img/ejemplo-de-flyer.webp' },
    { src: 'img/flyer-sushi.webp', position: 'right' },
    { src: 'img/post-institucional-2.webp' },
    { src: 'img/post-halloween.webp' },
    { src: 'img/portada-para-reel.webp' },
    { src: 'img/mockup-team-psg.webp', background: '#fff' },
    { src: 'img/post-juegos.webp' },
    { src: 'img/post-vs.webp' },
    { src: 'img/post-mito-realidad.webp', background: '#00172f' },
    { src: 'img/post-institucional-1.webp' },
    { src: 'img/dia-del-trabajador.webp' },
  ],

  // Cinta que se mueve debajo de "Nosotros". Los textos se repiten solos hasta llenarla.
  band: [
    'CARMEN ROSA POMA QUISPE',
    'DISEÑO GRÁFICO',
    'EDICIÓN AUDIOVISUAL',
    'MARKETING DIGITAL',
    'STORYTELLING',
    'CONTENIDO CREATIVO',
  ],

  services: [
    {
      title: 'Diseño gráfico',
      description:
        'Piezas visuales que transmiten ideas, comunican mensajes y construyen identidad.',
    },
    {
      title: 'Marketing digital',
      description: 'Contenido y estrategias creativas para conectar marcas con sus audiencias.',
    },
    {
      title: 'Guion y storytelling',
      description:
        'Ideas y guiones que convierten información en historias interesantes y fáciles de recordar.',
    },
    {
      title: 'Fotografía y contenido visual',
      description:
        'Imágenes y recursos visuales pensados para comunicar, destacar y generar impacto.',
    },
    {
      title: 'Producción audiovisual',
      description:
        'Desarrollo de contenidos audiovisuales desde la idea y planificación hasta la producción.',
    },
    {
      title: 'Edición y postproducción',
      description:
        'Montaje, ritmo, color, sonido y recursos visuales para dar vida a cada historia.',
    },
  ],

  // Dos filas de tarjetas. ratio: ancho / alto de la imagen, para que se vea completa.
  // url: enlace al hacer clic (opcional)
  projectsTop: [
    {
      name: 'Flyer de sushi',
      category: 'Flyer',
      src: 'img/flyer-sushi.webp',
      ratio: 919 / 919,
      url: '',
    },
    {
      name: 'Día del Trabajador',
      category: 'Publicación',
      src: 'img/dia-del-trabajador.webp',
      ratio: 735 / 919,
      url: '',
    },
    {
      name: 'Halloween',
      category: 'Historia',
      src: 'img/post-halloween.webp',
      ratio: 517 / 919,
      url: '',
    },
    {
      name: 'Profesiones diferentes',
      category: 'Publicación',
      src: 'img/post-institucional-1.webp',
      ratio: 735 / 919,
      url: '',
    },
    {
      name: 'Nuevos cursos cortos',
      category: 'Flyer',
      src: 'img/ejemplo-de-flyer.webp',
      ratio: 650 / 919,
      url: '',
    },
    {
      name: 'Team PSG',
      category: 'Mockup',
      src: 'img/mockup-team-psg.webp',
      ratio: 919 / 919,
      url: '',
    },
  ],
  projectsBottom: [
    {
      name: 'Sueños hechos realidad',
      category: 'Publicación',
      src: 'img/post-institucional-2.webp',
      ratio: 735 / 919,
      url: '',
    },
    {
      name: 'Día de las Madres',
      category: 'Invitación',
      src: 'img/dia-de-la-madre.webp',
      ratio: 1080 / 1080,
      url: '',
    },
    {
      name: 'Mito vs. realidad',
      category: 'Publicación',
      src: 'img/post-mito-realidad.webp',
      ratio: 919 / 919,
      url: '',
    },
    {
      name: 'Educación superior',
      category: 'Publicación',
      src: 'img/post-vs.webp',
      ratio: 735 / 919,
      url: '',
    },
    {
      name: 'Metodología de la investigación',
      category: 'Portada de reel',
      src: 'img/portada-para-reel.webp',
      ratio: 517 / 919,
      url: '',
    },
    {
      name: 'Un camino hacia el éxito',
      category: 'Publicación',
      src: 'img/post-juegos.webp',
      ratio: 650 / 919,
      url: '',
    },
  ],

  // src: enlace de YouTube o TikTok, o la ruta de un archivo .mp4. poster: imagen de portada.
  // videos = horizontales (16:9), reels = verticales (9:16)
  videos: [
    {
      title: 'Salud Pública y Epidemiología Clínica',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-salud-publica.webp',
      src: 'https://www.youtube.com/watch?v=bgWYQelEHvM',
    },
    {
      title: 'Didáctica en Ciencias Naturales y Biología',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-ciencias-naturales.webp',
      src: 'https://www.youtube.com/watch?v=5B3DA7bj8WM',
    },
    {
      title: 'Derecho Procesal Penal',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-derecho-procesal.webp',
      src: 'https://www.youtube.com/watch?v=ce1I0YqlGMw',
    },
    {
      title: 'Educación Alternativa',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-educacion-alternativa.webp',
      src: 'https://www.youtube.com/watch?v=DPCBycASz2g',
    },
    {
      title: 'Derecho Constitucional y Derechos Humanos',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-derecho-constitucional.webp',
      src: 'https://www.youtube.com/watch?v=TvSAFHkOCgk',
    },
    {
      title: 'Estadística y Analítica de Datos',
      client: 'Posgrado UPEA',
      poster: 'img/videos/youtube-estadistica.webp',
      src: 'https://www.youtube.com/watch?v=AvytFsKjvys',
    },
  ],
  reels: [
    {
      title: 'Marketing digital con IA',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-marketing-digital.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7662300435264392456',
    },
    {
      title: '20 años dejando huella',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-20-anos.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7677681763715403028',
    },
    {
      title: 'Al estilo del hombre araña',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-hombre-arana.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7668434929860070664',
    },
    {
      title: 'Seguridad Social de Largo Plazo',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-seguridad-social.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7700427927799729426',
    },
    {
      title: 'Navidad en Posgrado',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-navidad.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7587459529751760184',
    },
    {
      title: '¿Buscas especializarte?',
      client: 'Posgrado UPEA',
      poster: 'img/videos/tiktok-especializarte.webp',
      src: 'https://www.tiktok.com/@posgradoupea_oficial/video/7706282560732597525',
    },
  ],
};
