# Portafolio de Carmen Rosa Poma Quispe

Sitio estático en HTML, CSS y JavaScript, sin instalación ni compilación. Las animaciones usan GSAP desde un CDN.

## Cómo abrirlo

En VS Code: clic derecho en `index.html` → **Open with Live Server**.

Con doble clic no funciona: el navegador bloquea los módulos de JavaScript en archivos locales (`file://`). Publicado en cualquier hosting funciona normal.

## Cómo publicarlo

En Netlify: arrastrar esta carpeta completa. No hay que compilar nada. Para actualizar, arrastrarla de nuevo en **Deploys**, dentro del mismo proyecto.

Los nombres de imágenes nuevas van en minúsculas, sin espacios ni acentos, y escritos igual en `js/config.js`: en internet `Foto.webp` y `foto.webp` son archivos distintos.

## Dónde cambiar cada cosa

| Quiero cambiar…                                     | Archivo                                        |
| --------------------------------------------------- | ---------------------------------------------- |
| Proyectos, servicios, videos, franja, imágenes      | `js/config.js`                                 |
| Número y mensaje de WhatsApp                        | `whatsapp`, en `js/config.js`                  |
| Paletas de color                                    | `css/base/themes.css`                          |
| Paleta con la que abre la página                    | `data-theme` en `<html>`, en `index.html`     |
| Logos de programas y redes                          | `img/logos/`                                   |
| Dibujos animados (vinilo, micrófono, birrete…)      | `js/components/drawings.js`                    |
| Brillo y tamaño de la luz del pincel                | `css/components/cursor-light.css`              |
| Fuentes                                             | `css/base/variables.css`                       |
| Títulos, menú, currículum, textos fijos y enlaces   | `index.html`                                  |
| El diseño de una sección                            | `css/sections/<sección>.css`                   |
| La animación de una sección                         | `js/sections/<sección>.js`                     |

## Estructura

```
index.html         solo la estructura de la página
css/
  main.css         importa todo lo demás, en orden
  base/            paletas, fuentes, estilos por defecto y utilidades
  components/      piezas: botón, menú, paletas, dibujos, modal…
  sections/        un archivo por sección
js/
  main.js          punto de entrada: arma la página y arranca las animaciones
  config.js        contenido editable
  lib/             acceso a GSAP
  utils/           funciones de apoyo
  components/      comportamiento de las piezas
  sections/        un archivo por sección
```

Para agregar una sección: su HTML en `index.html`, su CSS importado en `css/main.css` y su JS llamado desde `js/main.js`, en el mismo orden en que aparece en la página.
