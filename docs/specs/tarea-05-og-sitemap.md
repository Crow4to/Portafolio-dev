# Spec: Tarea 05 — Tarjeta Open Graph (1200×630), Sitemap y Cierre SEO

## Objetivo único
Completar los metadatos sociales y de indexación con el dominio real `https://portafolio-dev-murex.vercel.app/`: generar la imagen `assets/img/og-card.png` (1200×630 px), añadir `canonical`, `og:url`, `og:image` y etiquetas `twitter:card` en `index.html`, crear `sitemap.xml` en la raíz y enlazarlo en `robots.txt`.

## Archivos permitidos
- Modificar:
  - `index.html`
  - `robots.txt`
- Crear:
  - `assets/img/og-card.png`
  - `sitemap.xml`

## Restricciones
- **NO tocar** `css/styles.css`, `js/main.js`, `AGENTS.md`, `assets/img/favicon.svg` ni ningún archivo en `docs/`.
- **NO modificar** nada dentro del `<body>`, los enlaces de contacto reales ni el orden de `<script ... defer>` en `index.html`.
- **NO instalar** paquetes ni dejar archivos/scripts temporales (`package.json`, `.ps1`, `.py`, `.js`) dentro del repositorio.
- **En `assets/img/og-card.png`:**
  - Imagen PNG rasterizada real de exactamente `1200×630` px y peso menor a `150 KB` (puede generarse desde PowerShell usando `System.Drawing` de Windows sin instalar dependencias externas).
  - Respetar la identidad de `docs/04-DESIGN.md`: fondo `#0B0F0D`, tarjeta/acento sutil `#131A16` con borde `#1F2A24`, acento `#22C55E`, texto principal `#F8FAFC` (**Beck — Soluciones web claras para problemas reales**), subtítulo en `#CBD5E1` (**Desarrollo web nativo · Producto y UX**) y firma técnica `#38BDF8` (**Crow4to**).
- **En `index.html` (solo dentro de `<head>`):**
  - Añadir `<link rel="canonical" href="https://portafolio-dev-murex.vercel.app/" />`.
  - Añadir `og:site_name` (`Beck · Crow4to`), `og:url` (`https://portafolio-dev-murex.vercel.app/`), `og:image` (`https://portafolio-dev-murex.vercel.app/assets/img/og-card.png`), `og:image:type` (`image/png`), `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt` y `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description` y `twitter:image`.
  - Mantener `index.html` por debajo de 170 líneas.
- **En `sitemap.xml`:** XML estándar válido (protocolo `sitemaps.org/schemas/sitemap/0.9`) con una única URL `<loc>https://portafolio-dev-murex.vercel.app/</loc>` y `<lastmod>2026-12-28</lastmod>`.
- **En `robots.txt`:** Mantener `User-agent: *` y `Allow: /`, y agregar debajo `Sitemap: https://portafolio-dev-murex.vercel.app/sitemap.xml`.

## Reglas de ejecución
- Leer primero `AGENTS.md`, `docs/04-DESIGN.md`, `index.html` y `robots.txt`.
- Si algo resulta ambiguo, preguntar en máximo 3 puntos antes de editar archivos.
- Presentar un plan breve (máximo 5 líneas) antes de ejecutar cambios.
- Verificar dimensiones exactas (`1200×630`) y peso del PNG, sintaxis XML válida de `sitemap.xml`, sintaxis HTML y `git status` para confirmar que no quedaron scripts temporales y solo existen los 4 archivos permitidos.

## Reporte obligatorio
Al terminar, responder obligatoriamente con dos bloques:
1. **Qué se probó con éxito:** dimensiones y tamaño de `assets/img/og-card.png`, validación XML/HTML, líneas de `index.html` y `git status`.
2. **Qué NO se pudo probar:** inspección visual real de `og-card.png`, vista previa real en WhatsApp/LinkedIn tras el despliegue en producción y verificación de rastreo en buscadores.