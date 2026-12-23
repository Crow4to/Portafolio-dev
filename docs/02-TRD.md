# 02-TRD — Decisiones Técnicas y Arquitectura Nativa

## 1. Separación de Responsabilidades
- `index.html`: Estructura semántica (`<h1>`, `<h2>`, `<h3>`), textos y enlaces nativos (`https://wa.me/...`, `mailto:...`).
- `css/styles.css`: Apariencia visual, variables de color (`:root`), espaciado, tipografía y diseño *mobile-first*.
- `js/main.js`: Interactividad dinámica (copiar correo al portapapeles) e inicialización controlada de `anime.js`.

## 2. Reglas Técnicas y Rendimiento
- **Dependencias mínimas:** Solo `anime.js` para micro-animaciones; enlaces de contacto en HTML nativo.
- **Animaciones seguras:** Animar únicamente `transform` y `opacity`, respetando `prefers-reduced-motion: reduce`.
- **Imágenes:** Formato WebP comprimido, atributos `width` y `height` explícitos y `loading="lazy"` debajo del primer pantallazo.
- **Control de versiones:** Rama `main` protegida para producción en Vercel; todo desarrollo ocurre en ramas `feat/...` o `fix/...`.